import{c as rs,N as pn,S as lo,C as ke,F as fo,M as li,V as ze,R as os,a as Pt,w as pa,W as $a,b as Xn,d as ut,L as ni,H as Xi,U as yn,D as st,B as Vt,e as fi,f as Yi,p as ss,E as cs,g as Rt,P as ri,A as ls,h as Ji,i as sn,j as Ii,k as wa,l as di,m as ui,n as uo,o as fs,q as Hn,r as Ni,s as ds,t as us,u as jn,O as ps,v as hs,x as ms,y as _s,z as gs,G as vs,I as Ms,J as Ss,K as Es,Q as xs,T as Ts,X as As,Y as Rs,Z as bs,_ as ws,$ as Cs,a0 as ys,a1 as Ps,a2 as ea,a3 as Vn,a4 as Ei,a5 as Ls,a6 as oi,a7 as Ds,a8 as Us,a9 as Is,aa as Ns,ab as po,ac as Fs,ad as Os,ae as Bs,af as Gs,ag as Ke,ah as Hs,ai as Vs,aj as ks,ak as wt,al as Yt,am as kt,an as Ye,ao as ho,ap as wn,aq as tn,ar as Fi,as as mo,at as _o,au as go,av as fn,aw as zs,ax as Ws,ay as Xs,az as Ys,aA as vo,aB as Rn,aC as qs,aD as Ks,aE as $s,aF as Mo,aG as Zs,aH as So,aI as Eo,aJ as ta,aK as na,aL as ia,aM as aa,aN as nt,aO as Za,aP as ja,aQ as Qa,aR as Ja,aS as er,aT as tr,aU as nr,aV as ir,aW as ar,aX as rr,aY as or,aZ as sr,a_ as cr,a$ as lr,b0 as fr,b1 as dr,b2 as ur,b3 as pr,b4 as hr,b5 as mr,b6 as _r,b7 as gr,b8 as vr,b9 as Mr,ba as Sr,bb as Er,bc as xr,bd as Tr,be as ha,bf as ma,bg as _a,bh as ga,bi as va,bj as Ma,bk as Sa,bl as js,bm as Ar,bn as Qs,bo as yi,bp as Js,bq as Rr,br,bs as Yn,bt as Ea,bu as xa,bv as ec,bw as xo,bx as tc,by as qi,bz as nc,bA as ic,bB as To,bC as Lt,bD as wr,bE as Ki,bF as Cr,bG as Ao,bH as pi,bI as qn,bJ as ac,bK as bt,bL as rc,bM as oc,bN as sc,bO as yr,bP as yt,bQ as cc,bR as lc,bS as fc,bT as dc,bU as uc,bV as pc,bW as hc,bX as mc,bY as _c,bZ as gc,b_ as vc,b$ as Mc,c0 as Sc,c1 as Ec,c2 as xc,c3 as Tc,c4 as Ac,c5 as Rc,c6 as At,c7 as bn,c8 as zt,c9 as mn,ca as $i,cb as Oi,cc as Ro,cd as bo,ce as cn,cf as Ca,cg as Qt,ch as it,ci as Pn,cj as bc,ck as Pr,cl as vi,cm as dn,cn as ya,co as pt,cp as Nt,cq as Ln,cr as Gt,cs as Pa,ct as vt,cu as Cn,cv as wc,cw as Cc,cx as Dn,cy as ft,cz as yc,cA as Pc,cB as Lc,cC as Dc,cD as Uc,cE as zn,cF as wo,cG as Lr,cH as dt,cI as Ic,cJ as Nc,cK as Fc,cL as Qn,cM as Bi,cN as Co,cO as $t,cP as Oc,cQ as Bc,cR as Gc,cS as yo,cT as Po,cU as Hc,cV as Lo,cW as Vc,cX as Do,cY as kc,cZ as Zt,c_ as zc,c$ as Wc,d0 as Xc,d1 as Yc}from"./index--z3cGNWG.js";function Uo(){let e=null,n=!1,t=null,i=null;function o(a,c){t(a,c),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function qc(e){const n=new WeakMap;function t(f,M){const p=f.array,w=f.usage,h=p.byteLength,S=e.createBuffer();e.bindBuffer(M,S),e.bufferData(M,p,w),f.onUploadCallback();let A;if(p instanceof Float32Array)A=e.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)A=e.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?A=e.HALF_FLOAT:A=e.UNSIGNED_SHORT;else if(p instanceof Int16Array)A=e.SHORT;else if(p instanceof Uint32Array)A=e.UNSIGNED_INT;else if(p instanceof Int32Array)A=e.INT;else if(p instanceof Int8Array)A=e.BYTE;else if(p instanceof Uint8Array)A=e.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)A=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:A,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:h}}function i(f,M,p){const w=M.array,h=M.updateRanges;if(e.bindBuffer(p,f),h.length===0)e.bufferSubData(p,0,w);else{h.sort((A,L)=>A.start-L.start);let S=0;for(let A=1;A<h.length;A++){const L=h[S],b=h[A];b.start<=L.start+L.count+1?L.count=Math.max(L.count,b.start+b.count-L.start):(++S,h[S]=b)}h.length=S+1;for(let A=0,L=h.length;A<L;A++){const b=h[A];e.bufferSubData(p,b.start*w.BYTES_PER_ELEMENT,w,b.start,b.count)}M.clearUpdateRanges()}M.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);const M=n.get(f);M&&(e.deleteBuffer(M.buffer),n.delete(f))}function c(f,M){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const w=n.get(f);(!w||w.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=n.get(f);if(p===void 0)n.set(f,t(f,M));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,f,M),p.version=f.version}}return{get:o,remove:a,update:c}}var Kc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$c=`#ifdef USE_ALPHAHASH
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
#endif`,Zc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,el=`#ifdef USE_AOMAP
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
#endif`,tl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nl=`#ifdef USE_BATCHING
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
#endif`,il=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,al=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ol=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sl=`#ifdef USE_IRIDESCENCE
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
#endif`,cl=`#ifdef USE_BUMPMAP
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
#endif`,ll=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ul=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ml=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_l=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gl=`#define PI 3.141592653589793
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
} // validated`,vl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ml=`vec3 transformedNormal = objectNormal;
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
#endif`,Sl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,El=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Al="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bl=`#ifdef USE_ENVMAP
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
#endif`,wl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cl=`#ifdef USE_ENVMAP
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
#endif`,yl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pl=`#ifdef USE_ENVMAP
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
#endif`,Ll=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ul=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Il=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nl=`#ifdef USE_GRADIENTMAP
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
}`,Fl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ol=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gl=`uniform bool receiveShadow;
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
#endif`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Vl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xl=`PhysicalMaterial material;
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
#endif`,Yl=`struct PhysicalMaterial {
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
}`,ql=`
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
#endif`,Kl=`#if defined( RE_IndirectDiffuse )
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
#endif`,$l=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ql=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,af=`#if defined( USE_POINTS_UV )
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
#endif`,rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`#ifdef USE_MORPHTARGETS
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
#endif`,df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gf=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uf=`float getShadowMask() {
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
}`,If=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Of=`#ifdef USE_SKINNING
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
#endif`,Bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ed=`#include <common>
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
}`,td=`#if DEPTH_PACKING == 3200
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
}`,nd=`#define DISTANCE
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
}`,id=`#define DISTANCE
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`uniform float scale;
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
}`,sd=`uniform vec3 diffuse;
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
}`,cd=`#include <common>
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
}`,ld=`uniform vec3 diffuse;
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
}`,fd=`#define LAMBERT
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
}`,dd=`#define LAMBERT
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
}`,ud=`#define MATCAP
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
}`,pd=`#define MATCAP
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
}`,hd=`#define NORMAL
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
}`,md=`#define NORMAL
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
}`,_d=`#define PHONG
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
}`,gd=`#define PHONG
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
}`,vd=`#define STANDARD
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
}`,Md=`#define STANDARD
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
}`,Sd=`#define TOON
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
}`,Ed=`#define TOON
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
}`,xd=`uniform float size;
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
}`,Td=`uniform vec3 diffuse;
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
}`,Ad=`#include <common>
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
}`,Rd=`uniform vec3 color;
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
}`,bd=`uniform float rotation;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Kc,alphahash_pars_fragment:$c,alphamap_fragment:Zc,alphamap_pars_fragment:jc,alphatest_fragment:Qc,alphatest_pars_fragment:Jc,aomap_fragment:el,aomap_pars_fragment:tl,batching_pars_vertex:nl,batching_vertex:il,begin_vertex:al,beginnormal_vertex:rl,bsdfs:ol,iridescence_fragment:sl,bumpmap_pars_fragment:cl,clipping_planes_fragment:ll,clipping_planes_pars_fragment:fl,clipping_planes_pars_vertex:dl,clipping_planes_vertex:ul,color_fragment:pl,color_pars_fragment:hl,color_pars_vertex:ml,color_vertex:_l,common:gl,cube_uv_reflection_fragment:vl,defaultnormal_vertex:Ml,displacementmap_pars_vertex:Sl,displacementmap_vertex:El,emissivemap_fragment:xl,emissivemap_pars_fragment:Tl,colorspace_fragment:Al,colorspace_pars_fragment:Rl,envmap_fragment:bl,envmap_common_pars_fragment:wl,envmap_pars_fragment:Cl,envmap_pars_vertex:yl,envmap_physical_pars_fragment:Hl,envmap_vertex:Pl,fog_vertex:Ll,fog_pars_vertex:Dl,fog_fragment:Ul,fog_pars_fragment:Il,gradientmap_pars_fragment:Nl,lightmap_pars_fragment:Fl,lights_lambert_fragment:Ol,lights_lambert_pars_fragment:Bl,lights_pars_begin:Gl,lights_toon_fragment:Vl,lights_toon_pars_fragment:kl,lights_phong_fragment:zl,lights_phong_pars_fragment:Wl,lights_physical_fragment:Xl,lights_physical_pars_fragment:Yl,lights_fragment_begin:ql,lights_fragment_maps:Kl,lights_fragment_end:$l,logdepthbuf_fragment:Zl,logdepthbuf_pars_fragment:jl,logdepthbuf_pars_vertex:Ql,logdepthbuf_vertex:Jl,map_fragment:ef,map_pars_fragment:tf,map_particle_fragment:nf,map_particle_pars_fragment:af,metalnessmap_fragment:rf,metalnessmap_pars_fragment:of,morphinstance_vertex:sf,morphcolor_vertex:cf,morphnormal_vertex:lf,morphtarget_pars_vertex:ff,morphtarget_vertex:df,normal_fragment_begin:uf,normal_fragment_maps:pf,normal_pars_fragment:hf,normal_pars_vertex:mf,normal_vertex:_f,normalmap_pars_fragment:gf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:Ef,opaque_fragment:xf,packing:Tf,premultiplied_alpha_fragment:Af,project_vertex:Rf,dithering_fragment:bf,dithering_pars_fragment:wf,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:yf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:Lf,shadowmap_vertex:Df,shadowmask_pars_fragment:Uf,skinbase_vertex:If,skinning_pars_vertex:Nf,skinning_vertex:Ff,skinnormal_vertex:Of,specularmap_fragment:Bf,specularmap_pars_fragment:Gf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Vf,transmission_fragment:kf,transmission_pars_fragment:zf,uv_pars_fragment:Wf,uv_pars_vertex:Xf,uv_vertex:Yf,worldpos_vertex:qf,background_vert:Kf,background_frag:$f,backgroundCube_vert:Zf,backgroundCube_frag:jf,cube_vert:Qf,cube_frag:Jf,depth_vert:ed,depth_frag:td,distanceRGBA_vert:nd,distanceRGBA_frag:id,equirect_vert:ad,equirect_frag:rd,linedashed_vert:od,linedashed_frag:sd,meshbasic_vert:cd,meshbasic_frag:ld,meshlambert_vert:fd,meshlambert_frag:dd,meshmatcap_vert:ud,meshmatcap_frag:pd,meshnormal_vert:hd,meshnormal_frag:md,meshphong_vert:_d,meshphong_frag:gd,meshphysical_vert:vd,meshphysical_frag:Md,meshtoon_vert:Sd,meshtoon_frag:Ed,points_vert:xd,points_frag:Td,shadow_vert:Ad,shadow_frag:Rd,sprite_vert:bd,sprite_frag:wd},re={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},jt={basic:{uniforms:yt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:yt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:yt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:yt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:yt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:yt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:yt([re.points,re.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:yt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:yt([re.common,re.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:yt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:yt([re.sprite,re.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:yt([re.common,re.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:yt([re.lights,re.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};jt.physical={uniforms:yt([jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const xi={r:0,b:0,g:0},vn=new Ki,Cd=new li;function yd(e,n,t,i,o,a,c){const f=new ke(0);let M=a===!0?0:1,p,w,h=null,S=0,A=null;function L(E){let u=E.isScene===!0?E.background:null;return u&&u.isTexture&&(u=(E.backgroundBlurriness>0?t:n).get(u)),u}function b(E){let u=!1;const m=L(E);m===null?r(f,M):m&&m.isColor&&(r(m,1),u=!0);const _=e.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,c):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(e.autoClear||u)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function s(E,u){const m=L(u);m&&(m.isCubeTexture||m.mapping===qi)?(w===void 0&&(w=new Ye(new Lt(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:wr(jt.backgroundCube.uniforms),vertexShader:jt.backgroundCube.vertexShader,fragmentShader:jt.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),w.geometry.deleteAttribute("normal"),w.geometry.deleteAttribute("uv"),w.onBeforeRender=function(_,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(w.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(w)),vn.copy(u.backgroundRotation),vn.x*=-1,vn.y*=-1,vn.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(vn.y*=-1,vn.z*=-1),w.material.uniforms.envMap.value=m,w.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,w.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,w.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,w.material.uniforms.backgroundRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(vn)),w.material.toneMapped=ut.getTransfer(m.colorSpace)!==nt,(h!==m||S!==m.version||A!==e.toneMapping)&&(w.material.needsUpdate=!0,h=m,S=m.version,A=e.toneMapping),w.layers.enableAll(),E.unshift(w,w.geometry,w.material,0,0,null)):m&&m.isTexture&&(p===void 0&&(p=new Ye(new fn(2,2),new wt({name:"BackgroundMaterial",uniforms:wr(jt.background.uniforms),vertexShader:jt.background.vertexShader,fragmentShader:jt.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=m,p.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,p.material.toneMapped=ut.getTransfer(m.colorSpace)!==nt,m.matrixAutoUpdate===!0&&m.updateMatrix(),p.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||S!==m.version||A!==e.toneMapping)&&(p.material.needsUpdate=!0,h=m,S=m.version,A=e.toneMapping),p.layers.enableAll(),E.unshift(p,p.geometry,p.material,0,0,null))}function r(E,u){E.getRGB(xi,To(e)),i.buffers.color.setClear(xi.r,xi.g,xi.b,u,c)}function x(){w!==void 0&&(w.geometry.dispose(),w.material.dispose(),w=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(E,u=1){f.set(E),M=u,r(f,M)},getClearAlpha:function(){return M},setClearAlpha:function(E){M=E,r(f,M)},render:b,addToRenderList:s,dispose:x}}function Pd(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=S(null);let a=o,c=!1;function f(d,C,O,k,X){let $=!1;const W=h(k,O,C);a!==W&&(a=W,p(a.object)),$=A(d,k,O,X),$&&L(d,k,O,X),X!==null&&n.update(X,e.ELEMENT_ARRAY_BUFFER),($||c)&&(c=!1,u(d,C,O,k),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(X).buffer))}function M(){return e.createVertexArray()}function p(d){return e.bindVertexArray(d)}function w(d){return e.deleteVertexArray(d)}function h(d,C,O){const k=O.wireframe===!0;let X=i[d.id];X===void 0&&(X={},i[d.id]=X);let $=X[C.id];$===void 0&&($={},X[C.id]=$);let W=$[k];return W===void 0&&(W=S(M()),$[k]=W),W}function S(d){const C=[],O=[],k=[];for(let X=0;X<t;X++)C[X]=0,O[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:k,object:d,attributes:{},index:null}}function A(d,C,O,k){const X=a.attributes,$=C.attributes;let W=0;const ae=O.getAttributes();for(const U in ae)if(ae[U].location>=0){const oe=X[U];let he=$[U];if(he===void 0&&(U==="instanceMatrix"&&d.instanceMatrix&&(he=d.instanceMatrix),U==="instanceColor"&&d.instanceColor&&(he=d.instanceColor)),oe===void 0||oe.attribute!==he||he&&oe.data!==he.data)return!0;W++}return a.attributesNum!==W||a.index!==k}function L(d,C,O,k){const X={},$=C.attributes;let W=0;const ae=O.getAttributes();for(const U in ae)if(ae[U].location>=0){let oe=$[U];oe===void 0&&(U==="instanceMatrix"&&d.instanceMatrix&&(oe=d.instanceMatrix),U==="instanceColor"&&d.instanceColor&&(oe=d.instanceColor));const he={};he.attribute=oe,oe&&oe.data&&(he.data=oe.data),X[U]=he,W++}a.attributes=X,a.attributesNum=W,a.index=k}function b(){const d=a.newAttributes;for(let C=0,O=d.length;C<O;C++)d[C]=0}function s(d){r(d,0)}function r(d,C){const O=a.newAttributes,k=a.enabledAttributes,X=a.attributeDivisors;O[d]=1,k[d]===0&&(e.enableVertexAttribArray(d),k[d]=1),X[d]!==C&&(e.vertexAttribDivisor(d,C),X[d]=C)}function x(){const d=a.newAttributes,C=a.enabledAttributes;for(let O=0,k=C.length;O<k;O++)C[O]!==d[O]&&(e.disableVertexAttribArray(O),C[O]=0)}function E(d,C,O,k,X,$,W){W===!0?e.vertexAttribIPointer(d,C,O,X,$):e.vertexAttribPointer(d,C,O,k,X,$)}function u(d,C,O,k){b();const X=k.attributes,$=O.getAttributes(),W=C.defaultAttributeValues;for(const ae in $){const U=$[ae];if(U.location>=0){let Z=X[ae];if(Z===void 0&&(ae==="instanceMatrix"&&d.instanceMatrix&&(Z=d.instanceMatrix),ae==="instanceColor"&&d.instanceColor&&(Z=d.instanceColor)),Z!==void 0){const oe=Z.normalized,he=Z.itemSize,Re=n.get(Z);if(Re===void 0)continue;const Be=Re.buffer,Ne=Re.type,Ie=Re.bytesPerElement,z=Ne===e.INT||Ne===e.UNSIGNED_INT||Z.gpuType===vo;if(Z.isInterleavedBufferAttribute){const K=Z.data,de=K.stride,be=Z.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<U.locationSize;ve++)r(U.location+ve,K.meshPerAttribute);d.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<U.locationSize;ve++)s(U.location+ve);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let ve=0;ve<U.locationSize;ve++)E(U.location+ve,he/U.locationSize,Ne,oe,de*Ie,(be+he/U.locationSize*ve)*Ie,z)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)r(U.location+K,Z.meshPerAttribute);d.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<U.locationSize;K++)s(U.location+K);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let K=0;K<U.locationSize;K++)E(U.location+K,he/U.locationSize,Ne,oe,he*Ie,he/U.locationSize*K*Ie,z)}}else if(W!==void 0){const oe=W[ae];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(U.location,oe);break;case 3:e.vertexAttrib3fv(U.location,oe);break;case 4:e.vertexAttrib4fv(U.location,oe);break;default:e.vertexAttrib1fv(U.location,oe)}}}}x()}function m(){P();for(const d in i){const C=i[d];for(const O in C){const k=C[O];for(const X in k)w(k[X].object),delete k[X];delete C[O]}delete i[d]}}function _(d){if(i[d.id]===void 0)return;const C=i[d.id];for(const O in C){const k=C[O];for(const X in k)w(k[X].object),delete k[X];delete C[O]}delete i[d.id]}function R(d){for(const C in i){const O=i[C];if(O[d.id]===void 0)continue;const k=O[d.id];for(const X in k)w(k[X].object),delete k[X];delete O[d.id]}}function P(){v(),c=!0,a!==o&&(a=o,p(a.object))}function v(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:P,resetDefaultState:v,dispose:m,releaseStatesOfGeometry:_,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:s,disableUnusedAttributes:x}}function Ld(e,n,t){let i;function o(p){i=p}function a(p,w){e.drawArrays(i,p,w),t.update(w,i,1)}function c(p,w,h){h!==0&&(e.drawArraysInstanced(i,p,w,h),t.update(w,i,h))}function f(p,w,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,w,0,h);let A=0;for(let L=0;L<h;L++)A+=w[L];t.update(A,i,1)}function M(p,w,h,S){if(h===0)return;const A=n.get("WEBGL_multi_draw");if(A===null)for(let L=0;L<p.length;L++)c(p[L],w[L],S[L]);else{A.multiDrawArraysInstancedWEBGL(i,p,0,w,0,S,0,h);let L=0;for(let b=0;b<h;b++)L+=w[b]*S[b];t.update(L,i,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=M}function Dd(e,n,t,i){let o;function a(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const R=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(R){return!(R!==sn&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(R){const P=R===Xi&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(R!==yn&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Rn&&!P)}function M(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const w=M(p);w!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",w,"instead."),p=w);const h=t.logarithmicDepthBuffer===!0,S=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),A=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),s=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),u=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),m=L>0,_=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:M,textureFormatReadable:c,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:h,reversedDepthBuffer:S,maxTextures:A,maxVertexTextures:L,maxTextureSize:b,maxCubemapSize:s,maxAttributes:r,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:u,vertexTextures:m,maxSamples:_}}function Ud(e){const n=this;let t=null,i=0,o=!1,a=!1;const c=new Gs,f=new Ke,M={value:null,needsUpdate:!1};this.uniform=M,this.numPlanes=0,this.numIntersection=0,this.init=function(h,S){const A=h.length!==0||S||i!==0||o;return o=S,i=h.length,A},this.beginShadows=function(){a=!0,w(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,S){t=w(h,S,0)},this.setState=function(h,S,A){const L=h.clippingPlanes,b=h.clipIntersection,s=h.clipShadows,r=e.get(h);if(!o||L===null||L.length===0||a&&!s)a?w(null):p();else{const x=a?0:i,E=x*4;let u=r.clippingState||null;M.value=u,u=w(L,S,E,A);for(let m=0;m!==E;++m)u[m]=t[m];r.clippingState=u,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function p(){M.value!==t&&(M.value=t,M.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function w(h,S,A,L){const b=h!==null?h.length:0;let s=null;if(b!==0){if(s=M.value,L!==!0||s===null){const r=A+b*4,x=S.matrixWorldInverse;f.getNormalMatrix(x),(s===null||s.length<r)&&(s=new Float32Array(r));for(let E=0,u=A;E!==b;++E,u+=4)c.copy(h[E]).applyMatrix4(x,f),c.normal.toArray(s,u),s[u+3]=c.constant}M.value=s,M.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,s}}function Id(e){let n=new WeakMap;function t(c,f){return f===Ea?c.mapping=pi:f===xa&&(c.mapping=qn),c}function i(c){if(c&&c.isTexture){const f=c.mapping;if(f===Ea||f===xa)if(n.has(c)){const M=n.get(c).texture;return t(M,c.mapping)}else{const M=c.image;if(M&&M.height>0){const p=new ec(M.height);return p.fromEquirectangularTexture(e,c),n.set(c,p),c.addEventListener("dispose",o),t(p.texture,c.mapping)}else return null}}return c}function o(c){const f=c.target;f.removeEventListener("dispose",o);const M=n.get(f);M!==void 0&&(n.delete(f),M.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const kn=4,Dr=[.125,.215,.35,.446,.526,.582],Tn=20,ra=new ac,Ur=new ke;let oa=null,sa=0,ca=0,la=!1;const xn=(1+Math.sqrt(5))/2,Nn=1/xn,Ir=[new ze(-xn,Nn,0),new ze(xn,Nn,0),new ze(-Nn,0,xn),new ze(Nn,0,xn),new ze(0,xn,-Nn),new ze(0,xn,Nn),new ze(-1,1,-1),new ze(1,1,-1),new ze(-1,1,1),new ze(1,1,1)],Nd=new ze;class Nr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,a={}){const{size:c=256,position:f=Nd}=a;oa=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const M=this._allocateTargets();return M.depthBuffer=!0,this._sceneToCubeUV(n,i,o,M,f),t>0&&this._blur(M,0,0,t),this._applyPMREM(M),this._cleanup(M),M}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Br(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Or(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(oa,sa,ca),this._renderer.xr.enabled=la,n.scissorTest=!1,Ti(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===pi||n.mapping===qn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),oa=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Xi,format:sn,colorSpace:Yi,depthBuffer:!1},o=Fr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fr(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fd(a)),this._blurMaterial=Od(a,n,t)}return o}_compileMaterial(n){const t=new Ye(this._lodPlanes[0],n);this._renderer.compile(t,ra)}_sceneToCubeUV(n,t,i,o,a){const M=new ri(90,1,t,i),p=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],h=this._renderer,S=h.autoClear,A=h.toneMapping;h.getClearColor(Ur),h.toneMapping=pn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(o),h.clearDepth(),h.setRenderTarget(null));const b=new bt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),s=new Ye(new Lt,b);let r=!1;const x=n.background;x?x.isColor&&(b.color.copy(x),n.background=null,r=!0):(b.color.copy(Ur),r=!0);for(let E=0;E<6;E++){const u=E%3;u===0?(M.up.set(0,p[E],0),M.position.set(a.x,a.y,a.z),M.lookAt(a.x+w[E],a.y,a.z)):u===1?(M.up.set(0,0,p[E]),M.position.set(a.x,a.y,a.z),M.lookAt(a.x,a.y+w[E],a.z)):(M.up.set(0,p[E],0),M.position.set(a.x,a.y,a.z),M.lookAt(a.x,a.y,a.z+w[E]));const m=this._cubeSize;Ti(o,u*m,E>2?m:0,m,m),h.setRenderTarget(o),r&&h.render(s,M),h.render(n,M)}s.geometry.dispose(),s.material.dispose(),h.toneMapping=A,h.autoClear=S,n.background=x}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===pi||n.mapping===qn;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Br()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Or());const a=o?this._cubemapMaterial:this._equirectMaterial,c=new Ye(this._lodPlanes[0],a),f=a.uniforms;f.envMap.value=n;const M=this._cubeSize;Ti(t,0,0,3*M,2*M),i.setRenderTarget(t),i.render(c,ra)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),f=Ir[(o-a-1)%Ir.length];this._blur(n,a-1,a,c,f)}t.autoClear=i}_blur(n,t,i,o,a){const c=this._pingPongRenderTarget;this._halfBlur(n,c,t,i,o,"latitudinal",a),this._halfBlur(c,n,i,i,o,"longitudinal",a)}_halfBlur(n,t,i,o,a,c,f){const M=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const w=3,h=new Ye(this._lodPlanes[o],p),S=p.uniforms,A=this._sizeLods[i]-1,L=isFinite(a)?Math.PI/(2*A):2*Math.PI/(2*Tn-1),b=a/L,s=isFinite(a)?1+Math.floor(w*b):Tn;s>Tn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${s} samples when the maximum is set to ${Tn}`);const r=[];let x=0;for(let R=0;R<Tn;++R){const P=R/b,v=Math.exp(-P*P/2);r.push(v),R===0?x+=v:R<s&&(x+=2*v)}for(let R=0;R<r.length;R++)r[R]=r[R]/x;S.envMap.value=n.texture,S.samples.value=s,S.weights.value=r,S.latitudinal.value=c==="latitudinal",f&&(S.poleAxis.value=f);const{_lodMax:E}=this;S.dTheta.value=L,S.mipInt.value=E-i;const u=this._sizeLods[o],m=3*u*(o>E-kn?o-E+kn:0),_=4*(this._cubeSize-u);Ti(t,m,_,3*u,2*u),M.setRenderTarget(t),M.render(h,ra)}}function Fd(e){const n=[],t=[],i=[];let o=e;const a=e-kn+1+Dr.length;for(let c=0;c<a;c++){const f=Math.pow(2,o);t.push(f);let M=1/f;c>e-kn?M=Dr[c-e+kn-1]:c===0&&(M=0),i.push(M);const p=1/(f-2),w=-p,h=1+p,S=[w,w,h,w,h,h,w,w,h,h,w,h],A=6,L=6,b=3,s=2,r=1,x=new Float32Array(b*L*A),E=new Float32Array(s*L*A),u=new Float32Array(r*L*A);for(let _=0;_<A;_++){const R=_%3*2/3-1,P=_>2?0:-1,v=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];x.set(v,b*L*_),E.set(S,s*L*_);const d=[_,_,_,_,_,_];u.set(d,r*L*_)}const m=new Yt;m.setAttribute("position",new kt(x,b)),m.setAttribute("uv",new kt(E,s)),m.setAttribute("faceIndex",new kt(u,r)),n.push(m),o>kn&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Fr(e,n,t){const i=new Xn(e,n,t);return i.texture.mapping=qi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ti(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function Od(e,n,t){const i=new Float32Array(Tn),o=new ze(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Tn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:La(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Or(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:La(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Br(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:La(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function La(){return`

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
	`}function Bd(e){let n=new WeakMap,t=null;function i(f){if(f&&f.isTexture){const M=f.mapping,p=M===Ea||M===xa,w=M===pi||M===qn;if(p||w){let h=n.get(f);const S=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==S)return t===null&&(t=new Nr(e)),h=p?t.fromEquirectangular(f,h):t.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,n.set(f,h),h.texture;if(h!==void 0)return h.texture;{const A=f.image;return p&&A&&A.height>0||w&&A&&o(A)?(t===null&&(t=new Nr(e)),h=p?t.fromEquirectangular(f):t.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,n.set(f,h),f.addEventListener("dispose",a),h.texture):null}}}return f}function o(f){let M=0;const p=6;for(let w=0;w<p;w++)f[w]!==void 0&&M++;return M===p}function a(f){const M=f.target;M.removeEventListener("dispose",a);const p=n.get(M);p!==void 0&&(n.delete(M),p.dispose())}function c(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function Gd(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&pa("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Hd(e,n,t,i){const o={},a=new WeakMap;function c(h){const S=h.target;S.index!==null&&n.remove(S.index);for(const L in S.attributes)n.remove(S.attributes[L]);S.removeEventListener("dispose",c),delete o[S.id];const A=a.get(S);A&&(n.remove(A),a.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function f(h,S){return o[S.id]===!0||(S.addEventListener("dispose",c),o[S.id]=!0,t.memory.geometries++),S}function M(h){const S=h.attributes;for(const A in S)n.update(S[A],e.ARRAY_BUFFER)}function p(h){const S=[],A=h.index,L=h.attributes.position;let b=0;if(A!==null){const x=A.array;b=A.version;for(let E=0,u=x.length;E<u;E+=3){const m=x[E+0],_=x[E+1],R=x[E+2];S.push(m,_,_,R,R,m)}}else if(L!==void 0){const x=L.array;b=L.version;for(let E=0,u=x.length/3-1;E<u;E+=3){const m=E+0,_=E+1,R=E+2;S.push(m,_,_,R,R,m)}}else return;const s=new(sc(S)?rc:oc)(S,1);s.version=b;const r=a.get(h);r&&n.remove(r),a.set(h,s)}function w(h){const S=a.get(h);if(S){const A=h.index;A!==null&&S.version<A.version&&p(h)}else p(h);return a.get(h)}return{get:f,update:M,getWireframeAttribute:w}}function Vd(e,n,t){let i;function o(S){i=S}let a,c;function f(S){a=S.type,c=S.bytesPerElement}function M(S,A){e.drawElements(i,A,a,S*c),t.update(A,i,1)}function p(S,A,L){L!==0&&(e.drawElementsInstanced(i,A,a,S*c,L),t.update(A,i,L))}function w(S,A,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,A,0,a,S,0,L);let s=0;for(let r=0;r<L;r++)s+=A[r];t.update(s,i,1)}function h(S,A,L,b){if(L===0)return;const s=n.get("WEBGL_multi_draw");if(s===null)for(let r=0;r<S.length;r++)p(S[r]/c,A[r],b[r]);else{s.multiDrawElementsInstancedWEBGL(i,A,0,a,S,0,b,0,L);let r=0;for(let x=0;x<L;x++)r+=A[x]*b[x];t.update(r,i,1)}}this.setMode=o,this.setIndex=f,this.render=M,this.renderInstances=p,this.renderMultiDraw=w,this.renderMultiDrawInstances=h}function kd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,f){switch(t.calls++,c){case e.TRIANGLES:t.triangles+=f*(a/3);break;case e.LINES:t.lines+=f*(a/2);break;case e.LINE_STRIP:t.lines+=f*(a-1);break;case e.LINE_LOOP:t.lines+=f*a;break;case e.POINTS:t.points+=f*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function zd(e,n,t){const i=new WeakMap,o=new Pt;function a(c,f,M){const p=c.morphTargetInfluences,w=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,h=w!==void 0?w.length:0;let S=i.get(f);if(S===void 0||S.count!==h){let v=function(){R.dispose(),i.delete(f),f.removeEventListener("dispose",v)};S!==void 0&&S.texture.dispose();const A=f.morphAttributes.position!==void 0,L=f.morphAttributes.normal!==void 0,b=f.morphAttributes.color!==void 0,s=f.morphAttributes.position||[],r=f.morphAttributes.normal||[],x=f.morphAttributes.color||[];let E=0;A===!0&&(E=1),L===!0&&(E=2),b===!0&&(E=3);let u=f.attributes.position.count*E,m=1;u>n.maxTextureSize&&(m=Math.ceil(u/n.maxTextureSize),u=n.maxTextureSize);const _=new Float32Array(u*m*4*h),R=new xo(_,u,m,h);R.type=Rn,R.needsUpdate=!0;const P=E*4;for(let d=0;d<h;d++){const C=s[d],O=r[d],k=x[d],X=u*m*4*d;for(let $=0;$<C.count;$++){const W=$*P;A===!0&&(o.fromBufferAttribute(C,$),_[X+W+0]=o.x,_[X+W+1]=o.y,_[X+W+2]=o.z,_[X+W+3]=0),L===!0&&(o.fromBufferAttribute(O,$),_[X+W+4]=o.x,_[X+W+5]=o.y,_[X+W+6]=o.z,_[X+W+7]=0),b===!0&&(o.fromBufferAttribute(k,$),_[X+W+8]=o.x,_[X+W+9]=o.y,_[X+W+10]=o.z,_[X+W+11]=k.itemSize===4?o.w:1)}}S={count:h,texture:R,size:new Rt(u,m)},i.set(f,S),f.addEventListener("dispose",v)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)M.getUniforms().setValue(e,"morphTexture",c.morphTexture,t);else{let A=0;for(let b=0;b<p.length;b++)A+=p[b];const L=f.morphTargetsRelative?1:1-A;M.getUniforms().setValue(e,"morphTargetBaseInfluence",L),M.getUniforms().setValue(e,"morphTargetInfluences",p)}M.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),M.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:a}}function Wd(e,n,t,i){let o=new WeakMap;function a(M){const p=i.render.frame,w=M.geometry,h=n.get(M,w);if(o.get(h)!==p&&(n.update(h),o.set(h,p)),M.isInstancedMesh&&(M.hasEventListener("dispose",f)===!1&&M.addEventListener("dispose",f),o.get(M)!==p&&(t.update(M.instanceMatrix,e.ARRAY_BUFFER),M.instanceColor!==null&&t.update(M.instanceColor,e.ARRAY_BUFFER),o.set(M,p))),M.isSkinnedMesh){const S=M.skeleton;o.get(S)!==p&&(S.update(),o.set(S,p))}return h}function c(){o=new WeakMap}function f(M){const p=M.target;p.removeEventListener("dispose",f),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:c}}const Io=new Mc,Gr=new uo(1,1),No=new xo,Fo=new vc,Oo=new gc,Hr=[],Vr=[],kr=new Float32Array(16),zr=new Float32Array(9),Wr=new Float32Array(4);function Kn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let a=Hr[o];if(a===void 0&&(a=new Float32Array(o),Hr[o]=a),n!==0){i.toArray(a,0);for(let c=1,f=0;c!==n;++c)f+=t,e[c].toArray(a,f)}return a}function ht(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function mt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Zi(e,n){let t=Vr[n];t===void 0&&(t=new Int32Array(n),Vr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Xd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Yd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ht(t,n))return;e.uniform2fv(this.addr,n),mt(t,n)}}function qd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ht(t,n))return;e.uniform3fv(this.addr,n),mt(t,n)}}function Kd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ht(t,n))return;e.uniform4fv(this.addr,n),mt(t,n)}}function $d(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ht(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),mt(t,n)}else{if(ht(t,i))return;Wr.set(i),e.uniformMatrix2fv(this.addr,!1,Wr),mt(t,i)}}function Zd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ht(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),mt(t,n)}else{if(ht(t,i))return;zr.set(i),e.uniformMatrix3fv(this.addr,!1,zr),mt(t,i)}}function jd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ht(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),mt(t,n)}else{if(ht(t,i))return;kr.set(i),e.uniformMatrix4fv(this.addr,!1,kr),mt(t,i)}}function Qd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Jd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ht(t,n))return;e.uniform2iv(this.addr,n),mt(t,n)}}function eu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ht(t,n))return;e.uniform3iv(this.addr,n),mt(t,n)}}function tu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ht(t,n))return;e.uniform4iv(this.addr,n),mt(t,n)}}function nu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function iu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ht(t,n))return;e.uniform2uiv(this.addr,n),mt(t,n)}}function au(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ht(t,n))return;e.uniform3uiv(this.addr,n),mt(t,n)}}function ru(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ht(t,n))return;e.uniform4uiv(this.addr,n),mt(t,n)}}function ou(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let a;this.type===e.SAMPLER_2D_SHADOW?(Gr.compareFunction=po,a=Gr):a=Io,t.setTexture2D(n||a,o)}function su(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||Fo,o)}function cu(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||Oo,o)}function lu(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||No,o)}function fu(e){switch(e){case 5126:return Xd;case 35664:return Yd;case 35665:return qd;case 35666:return Kd;case 35674:return $d;case 35675:return Zd;case 35676:return jd;case 5124:case 35670:return Qd;case 35667:case 35671:return Jd;case 35668:case 35672:return eu;case 35669:case 35673:return tu;case 5125:return nu;case 36294:return iu;case 36295:return au;case 36296:return ru;case 35678:case 36198:case 36298:case 36306:case 35682:return ou;case 35679:case 36299:case 36307:return su;case 35680:case 36300:case 36308:case 36293:return cu;case 36289:case 36303:case 36311:case 36292:return lu}}function du(e,n){e.uniform1fv(this.addr,n)}function uu(e,n){const t=Kn(n,this.size,2);e.uniform2fv(this.addr,t)}function pu(e,n){const t=Kn(n,this.size,3);e.uniform3fv(this.addr,t)}function hu(e,n){const t=Kn(n,this.size,4);e.uniform4fv(this.addr,t)}function mu(e,n){const t=Kn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function _u(e,n){const t=Kn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function gu(e,n){const t=Kn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function vu(e,n){e.uniform1iv(this.addr,n)}function Mu(e,n){e.uniform2iv(this.addr,n)}function Su(e,n){e.uniform3iv(this.addr,n)}function Eu(e,n){e.uniform4iv(this.addr,n)}function xu(e,n){e.uniform1uiv(this.addr,n)}function Tu(e,n){e.uniform2uiv(this.addr,n)}function Au(e,n){e.uniform3uiv(this.addr,n)}function Ru(e,n){e.uniform4uiv(this.addr,n)}function bu(e,n,t){const i=this.cache,o=n.length,a=Zi(t,o);ht(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));for(let c=0;c!==o;++c)t.setTexture2D(n[c]||Io,a[c])}function wu(e,n,t){const i=this.cache,o=n.length,a=Zi(t,o);ht(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));for(let c=0;c!==o;++c)t.setTexture3D(n[c]||Fo,a[c])}function Cu(e,n,t){const i=this.cache,o=n.length,a=Zi(t,o);ht(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));for(let c=0;c!==o;++c)t.setTextureCube(n[c]||Oo,a[c])}function yu(e,n,t){const i=this.cache,o=n.length,a=Zi(t,o);ht(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));for(let c=0;c!==o;++c)t.setTexture2DArray(n[c]||No,a[c])}function Pu(e){switch(e){case 5126:return du;case 35664:return uu;case 35665:return pu;case 35666:return hu;case 35674:return mu;case 35675:return _u;case 35676:return gu;case 5124:case 35670:return vu;case 35667:case 35671:return Mu;case 35668:case 35672:return Su;case 35669:case 35673:return Eu;case 5125:return xu;case 36294:return Tu;case 36295:return Au;case 36296:return Ru;case 35678:case 36198:case 36298:case 36306:case 35682:return bu;case 35679:case 36299:case 36307:return wu;case 35680:case 36300:case 36308:case 36293:return Cu;case 36289:case 36303:case 36311:case 36292:return yu}}class Lu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fu(t.type)}}class Du{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pu(t.type)}}class Uu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const f=o[a];f.setValue(n,t[f.id],i)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function Xr(e,n){e.seq.push(n),e.map[n.id]=n}function Iu(e,n,t){const i=e.name,o=i.length;for(fa.lastIndex=0;;){const a=fa.exec(i),c=fa.lastIndex;let f=a[1];const M=a[2]==="]",p=a[3];if(M&&(f=f|0),p===void 0||p==="["&&c+2===o){Xr(t,p===void 0?new Lu(f,e,n):new Du(f,e,n));break}else{let h=t.map[f];h===void 0&&(h=new Uu(f),Xr(t,h)),t=h}}}class Pi{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=n.getActiveUniform(t,o),c=n.getUniformLocation(t,a.name);Iu(a,c,this)}}setValue(n,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let a=0,c=t.length;a!==c;++a){const f=t[a],M=i[f.id];M.needsUpdate!==!1&&f.setValue(n,M.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,a=n.length;o!==a;++o){const c=n[o];c.id in t&&i.push(c)}return i}}function Yr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Nu=37297;let Fu=0;function Ou(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let c=o;c<a;c++){const f=c+1;i.push(`${f===n?">":" "} ${f}: ${t[c]}`)}return i.join(`
`)}const qr=new Ke;function Bu(e){ut._getMatrix(qr,ut.workingColorSpace,e);const n=`mat3( ${qr.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(e)){case Ao:return[n,"LinearTransferOETF"];case nt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Kr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const f=parseInt(c[1]);return t.toUpperCase()+`

`+a+`

`+Ou(e.getShaderSource(n),f)}else return a}function Gu(e,n){const t=Bu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hu(e,n){let t;switch(n){case _c:t="Linear";break;case mc:t="Reinhard";break;case hc:t="Cineon";break;case pc:t="ACESFilmic";break;case uc:t="AgX";break;case dc:t="Neutral";break;case fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ai=new ze;function Vu(){ut.getLuminanceCoefficients(Ai);const e=Ai.x.toFixed(4),n=Ai.y.toFixed(4),t=Ai.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ku(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ii).join(`
`)}function zu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Wu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=e.getActiveAttrib(n,o),c=a.name;let f=1;a.type===e.FLOAT_MAT2&&(f=2),a.type===e.FLOAT_MAT3&&(f=3),a.type===e.FLOAT_MAT4&&(f=4),t[c]={type:a.type,location:e.getAttribLocation(n,c),locationSize:f}}return t}function ii(e){return e!==""}function $r(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Zr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(e){return e.replace(Xu,qu)}const Yu=new Map;function qu(e,n){let t=Ve[n];if(t===void 0){const i=Yu.get(n);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Ta(t)}const Ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jr(e){return e.replace(Ku,$u)}function $u(e,n,t,i){let o="";for(let a=parseInt(n);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Qr(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Zu(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ho?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===lc?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===tn&&(n="SHADOWMAP_TYPE_VSM"),n}function ju(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case pi:case qn:n="ENVMAP_TYPE_CUBE";break;case qi:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Qu(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===qn&&(n="ENVMAP_MODE_REFRACTION"),n}function Ju(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Tc:n="ENVMAP_BLENDING_MULTIPLY";break;case xc:n="ENVMAP_BLENDING_MIX";break;case Ec:n="ENVMAP_BLENDING_ADD";break}return n}function ep(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function tp(e,n,t,i){const o=e.getContext(),a=t.defines;let c=t.vertexShader,f=t.fragmentShader;const M=Zu(t),p=ju(t),w=Qu(t),h=Ju(t),S=ep(t),A=ku(t),L=zu(a),b=o.createProgram();let s,r,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(s=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(ii).join(`
`),s.length>0&&(s+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(ii).join(`
`),r.length>0&&(r+=`
`)):(s=[Qr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+w:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+M:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ii).join(`
`),r=[Qr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+w:"",t.envMap?"#define "+h:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+M:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==pn?Hu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Gu("linearToOutputTexel",t.outputColorSpace),Vu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ii).join(`
`)),c=Ta(c),c=$r(c,t),c=Zr(c,t),f=Ta(f),f=$r(f,t),f=Zr(f,t),c=jr(c),f=jr(f),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,s=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+s,r=["#define varying in",t.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const E=x+s+c,u=x+r+f,m=Yr(o,o.VERTEX_SHADER,E),_=Yr(o,o.FRAGMENT_SHADER,u);o.attachShader(b,m),o.attachShader(b,_),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function R(C){if(e.debug.checkShaderErrors){const O=o.getProgramInfoLog(b)||"",k=o.getShaderInfoLog(m)||"",X=o.getShaderInfoLog(_)||"",$=O.trim(),W=k.trim(),ae=X.trim();let U=!0,Z=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,b,m,_);else{const oe=Kr(o,m,"vertex"),he=Kr(o,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+oe+`
`+he)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||ae==="")&&(Z=!1);Z&&(C.diagnostics={runnable:U,programLog:$,vertexShader:{log:W,prefix:s},fragmentShader:{log:ae,prefix:r}})}o.deleteShader(m),o.deleteShader(_),P=new Pi(o,b),v=Wu(o,b)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let d=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=o.getProgramParameter(b,Nu)),d},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fu++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=m,this.fragmentShader=_,this}let np=0;class ip{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(n);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new ap(n),t.set(n,i)),i}}class ap{constructor(n){this.id=np++,this.code=n,this.usedTimes=0}}function rp(e,n,t,i,o,a,c){const f=new cc,M=new ip,p=new Set,w=[],h=o.logarithmicDepthBuffer,S=o.vertexTextures;let A=o.precision;const L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(v){return p.add(v),v===0?"uv":`uv${v}`}function s(v,d,C,O,k){const X=O.fog,$=k.geometry,W=v.isMeshStandardMaterial?O.environment:null,ae=(v.isMeshStandardMaterial?t:n).get(v.envMap||W),U=ae&&ae.mapping===qi?ae.image.height:null,Z=L[v.type];v.precision!==null&&(A=o.getMaxPrecision(v.precision),A!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",A,"instead."));const oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=oe!==void 0?oe.length:0;let Re=0;$.morphAttributes.position!==void 0&&(Re=1),$.morphAttributes.normal!==void 0&&(Re=2),$.morphAttributes.color!==void 0&&(Re=3);let Be,Ne,Ie,z;if(Z){const $e=jt[Z];Be=$e.vertexShader,Ne=$e.fragmentShader}else Be=v.vertexShader,Ne=v.fragmentShader,M.update(v),Ie=M.getVertexShaderID(v),z=M.getFragmentShaderID(v);const K=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),be=k.isInstancedMesh===!0,ve=k.isBatchedMesh===!0,Fe=!!v.map,at=!!v.matcap,y=!!ae,je=!!v.aoMap,ye=!!v.lightMap,Te=!!v.bumpMap,ue=!!v.normalMap,Xe=!!v.displacementMap,fe=!!v.emissiveMap,Pe=!!v.metalnessMap,Ze=!!v.roughnessMap,Ce=v.anisotropy>0,T=v.clearcoat>0,l=v.dispersion>0,N=v.iridescence>0,H=v.sheen>0,Y=v.transmission>0,V=Ce&&!!v.anisotropyMap,Ee=T&&!!v.clearcoatMap,ne=T&&!!v.clearcoatNormalMap,_e=T&&!!v.clearcoatRoughnessMap,Me=N&&!!v.iridescenceMap,ee=N&&!!v.iridescenceThicknessMap,le=H&&!!v.sheenColorMap,De=H&&!!v.sheenRoughnessMap,xe=!!v.specularMap,se=!!v.specularColorMap,Ge=!!v.specularIntensityMap,D=Y&&!!v.transmissionMap,te=Y&&!!v.thicknessMap,ie=!!v.gradientMap,me=!!v.alphaMap,Q=v.alphaTest>0,q=!!v.alphaHash,Se=!!v.extensions;let Oe=pn;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Oe=e.toneMapping);const et={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Be,fragmentShader:Ne,defines:v.defines,customVertexShaderID:Ie,customFragmentShaderID:z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:A,batching:ve,batchingColor:ve&&k._colorsTexture!==null,instancing:be,instancingColor:be&&k.instanceColor!==null,instancingMorph:be&&k.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:K===null?e.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Yi,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:at,envMap:y,envMapMode:y&&ae.mapping,envMapCubeUVHeight:U,aoMap:je,lightMap:ye,bumpMap:Te,normalMap:ue,displacementMap:S&&Xe,emissiveMap:fe,normalMapObjectSpace:ue&&v.normalMapType===ic,normalMapTangentSpace:ue&&v.normalMapType===nc,metalnessMap:Pe,roughnessMap:Ze,anisotropy:Ce,anisotropyMap:V,clearcoat:T,clearcoatMap:Ee,clearcoatNormalMap:ne,clearcoatRoughnessMap:_e,dispersion:l,iridescence:N,iridescenceMap:Me,iridescenceThicknessMap:ee,sheen:H,sheenColorMap:le,sheenRoughnessMap:De,specularMap:xe,specularColorMap:se,specularIntensityMap:Ge,transmission:Y,transmissionMap:D,thicknessMap:te,gradientMap:ie,opaque:v.transparent===!1&&v.blending===yi&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:Q,alphaHash:q,combine:v.combine,mapUv:Fe&&b(v.map.channel),aoMapUv:je&&b(v.aoMap.channel),lightMapUv:ye&&b(v.lightMap.channel),bumpMapUv:Te&&b(v.bumpMap.channel),normalMapUv:ue&&b(v.normalMap.channel),displacementMapUv:Xe&&b(v.displacementMap.channel),emissiveMapUv:fe&&b(v.emissiveMap.channel),metalnessMapUv:Pe&&b(v.metalnessMap.channel),roughnessMapUv:Ze&&b(v.roughnessMap.channel),anisotropyMapUv:V&&b(v.anisotropyMap.channel),clearcoatMapUv:Ee&&b(v.clearcoatMap.channel),clearcoatNormalMapUv:ne&&b(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&b(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&b(v.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&b(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&b(v.sheenColorMap.channel),sheenRoughnessMapUv:De&&b(v.sheenRoughnessMap.channel),specularMapUv:xe&&b(v.specularMap.channel),specularColorMapUv:se&&b(v.specularColorMap.channel),specularIntensityMapUv:Ge&&b(v.specularIntensityMap.channel),transmissionMapUv:D&&b(v.transmissionMap.channel),thicknessMapUv:te&&b(v.thicknessMap.channel),alphaMapUv:me&&b(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ue||Ce),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Fe||me),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Re,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:fe&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===st,flipSided:v.side===Vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return et.vertexUv1s=p.has(1),et.vertexUv2s=p.has(2),et.vertexUv3s=p.has(3),p.clear(),et}function r(v){const d=[];if(v.shaderID?d.push(v.shaderID):(d.push(v.customVertexShaderID),d.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)d.push(C),d.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(x(d,v),E(d,v),d.push(e.outputColorSpace)),d.push(v.customProgramCacheKey),d.join()}function x(v,d){v.push(d.precision),v.push(d.outputColorSpace),v.push(d.envMapMode),v.push(d.envMapCubeUVHeight),v.push(d.mapUv),v.push(d.alphaMapUv),v.push(d.lightMapUv),v.push(d.aoMapUv),v.push(d.bumpMapUv),v.push(d.normalMapUv),v.push(d.displacementMapUv),v.push(d.emissiveMapUv),v.push(d.metalnessMapUv),v.push(d.roughnessMapUv),v.push(d.anisotropyMapUv),v.push(d.clearcoatMapUv),v.push(d.clearcoatNormalMapUv),v.push(d.clearcoatRoughnessMapUv),v.push(d.iridescenceMapUv),v.push(d.iridescenceThicknessMapUv),v.push(d.sheenColorMapUv),v.push(d.sheenRoughnessMapUv),v.push(d.specularMapUv),v.push(d.specularColorMapUv),v.push(d.specularIntensityMapUv),v.push(d.transmissionMapUv),v.push(d.thicknessMapUv),v.push(d.combine),v.push(d.fogExp2),v.push(d.sizeAttenuation),v.push(d.morphTargetsCount),v.push(d.morphAttributeCount),v.push(d.numDirLights),v.push(d.numPointLights),v.push(d.numSpotLights),v.push(d.numSpotLightMaps),v.push(d.numHemiLights),v.push(d.numRectAreaLights),v.push(d.numDirLightShadows),v.push(d.numPointLightShadows),v.push(d.numSpotLightShadows),v.push(d.numSpotLightShadowsWithMaps),v.push(d.numLightProbes),v.push(d.shadowMapType),v.push(d.toneMapping),v.push(d.numClippingPlanes),v.push(d.numClipIntersection),v.push(d.depthPacking)}function E(v,d){f.disableAll(),d.supportsVertexTextures&&f.enable(0),d.instancing&&f.enable(1),d.instancingColor&&f.enable(2),d.instancingMorph&&f.enable(3),d.matcap&&f.enable(4),d.envMap&&f.enable(5),d.normalMapObjectSpace&&f.enable(6),d.normalMapTangentSpace&&f.enable(7),d.clearcoat&&f.enable(8),d.iridescence&&f.enable(9),d.alphaTest&&f.enable(10),d.vertexColors&&f.enable(11),d.vertexAlphas&&f.enable(12),d.vertexUv1s&&f.enable(13),d.vertexUv2s&&f.enable(14),d.vertexUv3s&&f.enable(15),d.vertexTangents&&f.enable(16),d.anisotropy&&f.enable(17),d.alphaHash&&f.enable(18),d.batching&&f.enable(19),d.dispersion&&f.enable(20),d.batchingColor&&f.enable(21),d.gradientMap&&f.enable(22),v.push(f.mask),f.disableAll(),d.fog&&f.enable(0),d.useFog&&f.enable(1),d.flatShading&&f.enable(2),d.logarithmicDepthBuffer&&f.enable(3),d.reversedDepthBuffer&&f.enable(4),d.skinning&&f.enable(5),d.morphTargets&&f.enable(6),d.morphNormals&&f.enable(7),d.morphColors&&f.enable(8),d.premultipliedAlpha&&f.enable(9),d.shadowMapEnabled&&f.enable(10),d.doubleSided&&f.enable(11),d.flipSided&&f.enable(12),d.useDepthPacking&&f.enable(13),d.dithering&&f.enable(14),d.transmission&&f.enable(15),d.sheen&&f.enable(16),d.opaque&&f.enable(17),d.pointsUvs&&f.enable(18),d.decodeVideoTexture&&f.enable(19),d.decodeVideoTextureEmissive&&f.enable(20),d.alphaToCoverage&&f.enable(21),v.push(f.mask)}function u(v){const d=L[v.type];let C;if(d){const O=jt[d];C=tc.clone(O.uniforms)}else C=v.uniforms;return C}function m(v,d){let C;for(let O=0,k=w.length;O<k;O++){const X=w[O];if(X.cacheKey===d){C=X,++C.usedTimes;break}}return C===void 0&&(C=new tp(e,d,v,a),w.push(C)),C}function _(v){if(--v.usedTimes===0){const d=w.indexOf(v);w[d]=w[w.length-1],w.pop(),v.destroy()}}function R(v){M.remove(v)}function P(){M.dispose()}return{getParameters:s,getProgramCacheKey:r,getUniforms:u,acquireProgram:m,releaseProgram:_,releaseShaderCache:R,programs:w,dispose:P}}function op(){let e=new WeakMap;function n(c){return e.has(c)}function t(c){let f=e.get(c);return f===void 0&&(f={},e.set(c,f)),f}function i(c){e.delete(c)}function o(c,f,M){e.get(c)[f]=M}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:a}}function sp(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Jr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function eo(){const e=[];let n=0;const t=[],i=[],o=[];function a(){n=0,t.length=0,i.length=0,o.length=0}function c(h,S,A,L,b,s){let r=e[n];return r===void 0?(r={id:h.id,object:h,geometry:S,material:A,groupOrder:L,renderOrder:h.renderOrder,z:b,group:s},e[n]=r):(r.id=h.id,r.object=h,r.geometry=S,r.material=A,r.groupOrder=L,r.renderOrder=h.renderOrder,r.z=b,r.group=s),n++,r}function f(h,S,A,L,b,s){const r=c(h,S,A,L,b,s);A.transmission>0?i.push(r):A.transparent===!0?o.push(r):t.push(r)}function M(h,S,A,L,b,s){const r=c(h,S,A,L,b,s);A.transmission>0?i.unshift(r):A.transparent===!0?o.unshift(r):t.unshift(r)}function p(h,S){t.length>1&&t.sort(h||sp),i.length>1&&i.sort(S||Jr),o.length>1&&o.sort(S||Jr)}function w(){for(let h=n,S=e.length;h<S;h++){const A=e[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:f,unshift:M,finish:w,sort:p}}function cp(){let e=new WeakMap;function n(i,o){const a=e.get(i);let c;return a===void 0?(c=new eo,e.set(i,[c])):o>=a.length?(c=new eo,a.push(c)):c=a[o],c}function t(){e=new WeakMap}return{get:n,dispose:t}}function lp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ze,color:new ke};break;case"SpotLight":t={position:new ze,direction:new ze,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ze,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ze,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[n.id]=t,t}}}function fp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let dp=0;function up(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function pp(e){const n=new lp,t=fp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new ze);const o=new ze,a=new li,c=new li;function f(p){let w=0,h=0,S=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let A=0,L=0,b=0,s=0,r=0,x=0,E=0,u=0,m=0,_=0,R=0;p.sort(up);for(let v=0,d=p.length;v<d;v++){const C=p[v],O=C.color,k=C.intensity,X=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)w+=O.r*k,h+=O.g*k,S+=O.b*k;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],k);R++}else if(C.isDirectionalLight){const W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ae=C.shadow,U=t.get(C);U.shadowIntensity=ae.intensity,U.shadowBias=ae.bias,U.shadowNormalBias=ae.normalBias,U.shadowRadius=ae.radius,U.shadowMapSize=ae.mapSize,i.directionalShadow[A]=U,i.directionalShadowMap[A]=$,i.directionalShadowMatrix[A]=C.shadow.matrix,x++}i.directional[A]=W,A++}else if(C.isSpotLight){const W=n.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(O).multiplyScalar(k),W.distance=X,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[b]=W;const ae=C.shadow;if(C.map&&(i.spotLightMap[m]=C.map,m++,ae.updateMatrices(C),C.castShadow&&_++),i.spotLightMatrix[b]=ae.matrix,C.castShadow){const U=t.get(C);U.shadowIntensity=ae.intensity,U.shadowBias=ae.bias,U.shadowNormalBias=ae.normalBias,U.shadowRadius=ae.radius,U.shadowMapSize=ae.mapSize,i.spotShadow[b]=U,i.spotShadowMap[b]=$,u++}b++}else if(C.isRectAreaLight){const W=n.get(C);W.color.copy(O).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[s]=W,s++}else if(C.isPointLight){const W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const ae=C.shadow,U=t.get(C);U.shadowIntensity=ae.intensity,U.shadowBias=ae.bias,U.shadowNormalBias=ae.normalBias,U.shadowRadius=ae.radius,U.shadowMapSize=ae.mapSize,U.shadowCameraNear=ae.camera.near,U.shadowCameraFar=ae.camera.far,i.pointShadow[L]=U,i.pointShadowMap[L]=$,i.pointShadowMatrix[L]=C.shadow.matrix,E++}i.point[L]=W,L++}else if(C.isHemisphereLight){const W=n.get(C);W.skyColor.copy(C.color).multiplyScalar(k),W.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[r]=W,r++}}s>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=w,i.ambient[1]=h,i.ambient[2]=S;const P=i.hash;(P.directionalLength!==A||P.pointLength!==L||P.spotLength!==b||P.rectAreaLength!==s||P.hemiLength!==r||P.numDirectionalShadows!==x||P.numPointShadows!==E||P.numSpotShadows!==u||P.numSpotMaps!==m||P.numLightProbes!==R)&&(i.directional.length=A,i.spot.length=b,i.rectArea.length=s,i.point.length=L,i.hemi.length=r,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=u,i.spotShadowMap.length=u,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=u+m-_,i.spotLightMap.length=m,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=R,P.directionalLength=A,P.pointLength=L,P.spotLength=b,P.rectAreaLength=s,P.hemiLength=r,P.numDirectionalShadows=x,P.numPointShadows=E,P.numSpotShadows=u,P.numSpotMaps=m,P.numLightProbes=R,i.version=dp++)}function M(p,w){let h=0,S=0,A=0,L=0,b=0;const s=w.matrixWorldInverse;for(let r=0,x=p.length;r<x;r++){const E=p[r];if(E.isDirectionalLight){const u=i.directional[h];u.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),u.direction.sub(o),u.direction.transformDirection(s),h++}else if(E.isSpotLight){const u=i.spot[A];u.position.setFromMatrixPosition(E.matrixWorld),u.position.applyMatrix4(s),u.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),u.direction.sub(o),u.direction.transformDirection(s),A++}else if(E.isRectAreaLight){const u=i.rectArea[L];u.position.setFromMatrixPosition(E.matrixWorld),u.position.applyMatrix4(s),c.identity(),a.copy(E.matrixWorld),a.premultiply(s),c.extractRotation(a),u.halfWidth.set(E.width*.5,0,0),u.halfHeight.set(0,E.height*.5,0),u.halfWidth.applyMatrix4(c),u.halfHeight.applyMatrix4(c),L++}else if(E.isPointLight){const u=i.point[S];u.position.setFromMatrixPosition(E.matrixWorld),u.position.applyMatrix4(s),S++}else if(E.isHemisphereLight){const u=i.hemi[b];u.direction.setFromMatrixPosition(E.matrixWorld),u.direction.transformDirection(s),b++}}}return{setup:f,setupView:M,state:i}}function to(e){const n=new pp(e),t=[],i=[];function o(w){p.camera=w,t.length=0,i.length=0}function a(w){t.push(w)}function c(w){i.push(w)}function f(){n.setup(t)}function M(w){n.setupView(t,w)}const p={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:f,setupLightsView:M,pushLight:a,pushShadow:c}}function hp(e){let n=new WeakMap;function t(o,a=0){const c=n.get(o);let f;return c===void 0?(f=new to(e),n.set(o,[f])):a>=c.length?(f=new to(e),c.push(f)):f=c[a],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const mp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_p=`uniform sampler2D shadow_pass;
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
}`;function gp(e,n,t){let i=new fo;const o=new Rt,a=new Rt,c=new Pt,f=new Hs({depthPacking:Vs}),M=new ks,p={},w=t.maxTextureSize,h={[fi]:Vt,[Vt]:fi,[st]:st},S=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:mp,fragmentShader:_p}),A=S.clone();A.defines.HORIZONTAL_PASS=1;const L=new Yt;L.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ye(L,S),s=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let r=this.type;this.render=function(_,R,P){if(s.enabled===!1||s.autoUpdate===!1&&s.needsUpdate===!1||_.length===0)return;const v=e.getRenderTarget(),d=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),O=e.state;O.setBlending(wn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const k=r!==tn&&this.type===tn,X=r===tn&&this.type!==tn;for(let $=0,W=_.length;$<W;$++){const ae=_[$],U=ae.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;o.copy(U.mapSize);const Z=U.getFrameExtents();if(o.multiply(Z),a.copy(U.mapSize),(o.x>w||o.y>w)&&(o.x>w&&(a.x=Math.floor(w/Z.x),o.x=a.x*Z.x,U.mapSize.x=a.x),o.y>w&&(a.y=Math.floor(w/Z.y),o.y=a.y*Z.y,U.mapSize.y=a.y)),U.map===null||k===!0||X===!0){const he=this.type!==tn?{minFilter:oi,magFilter:oi}:{};U.map!==null&&U.map.dispose(),U.map=new Xn(o.x,o.y,he),U.map.texture.name=ae.name+".shadowMap",U.camera.updateProjectionMatrix()}e.setRenderTarget(U.map),e.clear();const oe=U.getViewportCount();for(let he=0;he<oe;he++){const Re=U.getViewport(he);c.set(a.x*Re.x,a.y*Re.y,a.x*Re.z,a.y*Re.w),O.viewport(c),U.updateMatrices(ae,he),i=U.getFrustum(),u(R,P,U.camera,ae,this.type)}U.isPointLightShadow!==!0&&this.type===tn&&x(U,P),U.needsUpdate=!1}r=this.type,s.needsUpdate=!1,e.setRenderTarget(v,d,C)};function x(_,R){const P=n.update(b);S.defines.VSM_SAMPLES!==_.blurSamples&&(S.defines.VSM_SAMPLES=_.blurSamples,A.defines.VSM_SAMPLES=_.blurSamples,S.needsUpdate=!0,A.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Xn(o.x,o.y)),S.uniforms.shadow_pass.value=_.map.texture,S.uniforms.resolution.value=_.mapSize,S.uniforms.radius.value=_.radius,e.setRenderTarget(_.mapPass),e.clear(),e.renderBufferDirect(R,null,P,S,b,null),A.uniforms.shadow_pass.value=_.mapPass.texture,A.uniforms.resolution.value=_.mapSize,A.uniforms.radius.value=_.radius,e.setRenderTarget(_.map),e.clear(),e.renderBufferDirect(R,null,P,A,b,null)}function E(_,R,P,v){let d=null;const C=P.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)d=C;else if(d=P.isPointLight===!0?M:f,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=d.uuid,k=R.uuid;let X=p[O];X===void 0&&(X={},p[O]=X);let $=X[k];$===void 0&&($=d.clone(),X[k]=$,R.addEventListener("dispose",m)),d=$}if(d.visible=R.visible,d.wireframe=R.wireframe,v===tn?d.side=R.shadowSide!==null?R.shadowSide:R.side:d.side=R.shadowSide!==null?R.shadowSide:h[R.side],d.alphaMap=R.alphaMap,d.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,d.map=R.map,d.clipShadows=R.clipShadows,d.clippingPlanes=R.clippingPlanes,d.clipIntersection=R.clipIntersection,d.displacementMap=R.displacementMap,d.displacementScale=R.displacementScale,d.displacementBias=R.displacementBias,d.wireframeLinewidth=R.wireframeLinewidth,d.linewidth=R.linewidth,P.isPointLight===!0&&d.isMeshDistanceMaterial===!0){const O=e.properties.get(d);O.light=P}return d}function u(_,R,P,v,d){if(_.visible===!1)return;if(_.layers.test(R.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&d===tn)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);const k=n.update(_),X=_.material;if(Array.isArray(X)){const $=k.groups;for(let W=0,ae=$.length;W<ae;W++){const U=$[W],Z=X[U.materialIndex];if(Z&&Z.visible){const oe=E(_,Z,v,d);_.onBeforeShadow(e,_,R,P,k,oe,U),e.renderBufferDirect(P,null,k,oe,_,U),_.onAfterShadow(e,_,R,P,k,oe,U)}}}else if(X.visible){const $=E(_,X,v,d);_.onBeforeShadow(e,_,R,P,k,$,null),e.renderBufferDirect(P,null,k,$,_,null),_.onAfterShadow(e,_,R,P,k,$,null)}}const O=_.children;for(let k=0,X=O.length;k<X;k++)u(O[k],R,P,v,d)}function m(_){_.target.removeEventListener("dispose",m);for(const P in p){const v=p[P],d=_.target.uuid;d in v&&(v[d].dispose(),delete v[d])}}}const vp={[Sa]:Ma,[va]:ma,[ga]:ha,[Ni]:_a,[Ma]:Sa,[ma]:va,[ha]:ga,[_a]:Ni};function Mp(e,n){function t(){let D=!1;const te=new Pt;let ie=null;const me=new Pt(0,0,0,0);return{setMask:function(Q){ie!==Q&&!D&&(e.colorMask(Q,Q,Q,Q),ie=Q)},setLocked:function(Q){D=Q},setClear:function(Q,q,Se,Oe,et){et===!0&&(Q*=Oe,q*=Oe,Se*=Oe),te.set(Q,q,Se,Oe),me.equals(te)===!1&&(e.clearColor(Q,q,Se,Oe),me.copy(te))},reset:function(){D=!1,ie=null,me.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,ie=null,me=null,Q=null;return{setReversed:function(q){if(te!==q){const Se=n.get("EXT_clip_control");q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),te=q;const Oe=Q;Q=null,this.setClear(Oe)}},getReversed:function(){return te},setTest:function(q){q?K(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(q){ie!==q&&!D&&(e.depthMask(q),ie=q)},setFunc:function(q){if(te&&(q=vp[q]),me!==q){switch(q){case Sa:e.depthFunc(e.NEVER);break;case Ma:e.depthFunc(e.ALWAYS);break;case va:e.depthFunc(e.LESS);break;case Ni:e.depthFunc(e.LEQUAL);break;case ga:e.depthFunc(e.EQUAL);break;case _a:e.depthFunc(e.GEQUAL);break;case ma:e.depthFunc(e.GREATER);break;case ha:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}me=q}},setLocked:function(q){D=q},setClear:function(q){Q!==q&&(te&&(q=1-q),e.clearDepth(q),Q=q)},reset:function(){D=!1,ie=null,me=null,Q=null,te=!1}}}function o(){let D=!1,te=null,ie=null,me=null,Q=null,q=null,Se=null,Oe=null,et=null;return{setTest:function($e){D||($e?K(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function($e){te!==$e&&!D&&(e.stencilMask($e),te=$e)},setFunc:function($e,en,qt){(ie!==$e||me!==en||Q!==qt)&&(e.stencilFunc($e,en,qt),ie=$e,me=en,Q=qt)},setOp:function($e,en,qt){(q!==$e||Se!==en||Oe!==qt)&&(e.stencilOp($e,en,qt),q=$e,Se=en,Oe=qt)},setLocked:function($e){D=$e},setClear:function($e){et!==$e&&(e.clearStencil($e),et=$e)},reset:function(){D=!1,te=null,ie=null,me=null,Q=null,q=null,Se=null,Oe=null,et=null}}}const a=new t,c=new i,f=new o,M=new WeakMap,p=new WeakMap;let w={},h={},S=new WeakMap,A=[],L=null,b=!1,s=null,r=null,x=null,E=null,u=null,m=null,_=null,R=new ke(0,0,0),P=0,v=!1,d=null,C=null,O=null,k=null,X=null;const $=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ae=0;const U=e.getParameter(e.VERSION);U.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(U)[1]),W=ae>=1):U.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),W=ae>=2);let Z=null,oe={};const he=e.getParameter(e.SCISSOR_BOX),Re=e.getParameter(e.VIEWPORT),Be=new Pt().fromArray(he),Ne=new Pt().fromArray(Re);function Ie(D,te,ie,me){const Q=new Uint8Array(4),q=e.createTexture();e.bindTexture(D,q),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<ie;Se++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,me,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(te+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return q}const z={};z[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),f.setClear(0),K(e.DEPTH_TEST),c.setFunc(Ni),Te(!1),ue(Ar),K(e.CULL_FACE),je(wn);function K(D){w[D]!==!0&&(e.enable(D),w[D]=!0)}function de(D){w[D]!==!1&&(e.disable(D),w[D]=!1)}function be(D,te){return h[D]!==te?(e.bindFramebuffer(D,te),h[D]=te,D===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=te),D===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=te),!0):!1}function ve(D,te){let ie=A,me=!1;if(D){ie=S.get(te),ie===void 0&&(ie=[],S.set(te,ie));const Q=D.textures;if(ie.length!==Q.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let q=0,Se=Q.length;q<Se;q++)ie[q]=e.COLOR_ATTACHMENT0+q;ie.length=Q.length,me=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,me=!0);me&&e.drawBuffers(ie)}function Fe(D){return L!==D?(e.useProgram(D),L=D,!0):!1}const at={[jn]:e.FUNC_ADD,[us]:e.FUNC_SUBTRACT,[ds]:e.FUNC_REVERSE_SUBTRACT};at[Ac]=e.MIN,at[Rc]=e.MAX;const y={[ws]:e.ZERO,[bs]:e.ONE,[Rs]:e.SRC_COLOR,[As]:e.SRC_ALPHA,[Ts]:e.SRC_ALPHA_SATURATE,[xs]:e.DST_COLOR,[Es]:e.DST_ALPHA,[Ss]:e.ONE_MINUS_SRC_COLOR,[Ms]:e.ONE_MINUS_SRC_ALPHA,[vs]:e.ONE_MINUS_DST_COLOR,[gs]:e.ONE_MINUS_DST_ALPHA,[_s]:e.CONSTANT_COLOR,[ms]:e.ONE_MINUS_CONSTANT_COLOR,[hs]:e.CONSTANT_ALPHA,[ps]:e.ONE_MINUS_CONSTANT_ALPHA};function je(D,te,ie,me,Q,q,Se,Oe,et,$e){if(D===wn){b===!0&&(de(e.BLEND),b=!1);return}if(b===!1&&(K(e.BLEND),b=!0),D!==Js){if(D!==s||$e!==v){if((r!==jn||u!==jn)&&(e.blendEquation(e.FUNC_ADD),r=jn,u=jn),$e)switch(D){case yi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yn:e.blendFunc(e.ONE,e.ONE);break;case br:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case yi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case br:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,E=null,m=null,_=null,R.set(0,0,0),P=0,s=D,v=$e}return}Q=Q||te,q=q||ie,Se=Se||me,(te!==r||Q!==u)&&(e.blendEquationSeparate(at[te],at[Q]),r=te,u=Q),(ie!==x||me!==E||q!==m||Se!==_)&&(e.blendFuncSeparate(y[ie],y[me],y[q],y[Se]),x=ie,E=me,m=q,_=Se),(Oe.equals(R)===!1||et!==P)&&(e.blendColor(Oe.r,Oe.g,Oe.b,et),R.copy(Oe),P=et),s=D,v=!1}function ye(D,te){D.side===st?de(e.CULL_FACE):K(e.CULL_FACE);let ie=D.side===Vt;te&&(ie=!ie),Te(ie),D.blending===yi&&D.transparent===!1?je(wn):je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),a.setMask(D.colorWrite);const me=D.stencilWrite;f.setTest(me),me&&(f.setMask(D.stencilWriteMask),f.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),f.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?K(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){d!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),d=D)}function ue(D){D!==js?(K(e.CULL_FACE),D!==C&&(D===Ar?e.cullFace(e.BACK):D===Qs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),C=D}function Xe(D){D!==O&&(W&&e.lineWidth(D),O=D)}function fe(D,te,ie){D?(K(e.POLYGON_OFFSET_FILL),(k!==te||X!==ie)&&(e.polygonOffset(te,ie),k=te,X=ie)):de(e.POLYGON_OFFSET_FILL)}function Pe(D){D?K(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Ze(D){D===void 0&&(D=e.TEXTURE0+$-1),Z!==D&&(e.activeTexture(D),Z=D)}function Ce(D,te,ie){ie===void 0&&(Z===null?ie=e.TEXTURE0+$-1:ie=Z);let me=oe[ie];me===void 0&&(me={type:void 0,texture:void 0},oe[ie]=me),(me.type!==D||me.texture!==te)&&(Z!==ie&&(e.activeTexture(ie),Z=ie),e.bindTexture(D,te||z[D]),me.type=D,me.texture=te)}function T(){const D=oe[Z];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function l(){try{e.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{e.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{e.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{e.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{e.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{e.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{e.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(D){Be.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),Be.copy(D))}function De(D){Ne.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),Ne.copy(D))}function xe(D,te){let ie=p.get(te);ie===void 0&&(ie=new WeakMap,p.set(te,ie));let me=ie.get(D);me===void 0&&(me=e.getUniformBlockIndex(te,D.name),ie.set(D,me))}function se(D,te){const me=p.get(te).get(D);M.get(te)!==me&&(e.uniformBlockBinding(te,me,D.__bindingPointIndex),M.set(te,me))}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),c.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),w={},Z=null,oe={},h={},S=new WeakMap,A=[],L=null,b=!1,s=null,r=null,x=null,E=null,u=null,m=null,_=null,R=new ke(0,0,0),P=0,v=!1,d=null,C=null,O=null,k=null,X=null,Be.set(0,0,e.canvas.width,e.canvas.height),Ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),f.reset()}return{buffers:{color:a,depth:c,stencil:f},enable:K,disable:de,bindFramebuffer:be,drawBuffers:ve,useProgram:Fe,setBlending:je,setMaterial:ye,setFlipSided:Te,setCullFace:ue,setLineWidth:Xe,setPolygonOffset:fe,setScissorTest:Pe,activeTexture:Ze,bindTexture:Ce,unbindTexture:T,compressedTexImage2D:l,compressedTexImage3D:N,texImage2D:Me,texImage3D:ee,updateUBOMapping:xe,uniformBlockBinding:se,texStorage2D:ne,texStorage3D:_e,texSubImage2D:H,texSubImage3D:Y,compressedTexSubImage2D:V,compressedTexSubImage3D:Ee,scissor:le,viewport:De,reset:Ge}}function Sp(e,n,t,i,o,a,c){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,M=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Rt,w=new WeakMap;let h;const S=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(T,l){return A?new OffscreenCanvas(T,l):Sc("canvas")}function b(T,l,N){let H=1;const Y=Ce(T);if((Y.width>N||Y.height>N)&&(H=N/Math.max(Y.width,Y.height)),H<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const V=Math.floor(H*Y.width),Ee=Math.floor(H*Y.height);h===void 0&&(h=L(V,Ee));const ne=l?L(V,Ee):h;return ne.width=V,ne.height=Ee,ne.getContext("2d").drawImage(T,0,0,V,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+V+"x"+Ee+")."),ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),T;return T}function s(T){return T.generateMipmaps}function r(T){e.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(T,l,N,H,Y=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let V=l;if(l===e.RED&&(N===e.FLOAT&&(V=e.R32F),N===e.HALF_FLOAT&&(V=e.R16F),N===e.UNSIGNED_BYTE&&(V=e.R8)),l===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.R8UI),N===e.UNSIGNED_SHORT&&(V=e.R16UI),N===e.UNSIGNED_INT&&(V=e.R32UI),N===e.BYTE&&(V=e.R8I),N===e.SHORT&&(V=e.R16I),N===e.INT&&(V=e.R32I)),l===e.RG&&(N===e.FLOAT&&(V=e.RG32F),N===e.HALF_FLOAT&&(V=e.RG16F),N===e.UNSIGNED_BYTE&&(V=e.RG8)),l===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.RG8UI),N===e.UNSIGNED_SHORT&&(V=e.RG16UI),N===e.UNSIGNED_INT&&(V=e.RG32UI),N===e.BYTE&&(V=e.RG8I),N===e.SHORT&&(V=e.RG16I),N===e.INT&&(V=e.RG32I)),l===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.RGB8UI),N===e.UNSIGNED_SHORT&&(V=e.RGB16UI),N===e.UNSIGNED_INT&&(V=e.RGB32UI),N===e.BYTE&&(V=e.RGB8I),N===e.SHORT&&(V=e.RGB16I),N===e.INT&&(V=e.RGB32I)),l===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),N===e.UNSIGNED_INT&&(V=e.RGBA32UI),N===e.BYTE&&(V=e.RGBA8I),N===e.SHORT&&(V=e.RGBA16I),N===e.INT&&(V=e.RGBA32I)),l===e.RGB&&(N===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),l===e.RGBA){const Ee=Y?Ao:ut.getTransfer(H);N===e.FLOAT&&(V=e.RGBA32F),N===e.HALF_FLOAT&&(V=e.RGBA16F),N===e.UNSIGNED_BYTE&&(V=Ee===nt?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function u(T,l){let N;return T?l===null||l===ui||l===di?N=e.DEPTH24_STENCIL8:l===Rn?N=e.DEPTH32F_STENCIL8:l===Fi&&(N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===ui||l===di?N=e.DEPTH_COMPONENT24:l===Rn?N=e.DEPTH_COMPONENT32F:l===Fi&&(N=e.DEPTH_COMPONENT16),N}function m(T,l){return s(T)===!0||T.isFramebufferTexture&&T.minFilter!==oi&&T.minFilter!==Vn?Math.log2(Math.max(l.width,l.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?l.mipmaps.length:1}function _(T){const l=T.target;l.removeEventListener("dispose",_),P(l),l.isVideoTexture&&w.delete(l)}function R(T){const l=T.target;l.removeEventListener("dispose",R),d(l)}function P(T){const l=i.get(T);if(l.__webglInit===void 0)return;const N=T.source,H=S.get(N);if(H){const Y=H[l.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&v(T),Object.keys(H).length===0&&S.delete(N)}i.remove(T)}function v(T){const l=i.get(T);e.deleteTexture(l.__webglTexture);const N=T.source,H=S.get(N);delete H[l.__cacheKey],c.memory.textures--}function d(T){const l=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(l.__webglFramebuffer[H]))for(let Y=0;Y<l.__webglFramebuffer[H].length;Y++)e.deleteFramebuffer(l.__webglFramebuffer[H][Y]);else e.deleteFramebuffer(l.__webglFramebuffer[H]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[H])}else{if(Array.isArray(l.__webglFramebuffer))for(let H=0;H<l.__webglFramebuffer.length;H++)e.deleteFramebuffer(l.__webglFramebuffer[H]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let H=0;H<l.__webglColorRenderbuffer.length;H++)l.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[H]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const N=T.textures;for(let H=0,Y=N.length;H<Y;H++){const V=i.get(N[H]);V.__webglTexture&&(e.deleteTexture(V.__webglTexture),c.memory.textures--),i.remove(N[H])}i.remove(T)}let C=0;function O(){C=0}function k(){const T=C;return T>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+o.maxTextures),C+=1,T}function X(T){const l=[];return l.push(T.wrapS),l.push(T.wrapT),l.push(T.wrapR||0),l.push(T.magFilter),l.push(T.minFilter),l.push(T.anisotropy),l.push(T.internalFormat),l.push(T.format),l.push(T.type),l.push(T.generateMipmaps),l.push(T.premultiplyAlpha),l.push(T.flipY),l.push(T.unpackAlignment),l.push(T.colorSpace),l.join()}function $(T,l){const N=i.get(T);if(T.isVideoTexture&&Pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){const H=T.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(N,T,l);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+l)}function W(T,l){const N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){z(N,T,l);return}t.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+l)}function ae(T,l){const N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){z(N,T,l);return}t.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+l)}function U(T,l){const N=i.get(T);if(T.version>0&&N.__version!==T.version){K(N,T,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+l)}const Z={[Ps]:e.REPEAT,[ys]:e.CLAMP_TO_EDGE,[Cs]:e.MIRRORED_REPEAT},oe={[oi]:e.NEAREST,[Ls]:e.NEAREST_MIPMAP_NEAREST,[Ei]:e.NEAREST_MIPMAP_LINEAR,[Vn]:e.LINEAR,[ea]:e.LINEAR_MIPMAP_NEAREST,[ni]:e.LINEAR_MIPMAP_LINEAR},he={[Bs]:e.NEVER,[Os]:e.ALWAYS,[Fs]:e.LESS,[po]:e.LEQUAL,[Ns]:e.EQUAL,[Is]:e.GEQUAL,[Us]:e.GREATER,[Ds]:e.NOTEQUAL};function Re(T,l){if(l.type===Rn&&n.has("OES_texture_float_linear")===!1&&(l.magFilter===Vn||l.magFilter===ea||l.magFilter===Ei||l.magFilter===ni||l.minFilter===Vn||l.minFilter===ea||l.minFilter===Ei||l.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Z[l.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Z[l.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Z[l.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,oe[l.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,oe[l.minFilter]),l.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,he[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===oi||l.minFilter!==Ei&&l.minFilter!==ni||l.type===Rn&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const N=n.get("EXT_texture_filter_anisotropic");e.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,o.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function Be(T,l){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,l.addEventListener("dispose",_));const H=l.source;let Y=S.get(H);Y===void 0&&(Y={},S.set(H,Y));const V=X(l);if(V!==T.__cacheKey){Y[V]===void 0&&(Y[V]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,N=!0),Y[V].usedTimes++;const Ee=Y[T.__cacheKey];Ee!==void 0&&(Y[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&v(l)),T.__cacheKey=V,T.__webglTexture=Y[V].texture}return N}function Ne(T,l,N){return Math.floor(Math.floor(T/N)/l)}function Ie(T,l,N,H){const V=T.updateRanges;if(V.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,N,H,l.data);else{V.sort((ee,le)=>ee.start-le.start);let Ee=0;for(let ee=1;ee<V.length;ee++){const le=V[Ee],De=V[ee],xe=le.start+le.count,se=Ne(De.start,l.width,4),Ge=Ne(le.start,l.width,4);De.start<=xe+1&&se===Ge&&Ne(De.start+De.count-1,l.width,4)===se?le.count=Math.max(le.count,De.start+De.count-le.start):(++Ee,V[Ee]=De)}V.length=Ee+1;const ne=e.getParameter(e.UNPACK_ROW_LENGTH),_e=e.getParameter(e.UNPACK_SKIP_PIXELS),Me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let ee=0,le=V.length;ee<le;ee++){const De=V[ee],xe=Math.floor(De.start/4),se=Math.ceil(De.count/4),Ge=xe%l.width,D=Math.floor(xe/l.width),te=se,ie=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,D),t.texSubImage2D(e.TEXTURE_2D,0,Ge,D,te,ie,N,H,l.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ne),e.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),e.pixelStorei(e.UNPACK_SKIP_ROWS,Me)}}function z(T,l,N){let H=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(H=e.TEXTURE_3D);const Y=Be(T,l),V=l.source;t.bindTexture(H,T.__webglTexture,e.TEXTURE0+N);const Ee=i.get(V);if(V.version!==Ee.__version||Y===!0){t.activeTexture(e.TEXTURE0+N);const ne=ut.getPrimaries(ut.workingColorSpace),_e=l.colorSpace===Hn?null:ut.getPrimaries(l.colorSpace),Me=l.colorSpace===Hn||ne===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ee=b(l.image,!1,o.maxTextureSize);ee=Ze(l,ee);const le=a.convert(l.format,l.colorSpace),De=a.convert(l.type);let xe=E(l.internalFormat,le,De,l.colorSpace,l.isVideoTexture);Re(H,l);let se;const Ge=l.mipmaps,D=l.isVideoTexture!==!0,te=Ee.__version===void 0||Y===!0,ie=V.dataReady,me=m(l,ee);if(l.isDepthTexture)xe=u(l.format===Ii,l.type),te&&(D?t.texStorage2D(e.TEXTURE_2D,1,xe,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,xe,ee.width,ee.height,0,le,De,null));else if(l.isDataTexture)if(Ge.length>0){D&&te&&t.texStorage2D(e.TEXTURE_2D,me,xe,Ge[0].width,Ge[0].height);for(let Q=0,q=Ge.length;Q<q;Q++)se=Ge[Q],D?ie&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,le,De,se.data):t.texImage2D(e.TEXTURE_2D,Q,xe,se.width,se.height,0,le,De,se.data);l.generateMipmaps=!1}else D?(te&&t.texStorage2D(e.TEXTURE_2D,me,xe,ee.width,ee.height),ie&&Ie(l,ee,le,De)):t.texImage2D(e.TEXTURE_2D,0,xe,ee.width,ee.height,0,le,De,ee.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){D&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,me,xe,Ge[0].width,Ge[0].height,ee.depth);for(let Q=0,q=Ge.length;Q<q;Q++)if(se=Ge[Q],l.format!==sn)if(le!==null)if(D){if(ie)if(l.layerUpdates.size>0){const Se=Cr(se.width,se.height,l.format,l.type);for(const Oe of l.layerUpdates){const et=se.data.subarray(Oe*Se/se.data.BYTES_PER_ELEMENT,(Oe+1)*Se/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Oe,se.width,se.height,1,le,et)}l.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,ee.depth,le,se.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,xe,se.width,se.height,ee.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ie&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,ee.depth,le,De,se.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,xe,se.width,se.height,ee.depth,0,le,De,se.data)}else{D&&te&&t.texStorage2D(e.TEXTURE_2D,me,xe,Ge[0].width,Ge[0].height);for(let Q=0,q=Ge.length;Q<q;Q++)se=Ge[Q],l.format!==sn?le!==null?D?ie&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,le,se.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,xe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ie&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,le,De,se.data):t.texImage2D(e.TEXTURE_2D,Q,xe,se.width,se.height,0,le,De,se.data)}else if(l.isDataArrayTexture)if(D){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,me,xe,ee.width,ee.height,ee.depth),ie)if(l.layerUpdates.size>0){const Q=Cr(ee.width,ee.height,l.format,l.type);for(const q of l.layerUpdates){const Se=ee.data.subarray(q*Q/ee.data.BYTES_PER_ELEMENT,(q+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,ee.width,ee.height,1,le,De,Se)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,De,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,xe,ee.width,ee.height,ee.depth,0,le,De,ee.data);else if(l.isData3DTexture)D?(te&&t.texStorage3D(e.TEXTURE_3D,me,xe,ee.width,ee.height,ee.depth),ie&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,De,ee.data)):t.texImage3D(e.TEXTURE_3D,0,xe,ee.width,ee.height,ee.depth,0,le,De,ee.data);else if(l.isFramebufferTexture){if(te)if(D)t.texStorage2D(e.TEXTURE_2D,me,xe,ee.width,ee.height);else{let Q=ee.width,q=ee.height;for(let Se=0;Se<me;Se++)t.texImage2D(e.TEXTURE_2D,Se,xe,Q,q,0,le,De,null),Q>>=1,q>>=1}}else if(Ge.length>0){if(D&&te){const Q=Ce(Ge[0]);t.texStorage2D(e.TEXTURE_2D,me,xe,Q.width,Q.height)}for(let Q=0,q=Ge.length;Q<q;Q++)se=Ge[Q],D?ie&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,le,De,se):t.texImage2D(e.TEXTURE_2D,Q,xe,le,De,se);l.generateMipmaps=!1}else if(D){if(te){const Q=Ce(ee);t.texStorage2D(e.TEXTURE_2D,me,xe,Q.width,Q.height)}ie&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,le,De,ee)}else t.texImage2D(e.TEXTURE_2D,0,xe,le,De,ee);s(l)&&r(H),Ee.__version=V.version,l.onUpdate&&l.onUpdate(l)}T.__version=l.version}function K(T,l,N){if(l.image.length!==6)return;const H=Be(T,l),Y=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+N);const V=i.get(Y);if(Y.version!==V.__version||H===!0){t.activeTexture(e.TEXTURE0+N);const Ee=ut.getPrimaries(ut.workingColorSpace),ne=l.colorSpace===Hn?null:ut.getPrimaries(l.colorSpace),_e=l.colorSpace===Hn||Ee===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Me=l.isCompressedTexture||l.image[0].isCompressedTexture,ee=l.image[0]&&l.image[0].isDataTexture,le=[];for(let q=0;q<6;q++)!Me&&!ee?le[q]=b(l.image[q],!0,o.maxCubemapSize):le[q]=ee?l.image[q].image:l.image[q],le[q]=Ze(l,le[q]);const De=le[0],xe=a.convert(l.format,l.colorSpace),se=a.convert(l.type),Ge=E(l.internalFormat,xe,se,l.colorSpace),D=l.isVideoTexture!==!0,te=V.__version===void 0||H===!0,ie=Y.dataReady;let me=m(l,De);Re(e.TEXTURE_CUBE_MAP,l);let Q;if(Me){D&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,me,Ge,De.width,De.height);for(let q=0;q<6;q++){Q=le[q].mipmaps;for(let Se=0;Se<Q.length;Se++){const Oe=Q[Se];l.format!==sn?xe!==null?D?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,0,0,Oe.width,Oe.height,xe,Oe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,Ge,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,0,0,Oe.width,Oe.height,xe,se,Oe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,Ge,Oe.width,Oe.height,0,xe,se,Oe.data)}}}else{if(Q=l.mipmaps,D&&te){Q.length>0&&me++;const q=Ce(le[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,me,Ge,q.width,q.height)}for(let q=0;q<6;q++)if(ee){D?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,le[q].width,le[q].height,xe,se,le[q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ge,le[q].width,le[q].height,0,xe,se,le[q].data);for(let Se=0;Se<Q.length;Se++){const et=Q[Se].image[q].image;D?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,0,0,et.width,et.height,xe,se,et.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,Ge,et.width,et.height,0,xe,se,et.data)}}else{D?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,xe,se,le[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ge,xe,se,le[q]);for(let Se=0;Se<Q.length;Se++){const Oe=Q[Se];D?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,0,0,xe,se,Oe.image[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,Ge,xe,se,Oe.image[q])}}}s(l)&&r(e.TEXTURE_CUBE_MAP),V.__version=Y.version,l.onUpdate&&l.onUpdate(l)}T.__version=l.version}function de(T,l,N,H,Y,V){const Ee=a.convert(N.format,N.colorSpace),ne=a.convert(N.type),_e=E(N.internalFormat,Ee,ne,N.colorSpace),Me=i.get(l),ee=i.get(N);if(ee.__renderTarget=l,!Me.__hasExternalTextures){const le=Math.max(1,l.width>>V),De=Math.max(1,l.height>>V);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,V,_e,le,De,l.depth,0,Ee,ne,null):t.texImage2D(Y,V,_e,le,De,0,Ee,ne,null)}t.bindFramebuffer(e.FRAMEBUFFER,T),fe(l)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,Y,ee.__webglTexture,0,Xe(l)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,Y,ee.__webglTexture,V),t.bindFramebuffer(e.FRAMEBUFFER,null)}function be(T,l,N){if(e.bindRenderbuffer(e.RENDERBUFFER,T),l.depthBuffer){const H=l.depthTexture,Y=H&&H.isDepthTexture?H.type:null,V=u(l.stencilBuffer,Y),Ee=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=Xe(l);fe(l)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,V,l.width,l.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,V,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,V,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,T)}else{const H=l.textures;for(let Y=0;Y<H.length;Y++){const V=H[Y],Ee=a.convert(V.format,V.colorSpace),ne=a.convert(V.type),_e=E(V.internalFormat,Ee,ne,V.colorSpace),Me=Xe(l);N&&fe(l)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,_e,l.width,l.height):fe(l)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,_e,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,_e,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(T,l){if(l&&l.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,T),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=i.get(l.depthTexture);H.__renderTarget=l,(!H.__webglTexture||l.depthTexture.image.width!==l.width||l.depthTexture.image.height!==l.height)&&(l.depthTexture.image.width=l.width,l.depthTexture.image.height=l.height,l.depthTexture.needsUpdate=!0),$(l.depthTexture,0);const Y=H.__webglTexture,V=Xe(l);if(l.depthTexture.format===wa)fe(l)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0);else if(l.depthTexture.format===Ii)fe(l)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Fe(T){const l=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==T.depthTexture){const H=T.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),H){const Y=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,H.removeEventListener("dispose",Y)};H.addEventListener("dispose",Y),l.__depthDisposeCallback=Y}l.__boundDepthTexture=H}if(T.depthTexture&&!l.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const H=T.texture.mipmaps;H&&H.length>0?ve(l.__webglFramebuffer[0],T):ve(l.__webglFramebuffer,T)}else if(N){l.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[H]),l.__webglDepthbuffer[H]===void 0)l.__webglDepthbuffer[H]=e.createRenderbuffer(),be(l.__webglDepthbuffer[H],T,!1);else{const Y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=l.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,V)}}else{const H=T.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),be(l.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,V)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function at(T,l,N){const H=i.get(T);l!==void 0&&de(H.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&Fe(T)}function y(T){const l=T.texture,N=i.get(T),H=i.get(l);T.addEventListener("dispose",R);const Y=T.textures,V=T.isWebGLCubeRenderTarget===!0,Ee=Y.length>1;if(Ee||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=l.version,c.memory.textures++),V){N.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(l.mipmaps&&l.mipmaps.length>0){N.__webglFramebuffer[ne]=[];for(let _e=0;_e<l.mipmaps.length;_e++)N.__webglFramebuffer[ne][_e]=e.createFramebuffer()}else N.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(l.mipmaps&&l.mipmaps.length>0){N.__webglFramebuffer=[];for(let ne=0;ne<l.mipmaps.length;ne++)N.__webglFramebuffer[ne]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let ne=0,_e=Y.length;ne<_e;ne++){const Me=i.get(Y[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),c.memory.textures++)}if(T.samples>0&&fe(T)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ne=0;ne<Y.length;ne++){const _e=Y[ne];N.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ne]);const Me=a.convert(_e.format,_e.colorSpace),ee=a.convert(_e.type),le=E(_e.internalFormat,Me,ee,_e.colorSpace,T.isXRRenderTarget===!0),De=Xe(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,le,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,N.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),be(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(V){t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),Re(e.TEXTURE_CUBE_MAP,l);for(let ne=0;ne<6;ne++)if(l.mipmaps&&l.mipmaps.length>0)for(let _e=0;_e<l.mipmaps.length;_e++)de(N.__webglFramebuffer[ne][_e],T,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e);else de(N.__webglFramebuffer[ne],T,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);s(l)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ne=0,_e=Y.length;ne<_e;ne++){const Me=Y[ne],ee=i.get(Me);let le=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(le,ee.__webglTexture),Re(le,Me),de(N.__webglFramebuffer,T,Me,e.COLOR_ATTACHMENT0+ne,le,0),s(Me)&&r(le)}t.unbindTexture()}else{let ne=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ne,H.__webglTexture),Re(ne,l),l.mipmaps&&l.mipmaps.length>0)for(let _e=0;_e<l.mipmaps.length;_e++)de(N.__webglFramebuffer[_e],T,l,e.COLOR_ATTACHMENT0,ne,_e);else de(N.__webglFramebuffer,T,l,e.COLOR_ATTACHMENT0,ne,0);s(l)&&r(ne),t.unbindTexture()}T.depthBuffer&&Fe(T)}function je(T){const l=T.textures;for(let N=0,H=l.length;N<H;N++){const Y=l[N];if(s(Y)){const V=x(T),Ee=i.get(Y).__webglTexture;t.bindTexture(V,Ee),r(V),t.unbindTexture()}}}const ye=[],Te=[];function ue(T){if(T.samples>0){if(fe(T)===!1){const l=T.textures,N=T.width,H=T.height;let Y=e.COLOR_BUFFER_BIT;const V=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(T),ne=l.length>1;if(ne)for(let Me=0;Me<l.length;Me++)t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const _e=T.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<l.length;Me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const ee=i.get(l[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,N,H,0,0,N,H,Y,e.NEAREST),M===!0&&(ye.length=0,Te.length=0,ye.push(e.COLOR_ATTACHMENT0+Me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ye.push(V),Te.push(V),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Te)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<l.length;Me++){t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const ee=i.get(l[Me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,ee,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&M){const l=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function Xe(T){return Math.min(o.maxSamples,T.samples)}function fe(T){const l=i.get(T);return T.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function Pe(T){const l=c.render.frame;w.get(T)!==l&&(w.set(T,l),T.update())}function Ze(T,l){const N=T.colorSpace,H=T.format,Y=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Yi&&N!==Hn&&(ut.getTransfer(N)===nt?(H!==sn||Y!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),l}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(p.width=T.naturalWidth||T.width,p.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(p.width=T.displayWidth,p.height=T.displayHeight):(p.width=T.width,p.height=T.height),p}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=ae,this.setTextureCube=U,this.rebindTextures=at,this.setupRenderTarget=y,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=fe}function Ep(e,n){function t(i,o=Hn){let a;const c=ut.getTransfer(o);if(i===yn)return e.UNSIGNED_BYTE;if(i===mo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===_o)return e.UNSIGNED_SHORT_5_5_5_1;if(i===zs)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ws)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xs)return e.BYTE;if(i===Ys)return e.SHORT;if(i===Fi)return e.UNSIGNED_SHORT;if(i===vo)return e.INT;if(i===ui)return e.UNSIGNED_INT;if(i===Rn)return e.FLOAT;if(i===Xi)return e.HALF_FLOAT;if(i===qs)return e.ALPHA;if(i===Ks)return e.RGB;if(i===sn)return e.RGBA;if(i===wa)return e.DEPTH_COMPONENT;if(i===Ii)return e.DEPTH_STENCIL;if(i===$s)return e.RED;if(i===Mo)return e.RED_INTEGER;if(i===Zs)return e.RG;if(i===So)return e.RG_INTEGER;if(i===Eo)return e.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===aa)if(c===nt)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Za||i===ja||i===Qa||i===Ja)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Za)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ja)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===er||i===tr||i===nr)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===er||i===tr)return c===nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===nr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ir||i===ar||i===rr||i===or||i===sr||i===cr||i===lr||i===fr||i===dr||i===ur||i===pr||i===hr||i===mr||i===_r)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ir)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ar)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===or)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ur)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mr)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_r)return c===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gr||i===vr||i===Mr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===gr)return c===nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sr||i===Er||i===xr||i===Tr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Sr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Er)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===di?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const xp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tp=`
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

}`;class Ap{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new go(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new wt({vertexShader:xp,fragmentShader:Tp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rp extends cs{constructor(n,t){super();const i=this;let o=null,a=1,c=null,f="local-floor",M=1,p=null,w=null,h=null,S=null,A=null,L=null;const b=typeof XRWebGLBinding<"u",s=new Ap,r={},x=t.getContextAttributes();let E=null,u=null;const m=[],_=[],R=new Rt;let P=null;const v=new ri;v.viewport=new Pt;const d=new ri;d.viewport=new Pt;const C=[v,d],O=new ls;let k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=m[z];return K===void 0&&(K=new Ji,m[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=m[z];return K===void 0&&(K=new Ji,m[z]=K),K.getGripSpace()},this.getHand=function(z){let K=m[z];return K===void 0&&(K=new Ji,m[z]=K),K.getHandSpace()};function $(z){const K=_.indexOf(z.inputSource);if(K===-1)return;const de=m[K];de!==void 0&&(de.update(z.inputSource,z.frame,p||c),de.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",ae);for(let z=0;z<m.length;z++){const K=_[z];K!==null&&(_[z]=null,m[z].disconnect(K))}k=null,X=null,s.reset();for(const z in r)delete r[z];n.setRenderTarget(E),A=null,S=null,h=null,o=null,u=null,Ie.stop(),i.isPresenting=!1,n.setPixelRatio(P),n.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){f=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(z){p=z},this.getBaseLayer=function(){return S!==null?S:A},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(o,t)),h},this.getFrame=function(){return L},this.getSession=function(){return o},this.setSession=async function(z){if(o=z,o!==null){if(E=n.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",W),o.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=n.getPixelRatio(),n.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,be=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?Ii:wa,be=x.stencil?di:ui);const Fe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};h=this.getBinding(),S=h.createProjectionLayer(Fe),o.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),u=new Xn(S.textureWidth,S.textureHeight,{format:sn,type:yn,depthTexture:new uo(S.textureWidth,S.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};A=new XRWebGLLayer(o,t,de),o.updateRenderState({baseLayer:A}),n.setPixelRatio(1),n.setSize(A.framebufferWidth,A.framebufferHeight,!1),u=new Xn(A.framebufferWidth,A.framebufferHeight,{format:sn,type:yn,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(M),p=null,c=await o.requestReferenceSpace(f),Ie.setContext(o),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return s.getDepthTexture()};function ae(z){for(let K=0;K<z.removed.length;K++){const de=z.removed[K],be=_.indexOf(de);be>=0&&(_[be]=null,m[be].disconnect(de))}for(let K=0;K<z.added.length;K++){const de=z.added[K];let be=_.indexOf(de);if(be===-1){for(let Fe=0;Fe<m.length;Fe++)if(Fe>=_.length){_.push(de),be=Fe;break}else if(_[Fe]===null){_[Fe]=de,be=Fe;break}if(be===-1)break}const ve=m[be];ve&&ve.connect(de)}}const U=new ze,Z=new ze;function oe(z,K,de){U.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(de.matrixWorld);const be=U.distanceTo(Z),ve=K.projectionMatrix.elements,Fe=de.projectionMatrix.elements,at=ve[14]/(ve[10]-1),y=ve[14]/(ve[10]+1),je=(ve[9]+1)/ve[5],ye=(ve[9]-1)/ve[5],Te=(ve[8]-1)/ve[0],ue=(Fe[8]+1)/Fe[0],Xe=at*Te,fe=at*ue,Pe=be/(-Te+ue),Ze=Pe*-Te;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ze),z.translateZ(Pe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ve[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Ce=at+Pe,T=y+Pe,l=Xe-Ze,N=fe+(be-Ze),H=je*y/T*Ce,Y=ye*y/T*Ce;z.projectionMatrix.makePerspective(l,N,H,Y,Ce,T),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function he(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(o===null)return;let K=z.near,de=z.far;s.texture!==null&&(s.depthNear>0&&(K=s.depthNear),s.depthFar>0&&(de=s.depthFar)),O.near=d.near=v.near=K,O.far=d.far=v.far=de,(k!==O.near||X!==O.far)&&(o.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,X=O.far),O.layers.mask=z.layers.mask|6,v.layers.mask=O.layers.mask&3,d.layers.mask=O.layers.mask&5;const be=z.parent,ve=O.cameras;he(O,be);for(let Fe=0;Fe<ve.length;Fe++)he(ve[Fe],be);ve.length===2?oe(O,v,d):O.projectionMatrix.copy(v.projectionMatrix),Re(z,O,be)};function Re(z,K,de){de===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(de.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=fs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(S===null&&A===null))return M},this.setFoveation=function(z){M=z,S!==null&&(S.fixedFoveation=z),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=z)},this.hasDepthSensing=function(){return s.texture!==null},this.getDepthSensingMesh=function(){return s.getMesh(O)},this.getCameraTexture=function(z){return r[z]};let Be=null;function Ne(z,K){if(w=K.getViewerPose(p||c),L=K,w!==null){const de=w.views;A!==null&&(n.setRenderTargetFramebuffer(u,A.framebuffer),n.setRenderTarget(u));let be=!1;de.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let y=0;y<de.length;y++){const je=de[y];let ye=null;if(A!==null)ye=A.getViewport(je);else{const ue=h.getViewSubImage(S,je);ye=ue.viewport,y===0&&(n.setRenderTargetTextures(u,ue.colorTexture,ue.depthStencilTexture),n.setRenderTarget(u))}let Te=C[y];Te===void 0&&(Te=new ri,Te.layers.enable(y),Te.viewport=new Pt,C[y]=Te),Te.matrix.fromArray(je.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(je.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ye.x,ye.y,ye.width,ye.height),y===0&&(O.matrix.copy(Te.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push(Te)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){h=i.getBinding();const y=h.getDepthInformation(de[0]);y&&y.isValid&&y.texture&&s.init(y,o.renderState)}if(ve&&ve.includes("camera-access")&&b){n.state.unbindTexture(),h=i.getBinding();for(let y=0;y<de.length;y++){const je=de[y].camera;if(je){let ye=r[je];ye||(ye=new go,r[je]=ye);const Te=h.getCameraImage(je);ye.sourceTexture=Te}}}}for(let de=0;de<m.length;de++){const be=_[de],ve=m[de];be!==null&&ve!==void 0&&ve.update(be,K,p||c)}Be&&Be(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),L=null}const Ie=new Uo;Ie.setAnimationLoop(Ne),this.setAnimationLoop=function(z){Be=z},this.dispose=function(){}}}const Mn=new Ki,bp=new li;function wp(e,n){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function i(s,r){r.color.getRGB(s.fogColor.value,To(e)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)}function o(s,r,x,E,u){r.isMeshBasicMaterial||r.isMeshLambertMaterial?a(s,r):r.isMeshToonMaterial?(a(s,r),h(s,r)):r.isMeshPhongMaterial?(a(s,r),w(s,r)):r.isMeshStandardMaterial?(a(s,r),S(s,r),r.isMeshPhysicalMaterial&&A(s,r,u)):r.isMeshMatcapMaterial?(a(s,r),L(s,r)):r.isMeshDepthMaterial?a(s,r):r.isMeshDistanceMaterial?(a(s,r),b(s,r)):r.isMeshNormalMaterial?a(s,r):r.isLineBasicMaterial?(c(s,r),r.isLineDashedMaterial&&f(s,r)):r.isPointsMaterial?M(s,r,x,E):r.isSpriteMaterial?p(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function a(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===Vt&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===Vt&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);const x=n.get(r),E=x.envMap,u=x.envMapRotation;E&&(s.envMap.value=E,Mn.copy(u),Mn.x*=-1,Mn.y*=-1,Mn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Mn.y*=-1,Mn.z*=-1),s.envMapRotation.value.setFromMatrix4(bp.makeRotationFromEuler(Mn)),s.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}function c(s,r){s.diffuse.value.copy(r.color),s.opacity.value=r.opacity,r.map&&(s.map.value=r.map,t(r.map,s.mapTransform))}function f(s,r){s.dashSize.value=r.dashSize,s.totalSize.value=r.dashSize+r.gapSize,s.scale.value=r.scale}function M(s,r,x,E){s.diffuse.value.copy(r.color),s.opacity.value=r.opacity,s.size.value=r.size*x,s.scale.value=E*.5,r.map&&(s.map.value=r.map,t(r.map,s.uvTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest)}function p(s,r){s.diffuse.value.copy(r.color),s.opacity.value=r.opacity,s.rotation.value=r.rotation,r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest)}function w(s,r){s.specular.value.copy(r.specular),s.shininess.value=Math.max(r.shininess,1e-4)}function h(s,r){r.gradientMap&&(s.gradientMap.value=r.gradientMap)}function S(s,r){s.metalness.value=r.metalness,r.metalnessMap&&(s.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,s.metalnessMapTransform)),s.roughness.value=r.roughness,r.roughnessMap&&(s.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,s.roughnessMapTransform)),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)}function A(s,r,x){s.ior.value=r.ior,r.sheen>0&&(s.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),s.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(s.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,s.sheenColorMapTransform)),r.sheenRoughnessMap&&(s.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,s.sheenRoughnessMapTransform))),r.clearcoat>0&&(s.clearcoat.value=r.clearcoat,s.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(s.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,s.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(s.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,s.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(s.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,s.clearcoatNormalMapTransform),s.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===Vt&&s.clearcoatNormalScale.value.negate())),r.dispersion>0&&(s.dispersion.value=r.dispersion),r.iridescence>0&&(s.iridescence.value=r.iridescence,s.iridescenceIOR.value=r.iridescenceIOR,s.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],s.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(s.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,s.iridescenceMapTransform)),r.iridescenceThicknessMap&&(s.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,s.iridescenceThicknessMapTransform))),r.transmission>0&&(s.transmission.value=r.transmission,s.transmissionSamplerMap.value=x.texture,s.transmissionSamplerSize.value.set(x.width,x.height),r.transmissionMap&&(s.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,s.transmissionMapTransform)),s.thickness.value=r.thickness,r.thicknessMap&&(s.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,s.thicknessMapTransform)),s.attenuationDistance.value=r.attenuationDistance,s.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(s.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(s.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,s.anisotropyMapTransform))),s.specularIntensity.value=r.specularIntensity,s.specularColor.value.copy(r.specularColor),r.specularColorMap&&(s.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,s.specularColorMapTransform)),r.specularIntensityMap&&(s.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,s.specularIntensityMapTransform))}function L(s,r){r.matcap&&(s.matcap.value=r.matcap)}function b(s,r){const x=n.get(r).light;s.referencePosition.value.setFromMatrixPosition(x.matrixWorld),s.nearDistance.value=x.shadow.camera.near,s.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Cp(e,n,t,i){let o={},a={},c=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function M(x,E){const u=E.program;i.uniformBlockBinding(x,u)}function p(x,E){let u=o[x.id];u===void 0&&(L(x),u=w(x),o[x.id]=u,x.addEventListener("dispose",s));const m=E.program;i.updateUBOMapping(x,m);const _=n.render.frame;a[x.id]!==_&&(S(x),a[x.id]=_)}function w(x){const E=h();x.__bindingPointIndex=E;const u=e.createBuffer(),m=x.__size,_=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,u),e.bufferData(e.UNIFORM_BUFFER,m,_),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,u),u}function h(){for(let x=0;x<f;x++)if(c.indexOf(x)===-1)return c.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(x){const E=o[x.id],u=x.uniforms,m=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let _=0,R=u.length;_<R;_++){const P=Array.isArray(u[_])?u[_]:[u[_]];for(let v=0,d=P.length;v<d;v++){const C=P[v];if(A(C,_,v,m)===!0){const O=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let $=0;$<k.length;$++){const W=k[$],ae=b(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,O+X,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,X),X+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(x,E,u,m){const _=x.value,R=E+"_"+u;if(m[R]===void 0)return typeof _=="number"||typeof _=="boolean"?m[R]=_:m[R]=_.clone(),!0;{const P=m[R];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return m[R]=_,!0}else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function L(x){const E=x.uniforms;let u=0;const m=16;for(let R=0,P=E.length;R<P;R++){const v=Array.isArray(E[R])?E[R]:[E[R]];for(let d=0,C=v.length;d<C;d++){const O=v[d],k=Array.isArray(O.value)?O.value:[O.value];for(let X=0,$=k.length;X<$;X++){const W=k[X],ae=b(W),U=u%m,Z=U%ae.boundary,oe=U+Z;u+=Z,oe!==0&&m-oe<ae.storage&&(u+=m-oe),O.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=u,u+=ae.storage}}}const _=u%m;return _>0&&(u+=m-_),x.__size=u,x.__cache={},this}function b(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function s(x){const E=x.target;E.removeEventListener("dispose",s);const u=c.indexOf(E.__bindingPointIndex);c.splice(u,1),e.deleteBuffer(o[E.id]),delete o[E.id],delete a[E.id]}function r(){for(const x in o)e.deleteBuffer(o[x]);c=[],o={},a={}}return{bind:M,update:p,dispose:r}}class yp{constructor(n={}){const{canvas:t=rs(),context:i=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:M=!0,preserveDrawingBuffer:p=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=c;const L=new Uint32Array(4),b=new Int32Array(4);let s=null,r=null;const x=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const u=this;let m=!1;this._outputColorSpace=lo;let _=0,R=0,P=null,v=-1,d=null;const C=new Pt,O=new Pt;let k=null;const X=new ke(0);let $=0,W=t.width,ae=t.height,U=1,Z=null,oe=null;const he=new Pt(0,0,W,ae),Re=new Pt(0,0,W,ae);let Be=!1;const Ne=new fo;let Ie=!1,z=!1;const K=new li,de=new ze,be=new Pt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function at(){return P===null?U:1}let y=i;function je(g,I){return t.getContext(g,I)}try{const g={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:M,preserveDrawingBuffer:p,powerPreference:w,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${os}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",Q,!1),y===null){const I="webgl2";if(y=je(I,g),y===null)throw je(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let ye,Te,ue,Xe,fe,Pe,Ze,Ce,T,l,N,H,Y,V,Ee,ne,_e,Me,ee,le,De,xe,se,Ge;function D(){ye=new Gd(y),ye.init(),xe=new Ep(y,ye),Te=new Dd(y,ye,n,xe),ue=new Mp(y,ye),Te.reversedDepthBuffer&&S&&ue.buffers.depth.setReversed(!0),Xe=new kd(y),fe=new op,Pe=new Sp(y,ye,ue,fe,Te,xe,Xe),Ze=new Id(u),Ce=new Bd(u),T=new qc(y),se=new Pd(y,T),l=new Hd(y,T,Xe,se),N=new Wd(y,l,T,Xe),ee=new zd(y,Te,Pe),ne=new Ud(fe),H=new rp(u,Ze,Ce,ye,Te,se,ne),Y=new wp(u,fe),V=new cp,Ee=new hp(ye),Me=new yd(u,Ze,Ce,ue,N,A,M),_e=new gp(u,N,Te),Ge=new Cp(y,Xe,Te,ue),le=new Ld(y,ye,Xe),De=new Vd(y,ye,Xe),Xe.programs=H.programs,u.capabilities=Te,u.extensions=ye,u.properties=fe,u.renderLists=V,u.shadowMap=_e,u.state=ue,u.info=Xe}D();const te=new Rp(u,y);this.xr=te,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const g=ye.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=ye.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(g){g!==void 0&&(U=g,this.setSize(W,ae,!1))},this.getSize=function(g){return g.set(W,ae)},this.setSize=function(g,I,B=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=g,ae=I,t.width=Math.floor(g*U),t.height=Math.floor(I*U),B===!0&&(t.style.width=g+"px",t.style.height=I+"px"),this.setViewport(0,0,g,I)},this.getDrawingBufferSize=function(g){return g.set(W*U,ae*U).floor()},this.setDrawingBufferSize=function(g,I,B){W=g,ae=I,U=B,t.width=Math.floor(g*B),t.height=Math.floor(I*B),this.setViewport(0,0,g,I)},this.getCurrentViewport=function(g){return g.copy(C)},this.getViewport=function(g){return g.copy(he)},this.setViewport=function(g,I,B,G){g.isVector4?he.set(g.x,g.y,g.z,g.w):he.set(g,I,B,G),ue.viewport(C.copy(he).multiplyScalar(U).round())},this.getScissor=function(g){return g.copy(Re)},this.setScissor=function(g,I,B,G){g.isVector4?Re.set(g.x,g.y,g.z,g.w):Re.set(g,I,B,G),ue.scissor(O.copy(Re).multiplyScalar(U).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(g){ue.setScissorTest(Be=g)},this.setOpaqueSort=function(g){Z=g},this.setTransparentSort=function(g){oe=g},this.getClearColor=function(g){return g.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(g=!0,I=!0,B=!0){let G=0;if(g){let F=!1;if(P!==null){const J=P.texture.format;F=J===Eo||J===So||J===Mo}if(F){const J=P.texture.type,ce=J===yn||J===ui||J===Fi||J===di||J===mo||J===_o,ge=Me.getClearColor(),pe=Me.getClearAlpha(),Le=ge.r,Ue=ge.g,Ae=ge.b;ce?(L[0]=Le,L[1]=Ue,L[2]=Ae,L[3]=pe,y.clearBufferuiv(y.COLOR,0,L)):(b[0]=Le,b[1]=Ue,b[2]=Ae,b[3]=pe,y.clearBufferiv(y.COLOR,0,b))}else G|=y.COLOR_BUFFER_BIT}I&&(G|=y.DEPTH_BUFFER_BIT),B&&(G|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Me.dispose(),V.dispose(),Ee.dispose(),fe.dispose(),Ze.dispose(),Ce.dispose(),N.dispose(),se.dispose(),Ge.dispose(),H.dispose(),te.dispose(),te.removeEventListener("sessionstart",qt),te.removeEventListener("sessionend",za),_n.stop()};function ie(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;const g=Xe.autoReset,I=_e.enabled,B=_e.autoUpdate,G=_e.needsUpdate,F=_e.type;D(),Xe.autoReset=g,_e.enabled=I,_e.autoUpdate=B,_e.needsUpdate=G,_e.type=F}function Q(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function q(g){const I=g.target;I.removeEventListener("dispose",q),Se(I)}function Se(g){Oe(g),fe.remove(g)}function Oe(g){const I=fe.get(g).programs;I!==void 0&&(I.forEach(function(B){H.releaseProgram(B)}),g.isShaderMaterial&&H.releaseShaderCache(g))}this.renderBufferDirect=function(g,I,B,G,F,J){I===null&&(I=ve);const ce=F.isMesh&&F.matrixWorld.determinant()<0,ge=Jo(g,I,B,G,F);ue.setMaterial(G,ce);let pe=B.index,Le=1;if(G.wireframe===!0){if(pe=l.getWireframeAttribute(B),pe===void 0)return;Le=2}const Ue=B.drawRange,Ae=B.attributes.position;let We=Ue.start*Le,Qe=(Ue.start+Ue.count)*Le;J!==null&&(We=Math.max(We,J.start*Le),Qe=Math.min(Qe,(J.start+J.count)*Le)),pe!==null?(We=Math.max(We,0),Qe=Math.min(Qe,pe.count)):Ae!=null&&(We=Math.max(We,0),Qe=Math.min(Qe,Ae.count));const ct=Qe-We;if(ct<0||ct===1/0)return;se.setup(F,G,ge,B,pe);let tt,Je=le;if(pe!==null&&(tt=T.get(pe),Je=De,Je.setIndex(tt)),F.isMesh)G.wireframe===!0?(ue.setLineWidth(G.wireframeLinewidth*at()),Je.setMode(y.LINES)):Je.setMode(y.TRIANGLES);else if(F.isLine){let we=G.linewidth;we===void 0&&(we=1),ue.setLineWidth(we*at()),F.isLineSegments?Je.setMode(y.LINES):F.isLineLoop?Je.setMode(y.LINE_LOOP):Je.setMode(y.LINE_STRIP)}else F.isPoints?Je.setMode(y.POINTS):F.isSprite&&Je.setMode(y.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)pa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))Je.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,rt=F._multiDrawCounts,qe=F._multiDrawCount,Dt=pe?T.get(pe).bytesPerElement:1,In=fe.get(G).currentProgram.getUniforms();for(let Ut=0;Ut<qe;Ut++)In.setValue(y,"_gl_DrawID",Ut),Je.render(we[Ut]/Dt,rt[Ut])}else if(F.isInstancedMesh)Je.renderInstances(We,ct,F.count);else if(B.isInstancedBufferGeometry){const we=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,rt=Math.min(B.instanceCount,we);Je.renderInstances(We,ct,rt)}else Je.render(We,ct)};function et(g,I,B){g.transparent===!0&&g.side===st&&g.forceSinglePass===!1?(g.side=Vt,g.needsUpdate=!0,Si(g,I,B),g.side=fi,g.needsUpdate=!0,Si(g,I,B),g.side=st):Si(g,I,B)}this.compile=function(g,I,B=null){B===null&&(B=g),r=Ee.get(B),r.init(I),E.push(r),B.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(r.pushLight(F),F.castShadow&&r.pushShadow(F))}),g!==B&&g.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(r.pushLight(F),F.castShadow&&r.pushShadow(F))}),r.setupLights();const G=new Set;return g.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const J=F.material;if(J)if(Array.isArray(J))for(let ce=0;ce<J.length;ce++){const ge=J[ce];et(ge,B,F),G.add(ge)}else et(J,B,F),G.add(J)}),r=E.pop(),G},this.compileAsync=function(g,I,B=null){const G=this.compile(g,I,B);return new Promise(F=>{function J(){if(G.forEach(function(ce){fe.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){F(g);return}setTimeout(J,10)}ye.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let $e=null;function en(g){$e&&$e(g)}function qt(){_n.stop()}function za(){_n.start()}const _n=new Uo;_n.setAnimationLoop(en),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(g){$e=g,te.setAnimationLoop(g),g===null?_n.stop():_n.start()},te.addEventListener("sessionstart",qt),te.addEventListener("sessionend",za),this.render=function(g,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(I),I=te.getCamera()),g.isScene===!0&&g.onBeforeRender(u,g,I,P),r=Ee.get(g,E.length),r.init(I),E.push(r),K.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ne.setFromProjectionMatrix(K,$a,I.reversedDepth),z=this.localClippingEnabled,Ie=ne.init(this.clippingPlanes,z),s=V.get(g,x.length),s.init(),x.push(s),te.enabled===!0&&te.isPresenting===!0){const J=u.xr.getDepthSensingMesh();J!==null&&ji(J,I,-1/0,u.sortObjects)}ji(g,I,0,u.sortObjects),s.finish(),u.sortObjects===!0&&s.sort(Z,oe),Fe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Fe&&Me.addToRenderList(s,g),this.info.render.frame++,Ie===!0&&ne.beginShadows();const B=r.state.shadowsArray;_e.render(B,g,I),Ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=s.opaque,F=s.transmissive;if(r.setupLights(),I.isArrayCamera){const J=I.cameras;if(F.length>0)for(let ce=0,ge=J.length;ce<ge;ce++){const pe=J[ce];Xa(G,F,g,pe)}Fe&&Me.render(g);for(let ce=0,ge=J.length;ce<ge;ce++){const pe=J[ce];Wa(s,g,pe,pe.viewport)}}else F.length>0&&Xa(G,F,g,I),Fe&&Me.render(g),Wa(s,g,I);P!==null&&R===0&&(Pe.updateMultisampleRenderTarget(P),Pe.updateRenderTargetMipmap(P)),g.isScene===!0&&g.onAfterRender(u,g,I),se.resetDefaultState(),v=-1,d=null,E.pop(),E.length>0?(r=E[E.length-1],Ie===!0&&ne.setGlobalState(u.clippingPlanes,r.state.camera)):r=null,x.pop(),x.length>0?s=x[x.length-1]:s=null};function ji(g,I,B,G){if(g.visible===!1)return;if(g.layers.test(I.layers)){if(g.isGroup)B=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(I);else if(g.isLight)r.pushLight(g),g.castShadow&&r.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||Ne.intersectsSprite(g)){G&&be.setFromMatrixPosition(g.matrixWorld).applyMatrix4(K);const ce=N.update(g),ge=g.material;ge.visible&&s.push(g,ce,ge,B,be.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||Ne.intersectsObject(g))){const ce=N.update(g),ge=g.material;if(G&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),be.copy(g.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),be.copy(ce.boundingSphere.center)),be.applyMatrix4(g.matrixWorld).applyMatrix4(K)),Array.isArray(ge)){const pe=ce.groups;for(let Le=0,Ue=pe.length;Le<Ue;Le++){const Ae=pe[Le],We=ge[Ae.materialIndex];We&&We.visible&&s.push(g,ce,We,B,be.z,Ae)}}else ge.visible&&s.push(g,ce,ge,B,be.z,null)}}const J=g.children;for(let ce=0,ge=J.length;ce<ge;ce++)ji(J[ce],I,B,G)}function Wa(g,I,B,G){const F=g.opaque,J=g.transmissive,ce=g.transparent;r.setupLightsView(B),Ie===!0&&ne.setGlobalState(u.clippingPlanes,B),G&&ue.viewport(C.copy(G)),F.length>0&&Mi(F,I,B),J.length>0&&Mi(J,I,B),ce.length>0&&Mi(ce,I,B),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Xa(g,I,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[G.id]===void 0&&(r.state.transmissionRenderTarget[G.id]=new Xn(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Xi:yn,minFilter:ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const J=r.state.transmissionRenderTarget[G.id],ce=G.viewport||C;J.setSize(ce.z*u.transmissionResolutionScale,ce.w*u.transmissionResolutionScale);const ge=u.getRenderTarget(),pe=u.getActiveCubeFace(),Le=u.getActiveMipmapLevel();u.setRenderTarget(J),u.getClearColor(X),$=u.getClearAlpha(),$<1&&u.setClearColor(16777215,.5),u.clear(),Fe&&Me.render(B);const Ue=u.toneMapping;u.toneMapping=pn;const Ae=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),r.setupLightsView(G),Ie===!0&&ne.setGlobalState(u.clippingPlanes,G),Mi(g,B,G),Pe.updateMultisampleRenderTarget(J),Pe.updateRenderTargetMipmap(J),ye.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Qe=0,ct=I.length;Qe<ct;Qe++){const tt=I[Qe],Je=tt.object,we=tt.geometry,rt=tt.material,qe=tt.group;if(rt.side===st&&Je.layers.test(G.layers)){const Dt=rt.side;rt.side=Vt,rt.needsUpdate=!0,Ya(Je,B,G,we,rt,qe),rt.side=Dt,rt.needsUpdate=!0,We=!0}}We===!0&&(Pe.updateMultisampleRenderTarget(J),Pe.updateRenderTargetMipmap(J))}u.setRenderTarget(ge,pe,Le),u.setClearColor(X,$),Ae!==void 0&&(G.viewport=Ae),u.toneMapping=Ue}function Mi(g,I,B){const G=I.isScene===!0?I.overrideMaterial:null;for(let F=0,J=g.length;F<J;F++){const ce=g[F],ge=ce.object,pe=ce.geometry,Le=ce.group;let Ue=ce.material;Ue.allowOverride===!0&&G!==null&&(Ue=G),ge.layers.test(B.layers)&&Ya(ge,I,B,pe,Ue,Le)}}function Ya(g,I,B,G,F,J){g.onBeforeRender(u,I,B,G,F,J),g.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),F.onBeforeRender(u,I,B,G,g,J),F.transparent===!0&&F.side===st&&F.forceSinglePass===!1?(F.side=Vt,F.needsUpdate=!0,u.renderBufferDirect(B,I,G,F,g,J),F.side=fi,F.needsUpdate=!0,u.renderBufferDirect(B,I,G,F,g,J),F.side=st):u.renderBufferDirect(B,I,G,F,g,J),g.onAfterRender(u,I,B,G,F,J)}function Si(g,I,B){I.isScene!==!0&&(I=ve);const G=fe.get(g),F=r.state.lights,J=r.state.shadowsArray,ce=F.state.version,ge=H.getParameters(g,F.state,J,I,B),pe=H.getProgramCacheKey(ge);let Le=G.programs;G.environment=g.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(g.isMeshStandardMaterial?Ce:Ze).get(g.envMap||G.environment),G.envMapRotation=G.environment!==null&&g.envMap===null?I.environmentRotation:g.envMapRotation,Le===void 0&&(g.addEventListener("dispose",q),Le=new Map,G.programs=Le);let Ue=Le.get(pe);if(Ue!==void 0){if(G.currentProgram===Ue&&G.lightsStateVersion===ce)return Ka(g,ge),Ue}else ge.uniforms=H.getUniforms(g),g.onBeforeCompile(ge,u),Ue=H.acquireProgram(ge,pe),Le.set(pe,Ue),G.uniforms=ge.uniforms;const Ae=G.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),Ka(g,ge),G.needsLights=ts(g),G.lightsStateVersion=ce,G.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ue,G.uniformsList=null,Ue}function qa(g){if(g.uniformsList===null){const I=g.currentProgram.getUniforms();g.uniformsList=Pi.seqWithValue(I.seq,g.uniforms)}return g.uniformsList}function Ka(g,I){const B=fe.get(g);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function Jo(g,I,B,G,F){I.isScene!==!0&&(I=ve),Pe.resetTextureUnits();const J=I.fog,ce=G.isMeshStandardMaterial?I.environment:null,ge=P===null?u.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Yi,pe=(G.isMeshStandardMaterial?Ce:Ze).get(G.envMap||ce),Le=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ue=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!B.morphAttributes.position,We=!!B.morphAttributes.normal,Qe=!!B.morphAttributes.color;let ct=pn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ct=u.toneMapping);const tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Je=tt!==void 0?tt.length:0,we=fe.get(G),rt=r.state.lights;if(Ie===!0&&(z===!0||g!==d)){const St=g===d&&G.id===v;ne.setState(G,g,St)}let qe=!1;G.version===we.__version?(we.needsLights&&we.lightsStateVersion!==rt.state.version||we.outputColorSpace!==ge||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==pe||G.fog===!0&&we.fog!==J||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ne.numPlanes||we.numIntersection!==ne.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==Ue||we.morphTargets!==Ae||we.morphNormals!==We||we.morphColors!==Qe||we.toneMapping!==ct||we.morphTargetsCount!==Je)&&(qe=!0):(qe=!0,we.__version=G.version);let Dt=we.currentProgram;qe===!0&&(Dt=Si(G,I,F));let In=!1,Ut=!1,Zn=!1;const ot=Dt.getUniforms(),Ft=we.uniforms;if(ue.useProgram(Dt.program)&&(In=!0,Ut=!0,Zn=!0),G.id!==v&&(v=G.id,Ut=!0),In||d!==g){ue.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),ot.setValue(y,"projectionMatrix",g.projectionMatrix),ot.setValue(y,"viewMatrix",g.matrixWorldInverse);const Ct=ot.map.cameraPosition;Ct!==void 0&&Ct.setValue(y,de.setFromMatrixPosition(g.matrixWorld)),Te.logarithmicDepthBuffer&&ot.setValue(y,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(y,"isOrthographic",g.isOrthographicCamera===!0),d!==g&&(d=g,Ut=!0,Zn=!0)}if(F.isSkinnedMesh){ot.setOptional(y,F,"bindMatrix"),ot.setOptional(y,F,"bindMatrixInverse");const St=F.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(y,"boneTexture",St.boneTexture,Pe))}F.isBatchedMesh&&(ot.setOptional(y,F,"batchingTexture"),ot.setValue(y,"batchingTexture",F._matricesTexture,Pe),ot.setOptional(y,F,"batchingIdTexture"),ot.setValue(y,"batchingIdTexture",F._indirectTexture,Pe),ot.setOptional(y,F,"batchingColorTexture"),F._colorsTexture!==null&&ot.setValue(y,"batchingColorTexture",F._colorsTexture,Pe));const Ot=B.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&ee.update(F,B,Dt),(Ut||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ot.setValue(y,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ft.envMap.value=pe,Ft.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null&&(Ft.envMapIntensity.value=I.environmentIntensity),Ut&&(ot.setValue(y,"toneMappingExposure",u.toneMappingExposure),we.needsLights&&es(Ft,Zn),J&&G.fog===!0&&Y.refreshFogUniforms(Ft,J),Y.refreshMaterialUniforms(Ft,G,U,ae,r.state.transmissionRenderTarget[g.id]),Pi.upload(y,qa(we),Ft,Pe)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Pi.upload(y,qa(we),Ft,Pe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(y,"center",F.center),ot.setValue(y,"modelViewMatrix",F.modelViewMatrix),ot.setValue(y,"normalMatrix",F.normalMatrix),ot.setValue(y,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const St=G.uniformsGroups;for(let Ct=0,Qi=St.length;Ct<Qi;Ct++){const gn=St[Ct];Ge.update(gn,Dt),Ge.bind(gn,Dt)}}return Dt}function es(g,I){g.ambientLightColor.needsUpdate=I,g.lightProbe.needsUpdate=I,g.directionalLights.needsUpdate=I,g.directionalLightShadows.needsUpdate=I,g.pointLights.needsUpdate=I,g.pointLightShadows.needsUpdate=I,g.spotLights.needsUpdate=I,g.spotLightShadows.needsUpdate=I,g.rectAreaLights.needsUpdate=I,g.hemisphereLights.needsUpdate=I}function ts(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(g,I,B){const G=fe.get(g);G.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),fe.get(g.texture).__webglTexture=I,fe.get(g.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:B,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,I){const B=fe.get(g);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0};const ns=y.createFramebuffer();this.setRenderTarget=function(g,I=0,B=0){P=g,_=I,R=B;let G=!0,F=null,J=!1,ce=!1;if(g){const pe=fe.get(g);if(pe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(y.FRAMEBUFFER,null),G=!1;else if(pe.__webglFramebuffer===void 0)Pe.setupRenderTarget(g);else if(pe.__hasExternalTextures)Pe.rebindTextures(g,fe.get(g.texture).__webglTexture,fe.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const Ae=g.depthTexture;if(pe.__boundDepthTexture!==Ae){if(Ae!==null&&fe.has(Ae)&&(g.width!==Ae.image.width||g.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(g)}}const Le=g.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ce=!0);const Ue=fe.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Ue[I])?F=Ue[I][B]:F=Ue[I],J=!0):g.samples>0&&Pe.useMultisampledRTT(g)===!1?F=fe.get(g).__webglMultisampledFramebuffer:Array.isArray(Ue)?F=Ue[B]:F=Ue,C.copy(g.viewport),O.copy(g.scissor),k=g.scissorTest}else C.copy(he).multiplyScalar(U).floor(),O.copy(Re).multiplyScalar(U).floor(),k=Be;if(B!==0&&(F=ns),ue.bindFramebuffer(y.FRAMEBUFFER,F)&&G&&ue.drawBuffers(g,F),ue.viewport(C),ue.scissor(O),ue.setScissorTest(k),J){const pe=fe.get(g.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+I,pe.__webglTexture,B)}else if(ce){const pe=I;for(let Le=0;Le<g.textures.length;Le++){const Ue=fe.get(g.textures[Le]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,B,pe)}}else if(g!==null&&B!==0){const pe=fe.get(g.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,pe.__webglTexture,B)}v=-1},this.readRenderTargetPixels=function(g,I,B,G,F,J,ce,ge=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=fe.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ce!==void 0&&(pe=pe[ce]),pe){ue.bindFramebuffer(y.FRAMEBUFFER,pe);try{const Le=g.textures[ge],Ue=Le.format,Ae=Le.type;if(!Te.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=g.width-G&&B>=0&&B<=g.height-F&&(g.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+ge),y.readPixels(I,B,G,F,xe.convert(Ue),xe.convert(Ae),J))}finally{const Le=P!==null?fe.get(P).__webglFramebuffer:null;ue.bindFramebuffer(y.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(g,I,B,G,F,J,ce,ge=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=fe.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ce!==void 0&&(pe=pe[ce]),pe)if(I>=0&&I<=g.width-G&&B>=0&&B<=g.height-F){ue.bindFramebuffer(y.FRAMEBUFFER,pe);const Le=g.textures[ge],Ue=Le.format,Ae=Le.type;if(!Te.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,We),y.bufferData(y.PIXEL_PACK_BUFFER,J.byteLength,y.STREAM_READ),g.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+ge),y.readPixels(I,B,G,F,xe.convert(Ue),xe.convert(Ae),0);const Qe=P!==null?fe.get(P).__webglFramebuffer:null;ue.bindFramebuffer(y.FRAMEBUFFER,Qe);const ct=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await ss(y,ct,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,We),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,J),y.deleteBuffer(We),y.deleteSync(ct),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,I=null,B=0){const G=Math.pow(2,-B),F=Math.floor(g.image.width*G),J=Math.floor(g.image.height*G),ce=I!==null?I.x:0,ge=I!==null?I.y:0;Pe.setTexture2D(g,0),y.copyTexSubImage2D(y.TEXTURE_2D,B,0,0,ce,ge,F,J),ue.unbindTexture()};const is=y.createFramebuffer(),as=y.createFramebuffer();this.copyTextureToTexture=function(g,I,B=null,G=null,F=0,J=null){J===null&&(F!==0?(pa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=F,F=0):J=0);let ce,ge,pe,Le,Ue,Ae,We,Qe,ct;const tt=g.isCompressedTexture?g.mipmaps[J]:g.image;if(B!==null)ce=B.max.x-B.min.x,ge=B.max.y-B.min.y,pe=B.isBox3?B.max.z-B.min.z:1,Le=B.min.x,Ue=B.min.y,Ae=B.isBox3?B.min.z:0;else{const Ot=Math.pow(2,-F);ce=Math.floor(tt.width*Ot),ge=Math.floor(tt.height*Ot),g.isDataArrayTexture?pe=tt.depth:g.isData3DTexture?pe=Math.floor(tt.depth*Ot):pe=1,Le=0,Ue=0,Ae=0}G!==null?(We=G.x,Qe=G.y,ct=G.z):(We=0,Qe=0,ct=0);const Je=xe.convert(I.format),we=xe.convert(I.type);let rt;I.isData3DTexture?(Pe.setTexture3D(I,0),rt=y.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pe.setTexture2DArray(I,0),rt=y.TEXTURE_2D_ARRAY):(Pe.setTexture2D(I,0),rt=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,I.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,I.unpackAlignment);const qe=y.getParameter(y.UNPACK_ROW_LENGTH),Dt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),In=y.getParameter(y.UNPACK_SKIP_PIXELS),Ut=y.getParameter(y.UNPACK_SKIP_ROWS),Zn=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,tt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,tt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Le),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ue),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Ae);const ot=g.isDataArrayTexture||g.isData3DTexture,Ft=I.isDataArrayTexture||I.isData3DTexture;if(g.isDepthTexture){const Ot=fe.get(g),St=fe.get(I),Ct=fe.get(Ot.__renderTarget),Qi=fe.get(St.__renderTarget);ue.bindFramebuffer(y.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let gn=0;gn<pe;gn++)ot&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,fe.get(g).__webglTexture,F,Ae+gn),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,fe.get(I).__webglTexture,J,ct+gn)),y.blitFramebuffer(Le,Ue,ce,ge,We,Qe,ce,ge,y.DEPTH_BUFFER_BIT,y.NEAREST);ue.bindFramebuffer(y.READ_FRAMEBUFFER,null),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(F!==0||g.isRenderTargetTexture||fe.has(g)){const Ot=fe.get(g),St=fe.get(I);ue.bindFramebuffer(y.READ_FRAMEBUFFER,is),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,as);for(let Ct=0;Ct<pe;Ct++)ot?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Ot.__webglTexture,F,Ae+Ct):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Ot.__webglTexture,F),Ft?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,St.__webglTexture,J,ct+Ct):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,St.__webglTexture,J),F!==0?y.blitFramebuffer(Le,Ue,ce,ge,We,Qe,ce,ge,y.COLOR_BUFFER_BIT,y.NEAREST):Ft?y.copyTexSubImage3D(rt,J,We,Qe,ct+Ct,Le,Ue,ce,ge):y.copyTexSubImage2D(rt,J,We,Qe,Le,Ue,ce,ge);ue.bindFramebuffer(y.READ_FRAMEBUFFER,null),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Ft?g.isDataTexture||g.isData3DTexture?y.texSubImage3D(rt,J,We,Qe,ct,ce,ge,pe,Je,we,tt.data):I.isCompressedArrayTexture?y.compressedTexSubImage3D(rt,J,We,Qe,ct,ce,ge,pe,Je,tt.data):y.texSubImage3D(rt,J,We,Qe,ct,ce,ge,pe,Je,we,tt):g.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,J,We,Qe,ce,ge,Je,we,tt.data):g.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,J,We,Qe,tt.width,tt.height,Je,tt.data):y.texSubImage2D(y.TEXTURE_2D,J,We,Qe,ce,ge,Je,we,tt);y.pixelStorei(y.UNPACK_ROW_LENGTH,qe),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Dt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,In),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ut),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Zn),J===0&&I.generateMipmaps&&y.generateMipmap(rt),ue.unbindTexture()},this.initRenderTarget=function(g){fe.get(g).__webglFramebuffer===void 0&&Pe.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Pe.setTextureCube(g,0):g.isData3DTexture?Pe.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Pe.setTexture2DArray(g,0):Pe.setTexture2D(g,0),ue.unbindTexture()},this.resetState=function(){_=0,R=0,P=null,ue.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $a}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(n),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Pp={jellyfish:{radius:.85,height:1.64,loss:.35},debris:{radius:1.35,height:1.6,loss:.6},coconut:{radius:.48,height:.73,loss:.15},log:{radius:1.6,height:.66,loss:.35},buoy:{radius:.55,height:1.65,loss:.3},fish:{radius:.8,height:.72,loss:.5},rock:{radius:1.45,height:2.1,loss:.75}},no=[["buoy",0],["fish",6],["rock",12.5],["log",-4.5],["coconut",2],["buoy",9],["rock",0],["log",6],["fish",12],["coconut",-5],["buoy",4],["rock",10],["fish",0],["rock",7.5],["log",13],["rock",-4.5],["log",2.5],["coconut",8]],Lp=[["jellyfish",-2],["rock",10],["jellyfish",4],["rock",-5],["jellyfish",2],["rock",8],["rock",1],["jellyfish",5],["rock",12],["jellyfish",-3],["rock",8],["jellyfish",2],["rock",-5],["jellyfish",11],["jellyfish",3],["rock",1],["jellyfish",8],["rock",13]],Dp=[["debris",1],["rock",8],["buoy",-5],["rock",12],["debris",-4],["buoy",6],["rock",1],["debris",10],["rock",-3],["debris",5],["buoy",12],["rock",-4],["debris",-1],["rock",8],["debris",14],["buoy",2],["rock",-3],["debris",9]],Up=[["log",3],["rock",-3],["rock",10],["rock",2],["log",8],["rock",-3],["rock",0],["log",5],["rock",11],["rock",3],["log",-2],["rock",10],["log",7],["rock",1],["rock",11],["rock",4],["log",9],["rock",-3]];function Bo(){return{gate:0,prize:0,spurHit:!1,next:0,hit:!1,closest:1/0,over:!1,message:"",timer:0,impact:0,origin:{x:0,y:0,d:0}}}function Gi(e,n,t){const[i,o]=At&&e===18?["rock",bn.x]:(zt?Lp:mn?Dp:At?Up:no)[e%no.length],a=42+Math.floor(e/3)*36+e%3*8,c=Math.max(-1,Math.min(1,(n-a)/14)),f=i==="jellyfish"?o+1.3*Math.sin(e+c*2):i==="fish"?o+c*3:o,p=At&&i==="rock"&&e!==18?-2.3*Math.max(0,-c)**2:i==="fish"?1.65*(1-c*c)-.44:0,w=t(f,a)+p,h=$i(a-22),S=zt&&a>=232&&a<=250||At&&[16,17,19,20].includes(e)||!!h&&a>=h.lip-30&&a<=h.d+22;return{kind:i,d:a,x:f,base:w,phase:c,line:o,hidden:S,...Pp[i]}}function Ip(e,n,t,i,o){if(e.timer-=o,zt){const S=Ro[e.gate];if(S&&n.d>=S.d&&(e.gate++,n.air&&Math.hypot(n.x-S.x,n.y+.8-S.y)<S.r&&(e.prize=S.points,e.message="Tide gate · Land a clean trick",e.timer=1)),e.prize&&!n.air){const A=!t.loss&&!t.interrupted&&t.landedPoints>0;A&&(t.total+=e.prize),e.message=A?"Tide gate · +"+e.prize:"Gate missed · Clean trick needed",e.timer=1.6,e.prize=0}}if(e.impact=Math.max(0,e.impact-o),At&&!e.spurHit&&n.d>=251&&n.d<286)for(let S=0;S<9;S++){const A=bo(S);if(!(n.y>A.y+.35||Math.hypot((n.x-A.x)/2,(n.d-A.d)/3)>1)){e.spurHit=!0,e.impact=.5,e.origin={x:n.x,y:n.y,d:n.d},e.message="Rock ridge · −75% speed",e.timer=1,n.speed*=.25,t.interrupted=!0;break}}let a=Gi(e.next,n.d,i);for(;a.hidden;)a=Gi(++e.next,n.d,i);const c=a.d-n.d;if(c>4)return;const f=Math.abs(a.x-n.x),M=a.kind==="log"?Math.hypot(Math.max(0,f-1.25),c)-.74:Math.hypot(f,c)-a.radius-.39,p=a.kind==="log"?i(Math.max(a.x-1.25,Math.min(a.x+1.25,n.x)),a.d):a.base,w=n.y>p+a.height,h=n.y+1.55<p;!w&&!h&&(e.closest=Math.min(e.closest,M)),M<=0&&!e.hit&&(w&&n.air&&(e.over=!0),!w&&!h&&(e.hit=!0,e.impact=.5,e.origin={x:n.x,y:n.y,d:n.d},n.speed*=1-a.loss,e.message=a.kind+" hit · −"+Math.round(a.loss*100)+"% speed",e.timer=.85,t.clearBonus=0,n.air&&(t.interrupted=!0))),c<-a.radius-.45&&(!e.hit&&e.over&&n.air?(t.clearBonus=200,e.message="Cleared · Land a trick for +200",e.timer=1):!e.hit&&e.closest<=1&&(t.total+=150,e.message="Near miss · +150",e.timer=.75),e.next++,e.hit=e.over=!1,e.closest=1/0)}function Np(e){const n=$i(e.d);return!(!n||Math.abs(e.d-n.d)>Oi.depth/2+.5||e.air&&e.launchLip===n.lip&&e.y>Oi.height)}function io(e,n,t){const i=n-e;return e+(i-Math.round(i/(2*Math.PI))*2*Math.PI)*t}function Go(){const e=Array.from({length:5},()=>({yaw:0,pitch:0,grab:0}));function n(i){e.shift(),e.push(i)}function t(i){const o={yaw:0,pitch:0,grab:0};for(let a=0;a<4;a++){const c=e[a],f=e[a+1],M=[1,3,3,1][a]/8;for(const p of["yaw","pitch"]){const w=io(c[p],f[p],i);o[p]+=M*io(e[4][p],w,1)}o.grab+=M*(c.grab+(f.grab-c.grab)*i)}return o}return{push:n,sample:t}}function Fp(e){const n=Math.max(0,Math.min(1,e/1.15));return n*n*(3-2*n)}function ao(e){const n=Math.max(0,Math.min(1,e/(Math.PI/2)));return e*(1-.65*(1-n)**2)}function Ho(){const e=new Ki,n=Array.from({length:8},()=>new cn),t=new cn,i=new cn;let o=0,a=0;function c(f,M){f.copy(n[M]);let p=1;for(let w=1;w<7;w++){const h=4-Math.abs(w-3);p+=h,f.slerp(n[M+w],h/p)}}return{push(f,M){const p=n.shift();n.push(p.setFromEuler(e.set(f.pitch,f.yaw,0,"YXZ"))),a=o,o=Math.max(0,Math.min(1,o+(M?1/5:-1/9)))},sample(f,M,p){p.setFromEuler(e.set(M.pitch,M.yaw,0,"YXZ"));const w=a+(o-a)*f;return w>0&&(c(t,0),c(i,1),p.slerp(t.slerp(i,f),w*w*(3-2*w))),p}}}const Xt={half:{name:"180°",points:100},full:{name:"360°",points:250},flip:{name:"Backflip",points:400},grab:{name:"Board grab",points:150,duration:.28}},Ht={variety:.5,repeat:.5,perfectMargin:.1,combinedRate:.6,spinRate:600,flipRate:600,clean:zt?11:mn?14:20,maxLoss:.6};function Da(){return{total:0,landedPoints:0,interrupted:!1,clearBonus:0,pending:0,multiplier:1,history:[],chain:[],reaching:!1,elapsed:0,degrees:0,flipDegrees:0,grabHeld:!1,notice:"",timer:0,settled:0,loss:0}}function Vo(e){const n={yaw:e.degrees*Math.PI/180,pitch:e.flipDegrees*Math.PI/180,grab:0};if(e.reaching){const t=e.elapsed/Xt.grab.duration;n.grab=Math.sin(Math.PI*.5*Math.min(1,2*t))}return e.grabHeld&&(n.grab=1),n}function Op(e,n,t=Xt[n].points){const i=e.history.filter(o=>o===n).length;e.pending+=Math.round(t*Ht.repeat**i),e.history=[...e.history,n].slice(-4)}function Bp(e,n){Op(e,n),e.chain.push(Xt[n].name),e.settled=0,e.reaching=!1,e.grabHeld=!0}function ko(e){const n=Math.round(e.degrees),t=Xt.half.points,i=Xt.full.points,o=n%360,a=o<=180?t*o/180:t+(i-t)*(o-180)/180,c=n<45?0:Math.round(Math.floor(n/360)*i+a);return{id:n>=270?"full":"half",points:c}}function Aa(e){const{id:n,points:t}=ko(e),i=Math.round(t*Ht.repeat**e.history.filter(f=>f===n).length),o=e.degrees?[Math.round(e.degrees)+"°",...e.chain]:[...e.chain];e.flipDegrees&&o.unshift("Flip "+Math.round(e.flipDegrees)+"°");const a=e.flipDegrees<45?0:Math.round(e.flipDegrees/360*Xt.flip.points*Ht.repeat**e.history.filter(f=>f==="flip").length),c=+(a>0)+new Set(e.chain).size+ +(t>0);return{labels:o,base:e.pending+i+a,multiplier:1+Ht.variety*Math.max(0,c-1)}}function Gp(e,n,t,i,o){if(e.timer-=o,!n&&t&&Object.assign(e,Da(),{total:e.total,history:e.history}),!t&&!n)return;if(e.settled+=o,t){const A=o*(i.spin&&i.flip?Ht.combinedRate:1);i.spin&&(e.degrees+=Ht.spinRate*A),i.flip&&(e.flipDegrees+=Ht.flipRate*A),(i.spin||i.flip||i.grab)&&(e.settled=0)}i.grab?t&&!e.grabHeld&&(e.reaching=!0,e.elapsed+=o,e.elapsed>=Xt.grab.duration&&Bp(e,"grab")):(e.grabHeld=e.reaching=!1,e.elapsed=0);const{labels:a,base:c,multiplier:f}=Aa(e);if(e.multiplier=f,t)return;const M=Math.abs(e.degrees-180*Math.round(e.degrees/180)),p=Math.abs(e.flipDegrees-360*Math.round(e.flipDegrees/360)),w=Math.min(90,Math.max(M,p));e.loss=Ht.maxLoss*Math.max(0,(w-Ht.clean)/(90-Ht.clean)),e.flipDegrees>=45&&(e.history=[...e.history,"flip"].slice(-4));const{id:h,points:S}=ko(e);if(S&&(e.history=[...e.history,h].slice(-4)),e.interrupted)e.notice="Collision · Combo lost";else if(e.reaching)e.notice="Missed trick · Combo lost";else if(a.length){const A=!e.loss&&e.settled>=Ht.perfectMargin,L=Math.round(c*f*(A?1.25:1)*(1-e.loss)),b=L&&!e.loss?e.clearBonus:0;e.landedPoints=L,e.total+=L+b;const s=e.loss?"Skid −"+Math.round(e.loss*100)+"% · ":A?"Perfect +25% · ":"";e.notice=a.join(" + ")+" ×"+f+" · "+s+"+"+L+(b?" · Clear +"+b:"")}e.timer=2.3,e.grabHeld=!1,e.reaching=!1,e.pending=0,e.multiplier=1,e.chain=[]}function Hp(e){const n=Qt?116:At?540:780,t=new Yt,i=new kt(new Float32Array(3*n),3);t.setAttribute("position",i);const o=new Ca(t,new wt({depthWrite:!1,transparent:!0,vertexShader:`varying float seed;varying float fade;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        seed=fract(float(gl_VertexID)*.618034);
        fade=smoothstep(1.,7.,-eye.z)*(1.-smoothstep(26.,52.,-eye.z));
        gl_PointSize=clamp((.4+seed)*${Qt?"118.":At?"46.":"28."}/max(1.,-eye.z),1.,16.);
      }`,fragmentShader:`varying float seed;varying float fade;uniform float time;
      void main(){
        vec2 p=gl_PointCoord-.5;
        ${Qt?`
        float a=seed*36.+time*(1.+seed);
        p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
        p.y*=2.3;
        vec3 color=mix(vec3(1.,.26,.18),vec3(1.,.92,.42),step(.5,seed));
        `:At?"vec3 color=vec3(1.,.75,.33);":"vec3 color=vec3(.8,1.,1.);"}
        gl_FragColor=vec4(color,fade*(1.-smoothstep(.16,.5,length(p))));
      }`,uniforms:{time:{value:0}}}));o.frustumCulled=!1,e.add(o);let a=0;return(c,f)=>{a+=c,o.material.uniforms.time.value=a;for(let M=0;M<n;M++){const p=M*54/n+54*Math.ceil((f-M*54/n-3)/54),w=M*.618034%1;if(At||Qt){const h=8+23*Math.sin(M*27)+2.6*Math.sin(a*.71+M),S=Qt?13-(a*1.4+17*w)%17:6+5*Math.sin(M*61+a*.38);i.setXYZ(M,h,S,-p+Math.cos(M+a))}else{const h=(a*1.6+w)%1,S=Pn(p);i.setXYZ(M,S-h*(1.5+Math.sin(34*M)),it(S,p)+h*(1-h)*(3+2*Math.sin(M*11)),-p)}}i.needsUpdate=!0}}function Un(e,n=1){const t=new fn,i=new bc;i.index=t.index,i.setAttribute("position",t.attributes.position),i.setAttribute("offset",new Pr(new Float32Array(e.flatMap(([c,f,M,p])=>[c,f,M,p])),4)),i.setAttribute("tint",new Pr(new Float32Array(e.flatMap(c=>new ke(c[4]).toArray())),3)),i.instanceCount=e.length;const o=new wt({uniforms:{strength:{value:n}},transparent:!0,depthWrite:!1,blending:Yn,vertexShader:`attribute vec4 offset;attribute vec3 tint;varying vec2 local;varying vec3 colorOut;
    void main(){
      vec4 eye=modelViewMatrix*vec4(offset.xyz,1.);
      if(eye.z>-.3 || eye.z< -86.){gl_Position=vec4(2.,2.,2.,1.);return;}
      local=position.xy*2.;
      eye.xy+=local*offset.w;
      colorOut=tint*(1.-smoothstep(20.,86.,-eye.z))*smoothstep(.3,2.,-eye.z);
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`varying vec2 local;varying vec3 colorOut;uniform float strength;
    void main(){
      float r=length(local);
      float light=exp(-5.*r*r)*.46+exp(-28.*r*r)*.54;
      gl_FragColor=vec4(colorOut,strength*light*(1.-smoothstep(.8,1.,r)));
    }`}),a=new Ye(i,o);return a.frustumCulled=!1,a.renderOrder=3,a}function Vp(){const e=new vt,n=new bt({color:16742124}),t=new Ye(new Cn(.85,24,14,0,Math.PI*2,0,Math.PI*.54),new bt({color:15485439,transparent:!0,opacity:.67,side:st}));t.position.y=.84;const i=new Ye(new Cn(.48,16,12),n);i.position.y=.96;const o=new Ye(new Pa(.83,.042,7,36),new bt({color:16768731}));o.rotation.x=Math.PI/2,o.position.y=.78,e.add(i,t,o,Un([[0,.87,.38,2.8,16720078],[0,.98,.76,1.1,16752620]],.84));for(let a=0;a<9;a++){const c=a*2.4,f=Array.from({length:8},(M,p)=>new ze(.63*Math.cos(c)+.095*Math.sin(p+c),.8-p*.142,.63*Math.sin(c)));e.add(new Ye(new wc(new Cc(f),16,.029,5),n))}return e}function kp(e){document.title="Afterwave • Midnight Tide",e.fog=new vi(1642813,.021);const n=new dn,t=new Lt,i=new ya,o=[],a=new Map;function c(h,S,A,L,b,s,r,x,E=0){const u=new Dn;u.position.set(A,L,-b),u.scale.set(s,r,x),u.rotation.set(0,h===t?0:b,E),u.updateMatrix(),u.userData.color=S,a.has(h)||a.set(h,[]),a.get(h).push(u)}for(let h=0;h<Math.ceil((pt+50)/4.7);h++){const S=h*4.7,A=S%500,L=A>135&&A<216||A>230&&A<320||A>425&&A<490;L&&c(n,1052713,8,32,S,39,8,9);for(const b of[-1,1]){const s=b<0?ft.left-9:ft.right+9;if(c(n,1512245,s+b*2,1,S,7,L?29:4+3*Math.cos(h*3),7),h%2===0){if(o.push([s-b*6,2,-S,9,h%4?8793087:1408255]),o.push([s-b*6,3.1,-S,4,2747135]),L){const r=8+b*(11+5*Math.cos(h));c(i,8408319,r,20,S,1.4,6+3*Math.sin(h),1.4,b*.19),o.push([r,16,-S+1.6,8,9719807])}for(let r=-1;r<=1;r++){const x=3.3+1.6*Math.cos(h+r*2);c(i,r===0?4325359:9588735,s-b*4+r,2.1,S+r,x*.21,x,x*.21,-r*.36)}}if(h%8===4){c(t,2236484,s,7,S,3.4,16,3.4);for(const r of[3,11,14])c(t,3748956,s,r,S,4.2,.7,4.2),c(t,5110522,s,r+.42,S,4,.09,4);o.push([s,17,-S+1.6,7,9922303],[s,7,-S+2,5,1425407]),c(i,10523391,s,17,S,1.35,2.6,1.35);for(let r=0;r<3;r++)c(t,6617855,s,6+r*1.35,S-1.75,.68,.68,.09,.785)}}}for(const[h,S]of a){const A=new Nt({flatShading:!0});A.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
         if(vFogDepth>80. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))<smoothstep(80.,112.,vFogDepth))discard;`)};const L=new Ln(h,A,S.length);S.forEach((b,s)=>{L.setMatrixAt(s,b.matrix),L.setColorAt(s,new ke(b.userData.color).multiplyScalar(b.userData.color>4194304?2.7:.58))}),e.add(L)}const f=Un(o,.78);e.add(f);const M={value:0},p=new wt({uniforms:{time:M},transparent:!0,depthWrite:!1,side:st,blending:Yn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
    void main(){
      float u=v.x*6.283185;
      float wave=sin(u*3.+v.y*16.+time)+.23*sin(u*13.-v.y*29.+time);
      float glow=pow(.5+.5*cos(wave*2.+v.y*41.+time*2.),12.);
      float fade=smoothstep(0.,.12,min(v.y,1.-v.y));
      float thread=pow(.5+.5*cos(wave*2.+v.y*41.+time*2.),125.);
      vec3 core=vec3(.45,.95,1.)*thread;
      gl_FragColor=vec4(core+mix(vec3(.08,.86,1.),vec3(.53,.13,1.),.5+.5*sin(u*2.+v.y*8.)),fade*(.12+.86*glow+.18*sqrt(glow)));
    }`});for(const[h,S,A,L,b]of[[3,2,59,13,43],[8,9,186,6,32],[-4.5,7,263,5,34],[3,2,464,14,54]]){const s=new Ye(new Gt(L,L,b,72,1,!0),p);if(s.rotation.x=Math.PI/2,s.position.set(h,S,-A),e.add(s),pt===1e3){const r=s.clone();r.position.z-=500,e.add(r)}}const w=Ro.map(({x:h,y:S,d:A,r:L})=>{const b=new Ye(new Pa(L,.075,8,84),new bt({color:16768117}));b.position.set(h,S,-A);for(let s=0;s<12;s++){const r=new Ye(i,b.material);r.scale.set(.14,.42,.14),r.position.set(Math.sin(s*Math.PI/6)*L,Math.cos(s*Math.PI/6)*L,0),r.rotation.z=-s*Math.PI/6,b.add(r)}return b.add(Un(Array.from({length:12},(s,r)=>[Math.sin(r*Math.PI/6)*L,Math.cos(r*Math.PI/6)*L,.1,2,16755766]),.66)),e.add(b),b});return(h,S)=>{M.value+=h,f.material.uniforms.strength.value=.79+.13*Math.sin(M.value*2.4);for(const A of w)A.rotation.z=M.value*.43,A.visible=Math.abs(S+A.position.z)<82}}function zp(e){document.title="Afterwave • Storm Breaker",e.fog=new vi(9549515,.019);const n=[],t=new Lt,i=new dn,o=new Gt(.43,.5,1,12),a=new Map;function c(s,r,x,E,u,m,_,R,P=0,v=0){const d=new Dn;d.position.set(x,E,u),d.rotation.set(0,v,P),d.scale.set(m,_,R),d.updateMatrix(),a.has(s)||a.set(s,[]),a.get(s).push({matrix:d.matrix,color:r})}for(let s=0;s<Math.ceil((pt+46)/26);s++){const r=s%2?1:-1,x=r<0?-24:40,E=-29-s*26,u=16+6*Math.cos(s*4);for(let m=0;m<12;m++)c(i,m%2?2503497:3752536,x+r*(3+5*Math.sin(m*4)),0,E+m*2-12,4,3+2*Math.cos(m+s),4,m);if(s%3===2){for(let m=-3;m<=3;m++)c(t,m%2?4728625:6895399,x+m*1.7,1+m*m*.37,E,1.78,5,5-.21*m*m,m*.31);c(t,3416887,x-2,8,E,.47,18,.47,.28),c(t,3416887,x-3,12,E,10,.35,.35,.28);for(let m=-4;m<=4;m++){const _=5+Math.sin(m*4)*2;c(t,10909542,x-3+m,12+m*.28-_/2,E+.42,_>4?.97:.75,_,.14,.08)}continue}c(o,3355979,x,u/2-1,E,8,u+2,8);for(let m=0;m<4;m++)c(o,2106680,x,u-m*4,E,8.8+m*.2,.65,8.8+m*.2);for(let m=0;m<12;m++){const _=m*Math.PI/6,R=Math.sin(_),P=Math.cos(_),v=.4+2*Math.max(0,Math.sin(m*2+s));c(t,4080212,x+3.4*R,u+v/2,E+3.4*P,1.35,v,1,0,_),c(t,2106424,x+3.55*R,u-2,E+3.55*P,.95,2.9,.4,0,_),(m+s)%3&&n.push([x+4*R,u-2,E+4*P,3.1,16741928]),(m+s)%3&&c(t,16744741,x+3.71*R,u-2,E+3.71*P,.44,2,.35,0,_),m%2===0&&c(t,2567489,x+3.75*R,u/2-3,E+3.75*P,1.1,u-3,1.2,0,_)}}for(const[s,r]of a){const x=new Ln(s,new Nt({flatShading:!0}),r.length);r.forEach(({matrix:E,color:u},m)=>{x.setMatrixAt(m,E),x.setColorAt(m,new ke(u))}),e.add(x)}const f=Un(n,1.34);e.add(f);const M=new Float32Array(600*6),p=new Yt,w=new kt(M,3);p.setAttribute("position",w);const h=new yc(p,new Pc({color:13037311,transparent:!0,opacity:.28,depthWrite:!1}));h.frustumCulled=!1,e.add(h);const S=new Yt,A=new kt(new Float32Array(3600*3),3);S.setAttribute("position",A);const L=new Ca(S,new wt({transparent:!0,depthWrite:!1,vertexShader:`
      varying float opacity;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        float seed=fract(float(gl_VertexID)*.618);
        gl_PointSize=clamp((18.+80.*seed)/max(1.,-eye.z),1.,23.);
        opacity=(.85-.48*seed)*(1.-smoothstep(26.,36.,-eye.z));
      }`,fragmentShader:`
      varying float opacity;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.84,.99,1.,opacity*(1.-smoothstep(.04,.5,r)));
      }`}));L.frustumCulled=!1,e.add(L);let b=0;return(s,r,x,E)=>{b+=s,f.material.uniforms.strength.value=1.28+.16*Math.sin(b*8)+.09*Math.sin(b*17);for(let u=0;u<120;u++){const m=u*.35+42*Math.ceil((r-6-u*.35)/42),_=Pn(m),R=it(_,m);for(let P=0;P<30;P++){const v=u*30+P,d=(v*.618034+b*1.28)%1,C=.5+.5*Math.sin(m*1.31-(b-d/1.28)*4),O=.26+.74*C*C,k=O*d*(1.55+1.41*Math.sin(v*37)),X=O*d*(1-d)*(6+4*Math.sin(v*71));A.setXYZ(v,_-k+.16*Math.sin(v),R+X-.84*d*d,-m+(.19+d*.68)*Math.cos(v*13))}}A.needsUpdate=!0,h.position.set(x,E,-r);for(let u=0;u<600;u++){const m=(u*13.63+b*6)%34-17,_=17-(u*7.31+b*25)%21,R=4-(u*3.79+b*19)%34;w.setXYZ(u*2,m,_,R),w.setXYZ(u*2+1,m+.09,_-.38,R)}w.needsUpdate=!0}}function Wp(e){e.fog=new vi(16760197,.018),document.title="Afterwave • Rocky Canyon";const n=[],t=new Lt,i=new dn(1),o=new Gt(.92,1,1,8),a=new Map;function c(r,x,E,u,m,_,R,P){const v=new Dn;return v.position.set(E,u,-m),v.scale.set(_,R,P),v.userData.color=x,a.has(r)||a.set(r,[]),a.get(r).push(v),v}const f=[9717556,12671026,14186561,15636819,12079666,15445094],M=16764545,p=10371628,w=809321;for(const r of[-1,1])for(let x=0;x<Math.ceil((pt+98)/13);x++){const E=x*13-9,u=Math.sin(x*1.74+r),m=(r<0?ft.left-3:ft.right+3)+r*(9.7+1.7*u),_=15+6*Math.sin(x*.74+r*2)+6*Math.cos(x*.52),R=c(o,f[(x+1)%6],m,_*.5-3,E,7,_+7,10);R.rotation.y=x*1.24;let P=-3;for(let C=0;C<10;C++){const O=1.5+1.2*(1+Math.sin(x*21+C*3.6)),k=6.6+.68*Math.sin(C*2+x)+.39*u;if(P>_)break;const X=c(o,f[(x*3+C)%6],m,P+O*.5,E,k,O+.23,9.8);X.rotation.y=R.rotation.y,c(o,7814197,m,P,E,k+.14,.23,9.92).rotation.y=R.rotation.y,C%3===0&&(c(o,16759662,m,P+.35,E,k+.16,.16,9.95).rotation.y=R.rotation.y),P+=O}for(let C=0;C<5;C++){const O=E+2.6*C-5;c(i,f[(x+C)%6],m-r*5,.35,O,1.6,1.6+.7*Math.sin(C+x),2.3),c(i,C%2?4484166:7705409,m-r*4.7,P,O,1.7,.8,2.1)}const v=m+r*11,d=36+14*Math.cos(x*5);if(c(o,11358262,v,d/2,E,9,d,11),c(o,16755298,v,d,E,9.7,2,11.8),x%3===0){for(let C=0;C<4;C++)c(t,C%2?M:p,m,P+.72*C,E,5-C,.8,5-C);c(o,M,m,P+5,E,1.2,5,1.2),c(o,w,m,P+7,E,1.38,.49,1.38),c(i,16760129,m,P+8,E,.6,1.1,.6)}}for(const r of Lc){const x=(ft.left+ft.right)/2,E=(ft.right-ft.left)/2+5;for(let u=0;u<=42;u++){const m=u*Math.PI/42,_=x+E*Math.cos(m),R=4+14*Math.sin(m),P=Math.atan2(E*Math.sin(m),14*Math.cos(m)),v=Math.hypot(E*Math.sin(m),14*Math.cos(m))*Math.PI/42;c(t,u%2?M:14849620,_,R,r,2.2,v+.03,4).rotation.z=P,c(t,p,_+1.24*Math.cos(P),R+1.24*Math.sin(P),r,.36,v+.2,4.45).rotation.z=P,u%3===0&&c(t,p,_,(R+21)/2,r,1.3,19-R,2.8)}c(t,M,x,20,r,68,1.5,4.6),c(t,w,x,19.4,r,68,.3,4.8);for(let u=-7;u<=7;u++)c(t,p,x+4*u,21.45,r,1.2,1.65,1.2),c(t,M,x+4*u,22.36,r,1.55,.27,1.55),n.push([x+4*u,20,-r+2.65,3.5,16751656]),c(t,w,x+4*u,20,r-2.4,.65,.65,.18).rotation.z=.785}for(let r=0;r<9;r++){const{x,d:E,y:u}=bo(r);c(o,p,x,u*.5,E,1.65,u+1,2.6),c(o,15967073,x,u,E,1.83,.65,2.7)}for(const r of[-1,1]){const x=bn.x+r*bn.landing;for(const E of[238,288,296]){const u=it(x,E);c(o,16759869,x,u+1.7,E,.09,3.6,.09),c(t,w,x,u+3,E,.13,.8,1.2),c(t,M,x,u+3,E-.65,.16,.48,.48).rotation.z=.785}}const h=new Nt({flatShading:!0});for(const[r,x]of a){const E=new Ln(r,h,x.length);x.forEach((u,m)=>{u.updateMatrix(),E.setMatrixAt(m,u.matrix),E.setColorAt(m,new ke(u.userData.color))}),e.add(E)}const S={value:0},A=new wt({uniforms:{time:S},side:st,transparent:!0,vertexShader:`varying vec2 v;
      void main(){
        v=uv;
        vec3 p=position;
        p.z+=.9*(1.-v.y*v.y)+.08*sin(v.x*26.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec2 v;uniform float time;
      void main(){
        float x=v.x+.012*sin(21.*v.y+time*4.);
        float streak=sin(78.*x)+.6*sin(133.*x+3.)+.3*sin(251.*x);
        float flow=sin(16.*v.y+time*8.+streak*3.);
        float foam=clamp(.44+.24*streak+.18*flow+pow(1.-v.y,5.),0.,1.);
        float edge=smoothstep(.0,.13,min(v.x,1.-v.x));
        gl_FragColor=vec4(mix(vec3(.29,.77,.79),vec3(.97,1.,1.),foam),edge*.88);
      }`}),L=[];for(const[r,x]of Dc.entries()){const E=r%2?1:-1,u=E<0?ft.left-2:ft.right+2,m=12+3*Math.sin(r*5),_=new Ye(new fn(7,m,20,16),A);_.rotation.y=-E*1.24,_.position.set(u,m/2,-x),e.add(_);const R=new Ye(new Lt(8.4,.55,6),h);R.position.set(u+E*4.1,m-.28,-x),e.add(R),L.push([u,x]),n.push([u-E*1.3,1.6,-x+2,8,9432831]);const P=new Ye(new fn(13,7),new wt({transparent:!0,depthWrite:!1,side:st,blending:Yn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
        float r=length(vec2((v.x-.5)*1.86,v.y+.19));
        vec3 spectrum=.5+.5*cos((r-.78)*31.+vec3(-2.,0.,2.));
        gl_FragColor=vec4(spectrum,.52*exp(-pow(abs(r-.78)*14.,2.))*smoothstep(0.,.24,v.y));
      }`}));P.position.set(u-E*2,3.5,-x+2),e.add(P)}e.add(Un(n,.54));const b=new Ln(i,new bt({color:14548987,transparent:!0,opacity:.46}),80);b.frustumCulled=!1,e.add(b);const s=new Dn;return(r,x)=>{S.value+=r;const E=L.find(([,u])=>u>x-8);if(b.visible=!!E,!!E){for(let u=0;u<80;u++){const m=(S.value*.87+u*.618)%1,_=E[0]+Math.sin(u*47)*1.5,R=E[1]+Math.cos(u*34)*3.3;s.position.set(_,it(_,R)+m*1.4,-R),s.scale.setScalar(.13+.49*(1-m)),s.updateMatrix(),b.setMatrixAt(u,s.matrix)}b.instanceMatrix.needsUpdate=!0}}}const Ri=[[590,58,592,59,.01],[545,77,613,105,.18],[497,115,624,158,.31],[460,162,621,218,.39],[433,218,607,278,.43],[416,275,588,330,.435],[407,329,562,381,.4],[407,383,531,423,.34],[414,430,498,455,.254],[425,449,477,465,.18]],Ua=new Uc().load("./board-reference.jpg");Ua.colorSpace=lo;Ua.anisotropy=8;const Xp=new Nt({map:Ua,roughness:.54,side:st}),Yp=new Nt({color:1204585,roughness:.35,side:st}),qp=new Nt({color:15838275,metalness:.28,roughness:.4});function Kp(){const e=[],n=[],t=[],i=[],c=17*Ri.length;for(const p of[1,-1])Ri.forEach(([w,h,S,A,L],b)=>{const s=b/(Ri.length-1);for(let r=0;r<=16;r++){const x=r/16,E=x*2-1,u=.135*(1-s)**6+.038*s**6;e.push(L*E,u+p*(.078-.033*E*E),2.72*s-1.4),n.push((w+(S-w)*x)/1e3,1-(h+(A-h)*x)/562);const m=b*17+r+(p<0?c:0);if(b&&r){const _=m-17;p>0?t.push(_-1,m-1,m,_-1,m,_):t.push(_-1,m,m-1,_-1,_,m)}}});function f(p,w){i.push(p,w,w+c,p,w+c,p+c)}for(let p=1;p<Ri.length;p++){const w=p*17;f(w-17,w),f(w+16,w+16-17)}for(let p=1;p<=16;p++)f(p,p-1),f(c-17+p-1,c-17+p);const M=new Yt;return M.setAttribute("position",new zn(e,3)),M.setAttribute("uv",new zn(n,2)),M.setIndex([...t,...i]),M.addGroup(0,t.length,0),M.addGroup(t.length,i.length,1),M.computeVertexNormals(),M}const $p=Kp();function Zp(e){e.add(new Ye($p,[Xp,Yp]));for(const n of[-1,1]){const t=new Ye(new wo(.078,.19,5),qp);t.position.set(.105*n,-.09,1.15),t.rotation.x=2.7,e.add(t)}}const ro=`
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),
             mix(hash(a+vec2(0,1)),hash(a+vec2(1)),b.x),b.y);
}
`;function jp(e){const n=Array.from({length:20},()=>new Rt(0,0));let t=-100;const i={clock:{value:0},rider:{value:new ze},trail:{value:n},offset:{value:0}},o=new Ye(new fn(2,2),new wt({uniforms:i,defines:zt?{NIGHT:1}:mn?{STORM:1}:At?{CANYON:1}:{},depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 skyRay;
   void main(){
     vec3 eye=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
     // Rotate camera rays into world space without translating the horizon.
     skyRay=eye*mat3(viewMatrix);
     gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:`varying vec3 skyRay;
   uniform float clock;
   ${ro}
   void main(){
    // Project the painted panorama onto a fixed plane facing the course.
    vec2 p=skyRay.xy/max(.12,-skyRay.z)*.92+vec2(0.,.655);
    #ifdef NIGHT
    float moon=length(p-vec2(-.215,.807));
    vec3 col=mix(vec3(.24,.12,.47),vec3(.012,.01,.094),smoothstep(.62,.96,p.y));
    float veil=noise(p*vec2(8.,21.)+noise(p*7.));
    col+=vec3(.06,.19,.36)*veil*veil;
    // Each sheet has a defined lower hem and long, wind-sheared rays above.
    for(int j=0;j<3;j++){
      float layer=float(j);
      float t=clock*.12+layer*2.17;
      float x=p.x+.04*sin(p.x*15.+t)+.022*sin(29.*p.x-t);
      float h=p.y-(.744+.048*layer+.044*sin(7.*x+t)+.019*sin(18.*x-t));
      float rayX=(p.x+.23*h+.019*sin(p.x*16.-t)+.015*t);
      float filaments=.39+.42*noise(vec2(rayX*97.,t))+.19*noise(vec2(rayX*330.,t));
      float intensity=smoothstep(-.021,.005,h)*exp(-max(h,0.)*16.);
      intensity+=.19*exp(-abs(h)*95.);
      vec3 hue=mix(vec3(.05,.98,.71),vec3(.36,.09,.88),smoothstep(.0,.115,h+.042*sin(6.*x+t)));
      col+=hue*filaments*intensity*(.64+.29*sin(t+9.*p.x));
    }
    vec2 stars=p*135.;
    col+=smoothstep(.962,1.,hash(floor(stars)))*(1.-smoothstep(.01,.15,length(fract(stars)-.5)));
    col+=vec3(.46,.83,1.)*(exp(-moon*19.)+.87*(1.-smoothstep(.048,.049,moon)));
    if(p.y<.663+.075*noise(p*23.))col=vec3(.09,.06,.23);
    #elif defined(STORM)
    vec2 uv=p*vec2(4.,10.);
    float clouds=.56*noise(uv)+.26*noise(uv*2.3)+.13*noise(uv*5.)+.05*noise(uv*15.);
    vec3 col=mix(vec3(.54,.72,.8),vec3(.055,.07,.18),smoothstep(.59,.91,p.y+.29*(clouds-.47)));
    col+=vec3(.31,.26,.22)*exp(-6.*length((p-vec2(-.24,.69))*vec2(1.,2.)));
    float bolt=p.x+.28+.33*(p.y-.75)+.056*(noise(vec2(p.y*45.))-.5)+.012*noise(vec2(p.y*173.));
    float fork=bolt-.62*(.797-p.y)+.009*sin(p.y*150.);
    float flash=pow(max(0.,cos(clock*${Lr})),24.);
    col+=flash*vec3(.35,.54,.85)*(exp(-abs(fork)*480.)*(1.-smoothstep(.79,.80,p.y))*smoothstep(.71,.76,p.y)+.28*exp(-length(p-vec2(-.29,.82))*7.));
    col+=flash*vec3(.57,.76,1.)*(exp(-abs(bolt)*550.)+.19*exp(-abs(bolt)*18.))*smoothstep(.64,.71,p.y)*(1.-smoothstep(.85,.92,p.y));
    #else
    #ifdef CANYON
    vec2 sun=p-vec2(-.115,.846);
    #else
    vec2 sun=p-vec2(-.19,.853);
    #endif
    float r=length(sun);
    vec3 col=mix(vec3(1.,.919,.782),vec3(.38,.70,.875),smoothstep(.64,1.04,p.y));
    float wisps=noise(vec2(p.x*6.,(p.y-.18*p.x+.055*sin(p.x*5.))*90.));
    col=mix(col,vec3(1.,.988,.93),.64*smoothstep(.64,.88,wisps));
    col+=vec3(.56,.32,.135)*exp(-r*6.);
    col=mix(col,vec3(1.,1.,.89),1.-smoothstep(.049,.051,r));
    // Sunlit banks of cloud behind the ridge.
    float cloud=.737+.036*sin(13.*p.x)+.043*noise(p*vec2(17.,8.))+.016*noise(47.*p);
    col=mix(col,vec3(1.,.982,.91),.82*(1.-smoothstep(cloud-.009,cloud,p.y)));
    float farPeak=.72+.14*abs(sin(p.x*9.+.68))+.038*noise(vec2(32.*p.x,7.))-.10*abs(p.x);
    if(p.y<farPeak)col=mix(col,vec3(.74,.74,.78),.42*smoothstep(.65,.88,p.y));
    float x=p.x-.055;
    float ridge=.69+.18*max(0.,1.-abs(x)*3.55)+.012*noise(p*49.);
    float peak=.898-abs(x)*1.08;
    float cut=.85-abs(x)*1.08;
    if(p.y<max(ridge,peak)&&!(p.y<cut&&p.y>.817)){
      vec3 rock=mix(vec3(.64,.47,.28),vec3(1.,.84,.55),step(x+.008*sin(43.*p.y),0.));
      float crag=noise(vec2(120.*(x-.63*sign(x)*p.y),32.*p.y));
      rock+=.11*(crag-.52)+.05*step(.61,crag);
      rock+=.09*step(.57,noise(vec2((x+p.y*.43)*85.,p.y*8.)));
      col=mix(rock,vec3(1.,.895,.725),1.-smoothstep(.642,.91,p.y));
    }
    float hills=.68+.073*sin(p.x*11.-1.8)+.038*sin(p.x*19.)+.023*noise(p*24.);
    if(p.y<hills)col=mix(vec3(1.,.894,.72),vec3(.69,.57,.33),smoothstep(.59,.84,p.y));
    float band=noise(vec2(p.x*21.,p.y*81.));
    float veil=abs(p.y-.746-.012*sin(p.x*18.)-.011*band);
    col=mix(col,vec3(1.,.97,.89),.45*(1.-smoothstep(.001,.014,veil))*smoothstep(.33,.62,band));
    #ifdef CANYON
    col=mix(col*vec3(1.,.79,.68),vec3(.44,.32,.51),smoothstep(.84,1.13,p.y)*.86);
    col+=vec3(1.,.62,.23)*(.63*exp(-r*9.)+1.-smoothstep(.058,.06,r));
    #else
    float angle=atan(sun.y,sun.x);
    float beams=noise(vec2(angle*11.,clock*.08));
    col+=vec3(.23,.16,.065)*beams*exp(-r*3.);
    #endif
    // A loose flock banks over the ridge. Only the birds use animation time.
    if(p.y>.80 && p.y<1.06){
      float phase=.16*clock+.48;
      vec2 flock=vec2(.55*sin(phase),.905+.033*sin(phase*2.));
      for(int i=0;i<7;i++){
        float f=float(i);
        float beat=clock*(9.2+.22*f)+f*2.4;
        float glide=smoothstep(-.55,.55,sin(clock*1.7+f));
        float flap=mix(.12,sin(beat),glide);
        float span=.015+.004*sin(f*7.);
        vec2 pos=flock+vec2((f-3.)*.042+.006*sin(phase*4.+f),
          -.014*abs(f-3.)+.011*sin(clock*1.15+f*3.)-.0016*flap);
        vec2 b=p-pos;
        float wing=abs(b.x)/span;
        float curve=span*(.30*sin(3.25*wing)+.50*wing*flap+.19*cos(phase)*b.x/span);
        float edge=max(abs(b.y-curve)-span*(.119-.092*wing),abs(b.x)-span);
        col=mix(col,vec3(.20,.27,.31),1.-smoothstep(-.0006,.0011,edge));
      }
    }
    #endif
    gl_FragColor=vec4(col,1.);
   }`}));o.frustumCulled=!1,o.renderOrder=-100,e.add(o);const a=new wt({uniforms:i,defines:zt?{NIGHT:1}:mn?{STORM:1}:At?{CANYON:1}:{},side:st,vertexShader:`varying vec3 world;
   void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`varying vec3 world;
   uniform float clock;
   uniform vec3 rider;
   uniform vec2 trail[20];
   uniform float offset;
   ${ro}
   void main(){
    vec2 p=world.xz;
    vec3 ray=world-cameraPosition;
    float dist=length(ray);
    float ridge=world.x-8.+1.6*sin(world.z*.048);
    #ifdef STORM
    ridge+=.68*sin(world.z*.17)+.22*sin(world.z*.39);
    #endif
    vec2 q=p*vec2(.43,1.14);
    float swell=noise(q*.55+clock*.21);
    float ripple=noise(q*2.4+vec2(2.*swell,clock*.79));
    float grain=noise(q*8.+vec2(clock,-clock));
    float stripe=swell*.54+ripple*.32+grain*.14;
    float foam=abs(ridge+.42*sin(p.y*1.7)+.44*swell);
    float light=clamp(world.y*.125+.12+stripe*.15+.095+.16*sin(world.x*.49+world.z*.13),0.,1.);
    vec3 col=mix(vec3(.005,.34,.335),vec3(.025,.84,.69),light);
    #ifdef STORM
    // Break in patches, with foam spilling down the face toward the trough.
    float breaking=smoothstep(.29,.78,noise(vec2(p.y*.14,clock*.31))+.12*sin(-p.y*.066));
    vec2 flow=vec2(ridge*1.4+clock*1.9,p.y*.76-clock*.31);
    float wash=noise(flow+2.*swell)*.66+noise(flow*3.+ripple)*.34;
    foam=abs(ridge+.21*sin(p.y*1.7)+.35*(grain-.5));
    foam*=mix(2.35,1.12,breaking);
    if(ridge<0.)foam=max(0.,foam-breaking*wash*1.7);
    vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
    float sky=pow(1.-clamp(dot(normal,-ray/dist),0.,1.),3.);
    float translucent=smoothstep(-6.,-.4,ridge)*(1.-smoothstep(0.,5.,ridge));
    col=mix(vec3(.018,.09,.17),vec3(.035,.57,.56),.68*translucent+.21*stripe+.11*wash);
    col+=vec3(.26,.37,.42)*sky*(.55+.45*wash);
    col+=vec3(.035,.084,.095)*normal.y;
    // Raindrops spread into rings and fade before reaching the next cell.
    if(dist<34.){
      vec2 cell=p*1.25;
      float seed=hash(floor(cell));
      float age=fract(clock*1.84+seed*37.);
      float ring=length(fract(cell)-.5+.21*vec2(sin(37.*seed),cos(19.*seed)));
      float drop=1.-smoothstep(.013,.046,abs(ring-.34*age));
      col+=vec3(.18,.42,.51)*drop*(1.-age)*step(.48,seed)*(1.-smoothstep(12.,34.,dist));
    }
    col+=vec3(.11,.18,.24)*pow(max(0.,cos(clock*${Lr})),24.)*sky;
    #endif
    #ifdef NIGHT
    float pulse=.5+.5*sin(.45*p.y+clock*1.7+stripe*4.);
    col=mix(vec3(.012,.019,.12),vec3(.016,.42,.61),light*light);
    col+=vec3(.04,.54,.56)*smoothstep(.61,.87,stripe)*(.4+.6*pulse);
    col+=vec3(.15,.045,.27)*pulse*(1.-light);
    #endif
    #ifdef CANYON
    float transfer=exp(-pow(abs((world.z+301.)/34.),2.));
    foam=min(foam,abs(world.x+2.5+.4*ripple)+8.*(1.-transfer));
    col=mix(vec3(.018,.21,.31),vec3(.10,.78,.77),light);
    float bend=-mod(-world.z,500.)+.28*world.x;
    float arch=min(min(abs(bend+52.),abs(bend+175.)),min(abs(bend+218.),min(abs(bend+340.),abs(bend+462.))));
    col*=mix(vec3(.44,.55,.72),vec3(1.),smoothstep(1.,4.,arch+.33*swell));
    float amber=pow(.5+.5*sin(.46*world.x+.11*world.z+stripe*2.),5.);
    col+=vec3(.44,.18,.045)*amber*(.22+.78*stripe);
    #endif
    #if !defined(NIGHT) && !defined(CANYON) && !defined(STORM)
    // Moving patterns of refracted light in the shallows.
    vec2 reef=p*.93+vec2(clock*.13,-clock*.2);
    reef+=.46*sin(reef.yx*1.9+clock*.48);
    float caustic=abs(sin(reef.x*2.+swell)+cos(reef.y*2.4+ripple*.5));
    col+=vec3(.18,.21,.085)*exp(-caustic*7.)*(1.-smoothstep(1.,4.,world.y))*(1.-smoothstep(12.,36.,dist));
    #endif
    col=mix(col,vec3(.51,.96,.83),.105*smoothstep(.52,.9,stripe));
    float reflection=exp(-abs(ray.x+dist*.29)*5./dist);
    col+=vec3(.05,.04,.022)*reflection*(.5+swell);
    float edge=1.-smoothstep(.46,2.3,foam-1.65*(stripe-.46)-.6*grain);
    #ifdef STORM
    edge*=.18+.65*smoothstep(.36,.72,.54*wash+.31*ripple+.15*grain);
    col+=vec3(.018,.1,.085)*translucent*wash;
    #endif
    col=mix(col,vec3(.98,1.,.925),edge*(.63+.37*grain));
    float spray=smoothstep(.52,.8,grain*.6+ripple*.4)*exp(-pow(abs(foam-2.65-.4*sin(p.y)),2.)*1.7);
    col=mix(col,vec3(.98,1.,.89),spray*.47);
    float surf=exp(-pow(abs(foam-2.38+.57*(swell-.5)),2.)*2.2);
    if(surf>.008){
      float cells=noise(p*vec2(8.,11.)+ripple+clock*.36);
      float flecks=noise(p*27.+cells*1.55-clock*.64);
      float lace=smoothstep(.35,.71,.45*cells+.32*flecks+.23*grain);
      col=mix(col,vec3(.925,1.,.982),surf*(.12+.83*lace));
    }
    #ifdef STORM
    float pier=mod(-world.z-33.-.33*(world.x+9.)+40.5,81.)-40.5;
    float shadow=(1.-smoothstep(.85,1.8,abs(pier+.26*ripple)))*smoothstep(-10.,-8.,world.x)*(1.-smoothstep(-4.,.6,world.x));
    col*=1.-shadow*.43;
    #endif
    #if !defined(STORM) && !defined(CANYON) && !defined(NIGHT)
    float pier=mod(-world.z-33.-.33*(world.x+19.)+40.5,81.)-40.5;
    float shadow=(1.-smoothstep(.85,1.8,abs(pier+.26*ripple)))*smoothstep(-20.,-18.,world.x)*(1.-smoothstep(-14.,-9.4,world.x));
    col*=1.-shadow*.43;
    #endif
    vec2 wake=p-rider.xz;
    float shade=1.-smoothstep(.1,1.,length((wake-vec2(.32,.16))*vec2(1.42,.67)));
    col*=1.-.42*shade*(1.-smoothstep(.5,2.,abs(rider.y-world.y)));
    // Sample the actual carve history. Two aerated ribbons spread away
    // from the rails, leaving a broken, fading trail of bubbles.
    float age=(wake.y-offset)/.55;
    if(age>0. && age<18. && abs(wake.x)<9.){
      int j=int(floor(age));
      vec2 path=mix(trail[j],trail[j+1],fract(age));
      float crossWake=abs(p.x-path.x);
      float churn=noise(p*vec2(6.,3.)+vec2(.43*clock,-clock));
      float bubbles=noise(p*vec2(27.,16.)+churn*3.);
      float lace=noise(p*vec2(12.,7.)-clock*.53);
      float width=.18+age*.083+.32*(churn-.5);
      float filaments=abs(crossWake-width+.12*(lace-.5));
      float body=1.-smoothstep(.025,.28+age*.029,filaments);
      float scatter=smoothstep(.35,.68,bubbles*.55+lace*.45);
      float froth=body*(.28+scatter)+.38*scatter*(1.-smoothstep(.1,width+.18,crossWake));
      float opacity=path.y*smoothstep(0.,1.75,age)*(1.-smoothstep(4.,18.,age));
      col=mix(col,vec3(.39,.97,.89),body*opacity*.45);
      col=mix(col,vec3(.97,1.,.993),clamp(froth*opacity,0.,1.));
    }
    #ifdef NIGHT
    col*=vec3(.38,.94,1.);
    float shore=exp(-abs(world.x+18.)*.19)+exp(-abs(world.x-34.)*.19);
    float shimmer=noise(vec2(p.x*1.9,p.y*.36+clock*.42)+swell);
    col+=vec3(.26,.08,.81)*shore*(.36+shimmer);
    float plankton=smoothstep(.83,.96,noise(p*13.+swell+clock*.23));
    col+=vec3(.2,1.,1.)*plankton*(.22+.78*pulse);
    float foamLight=exp(-abs(ridge)*.43);
    col+=vec3(.01,.29,.44)*foamLight*(.65+.35*pulse);
    float wakeGlow=exp(-.72*abs(wake.x))*smoothstep(-.5,1.,wake.y)*(1.-smoothstep(1.,8.,wake.y));
    col+=vec3(.06,.43,.74)*wakeGlow*(.33+stripe);
    col+=vec3(.01,.31,.34)*exp(-.56*length(wake));
    #endif
    float mist=smoothstep(19.,110.,dist);
    #ifdef NIGHT
    col=mix(col,vec3(.09,.06,.23),mist);
    #elif defined(STORM)
    col=mix(col,vec3(.54,.72,.8),mist);
    #elif defined(CANYON)
    col=mix(col,vec3(1.,.73,.51),mist);
    #else
    col=mix(col,vec3(1.,.908,.76),mist*.96);
    #endif
    gl_FragColor=vec4(col,1.);
   }`}),c=new Ln(new ya(1),new bt({color:15794169}),420);c.frustumCulled=!1,e.add(c);const f=new Dn;function M(p,w,h,S,A,L){i.clock.value+=L,dt?.environment(p,h,i.clock.value),i.rider.value.set(p,w,-h);const b=.55,s=Math.floor(h/b);(s<t||s-t>=n.length)&&(n.forEach(E=>E.set(p,0)),t=s);const r=n[0].x,x=t;for(;t<s;)n.unshift(n.pop()),t++,n[0].set(r+(p-r)*(t-x)/(s-x),A?0:1);if(n[0].set(p,A?0:1),i.offset.value=h-s*b,c.visible=!A,!A){for(let E=0;E<420;E++){const u=(h*.42+E*.618034)%1,m=E%2?-1:1,_=p-Math.sin(S)*u*1.6+m*(.17+u*(.82+.65*Math.sin(E*54)))*(1-m*S*.64),R=h-.4-u*3.8;f.position.set(_,it(_,R)+.07+u*(1-u)*(2.3+2.25*Math.cos(E*39)),-R);const P=(.006+.012*(1+Math.sin(E*71)))*(1-u*.68);f.scale.set(P,P*(1.35+.55*Math.cos(E)),P*1.2),f.updateMatrix(),c.setMatrixAt(E,f.matrix)}c.instanceMatrix.needsUpdate=!0}}return{material:a,update:M}}const Jn=new ze;function Bt(e,n,t,i,o,a){const c=2*Math.PI*o/4,f=Math.max(a-2*o,0),M=Math.PI/4;Jn.copy(n),Jn[i]=0,Jn.normalize();const p=.5*c/(c+f),w=1-Jn.angleTo(e)/M;return Math.sign(Jn[t])===1?w*p:f/(c+f)+p+p*(1-w)}class An extends Lt{constructor(n=1,t=1,i=1,o=2,a=.1){const c=o*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:o,radius:a},c===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const M=new ze,p=new ze,w=new ze(n,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,S=this.attributes.normal.array,A=this.attributes.uv.array,L=h.length/6,b=new ze,s=.5/c;for(let r=0,x=0;r<h.length;r+=3,x+=2)switch(M.fromArray(h,r),p.copy(M),p.x-=Math.sign(p.x)*s,p.y-=Math.sign(p.y)*s,p.z-=Math.sign(p.z)*s,p.normalize(),h[r+0]=w.x*Math.sign(M.x)+p.x*a,h[r+1]=w.y*Math.sign(M.y)+p.y*a,h[r+2]=w.z*Math.sign(M.z)+p.z*a,S[r+0]=p.x,S[r+1]=p.y,S[r+2]=p.z,Math.floor(r/L)){case 0:b.set(1,0,0),A[x+0]=Bt(b,p,"z","y",a,i),A[x+1]=1-Bt(b,p,"y","z",a,t);break;case 1:b.set(-1,0,0),A[x+0]=1-Bt(b,p,"z","y",a,i),A[x+1]=1-Bt(b,p,"y","z",a,t);break;case 2:b.set(0,1,0),A[x+0]=1-Bt(b,p,"x","z",a,n),A[x+1]=Bt(b,p,"z","x",a,i);break;case 3:b.set(0,-1,0),A[x+0]=1-Bt(b,p,"x","z",a,n),A[x+1]=1-Bt(b,p,"z","x",a,i);break;case 4:b.set(0,0,1),A[x+0]=1-Bt(b,p,"x","y",a,n),A[x+1]=1-Bt(b,p,"y","x",a,t);break;case 5:b.set(0,0,-1),A[x+0]=Bt(b,p,"x","y",a,n),A[x+1]=1-Bt(b,p,"y","x",a,t);break}}static fromJSON(n){return new An(n.width,n.height,n.depth,n.segments,n.radius)}}const Kt=530742,It=799062,Fn=1661060,On=1607319,lt=16035385,ei=12021284,Bn=10214911,Qp=new ze(0,1,0),_t=ze;function Jp(e,n=!1){const t=new vt;e.add(t);const i=new Map;function o(U,Z,oe,he=0,Re=0,Be=0){i.has(oe)||i.set(oe,oe===Bn||oe===60159?new bt({color:oe,side:st}):new Nt({color:oe,metalness:oe===lt?.56:.08,roughness:oe===lt?.31:.64,side:st}));const Ne=new Ye(Z,i.get(oe));return U.add(Ne),Ne.position.set(he,Re,Be),Ne}function a(U,Z,oe,he,Re,Be,Ne,Ie){return o(U,new An(2*Be,2*Ne,2*Ie,1,Math.min(Be,Ne,Ie)*.23),Z,oe,he,Re)}function c(U,Z,oe,he,Re,Be){return a(U,Z,0,oe,0,he,Be/2,Re*.7)}function f(U,Z,oe){const he=(Z+oe)*.5,Re=a(e,U,0,0,0,he,.5,he);return(U===Fn||U===It)&&(a(Re,Kt,0,.26,0,he+.003,.063,he+.003),a(Re,lt,0,.19,0,he+.005,.018,he+.005),a(Re,On,0,-.03,he,.27*he,.135,.004)),(Be,Ne)=>{Re.position.lerpVectors(Be,Ne,.5),Re.scale.y=Be.distanceTo(Ne)+.025,Re.quaternion.setFromUnitVectors(Qp,Ne.clone().sub(Be).normalize())}}a(t,It,0,.235,0,.177,.283,.124),a(t,Kt,0,.035,0,.184,.136,.134),a(t,Fn,0,.361,0,.215,.109,.148);for(const U of[-1,1])a(t,lt,U*.099,.355,-.155,.111,.016,.009).rotation.z=U*.41,a(t,On,U*.099,.298,-.155,.107,.01,.009).rotation.z=U*.41,a(t,ei,U*.161,.09,-.122,.031,.041,.025);a(t,lt,0,.09,-.139,.05,.036,.016),a(t,Kt,0,.09,-.156,.032,.02,.006),c(t,Fn,.015,.175,.208,.14),c(t,lt,.09,.181,.185,.028),c(t,On,-.055,.21,.214,.021),c(t,Fn,.47,.226,.214,.12),c(t,lt,.535,.136,.185,.023),c(t,Kt,.59,.094,.111,.096);const M=new vt;t.add(M),M.position.set(.025,.745,-.072),M.scale.set(.84,.84,.84),o(M,new An(.472,.442,.448,4,.114),Kt,0,.018),o(M,new An(.498,.222,.476,4,.098),lt,0,.158),o(M,new An(.5,.082,.479,3,.04),ei,0,.086),o(M,new An(.425,.16,.078,3,.038),199457,0,-.012,-.206),a(M,It,0,-.146,-.197,.169,.069,.045),a(M,lt,0,-.127,-.248,.058,.081,.019),a(M,It,0,.263,0,.066,.029,.214),a(M,Bn,0,.29,0,.025,.007,.176),a(M,It,0,.034,.222,.145,.111,.019);for(const U of[-1,1]){a(M,60159,U*.103,-.012,-.25,.078,.019,.009).rotation.z=U*.18,a(M,lt,U*.184,-.078,-.2,.031,.12,.038),a(M,lt,U*.238,-.032,.005,.028,.104,.115),a(M,It,U*.264,-.032,.005,.012,.076,.085),a(M,Bn,U*.277,-.032,.005,.006,.042,.042).rotation.x=.785;for(let Z=0;Z<3;Z++)a(M,It,U*.11,-.113-Z*.031,-.246,.035,.008,.006),a(M,ei,U*.245,.145,.132-Z*.054,.008,.04,.009);for(const Z of[-1,1])a(M,Kt,U*.062,.174,.238*Z,.081,.022,.009).rotation.z=U*.57,a(M,Bn,U*.062,.045,.246*Z,.062,.01,.006).rotation.z=U*.27;a(M,lt,U*.159,-.068,.208,.019,.114,.013)}let p=0,w=0,h=0,S=0,A=0,L=0,b=0,s=0,r=!1,x=1,E=0,u=0;const m=[-1,1].map(U=>{const Z=a(e,It,.015,.158,.46*U,.17,.079,.09);Z.rotation.y=.2,a(Z,Kt,0,-.063,0,.178,.02,.094),a(Z,On,0,-.041,0,.176,.007,.093);for(const Fe of[.01,.058])a(Z,ei,Fe,.077,0,.011,.009,.083);a(Z,lt,.12,-.008,0,.059,.057,.082);const oe=f(Kt,.113,.078),he=f(It,.084,.052),Re=a(e,lt,0,0,0,.035,.085,.075),Be=f(Fn,.094,.069),Ne=f(On,.076,.074),Ie=f(Kt,.071,.041),z=f(lt,.054,.045),K=a(e,It,0,0,0,.046,.079,.051),de=a(e,Kt,0,0,0,.08,.078,.079),be=a(e,Fn,0,0,0,.107,.101,.119);a(be,lt,0,.087,0,.11,.017,.122),a(be,It,0,0,.117,.074,.047,.008),a(be,Bn,0,0,.126,.028,.028,.005).rotation.z=.785,a(Re,It,.034,0,0,.009,.052,.051);for(const Fe of[-.047,-.015,.017])a(K,ei,0,Fe,.052,.043,.011,.005);const ve=a(e,lt,0,0,0,.021,.046,.019);return(Fe,at,y,je)=>{const ye=new _t(0,.18,.46*U),Te=ye.clone().sub(Fe),ue=new _t(1,0,U*.16);ue.addScaledVector(Te,-ue.dot(Te)/Te.lengthSq()).normalize();const Xe=Fe.clone().lerp(ye,.5).addScaledVector(ue,Math.sqrt(Math.max(.01,.421**2-Te.lengthSq()/4)));Xe.lerp(new _t(.13*U,.19,-.11+.12*U),u),ye.lerp(new _t(.11*U,.17,.59),u),Z.position.set(.015,.158,.46*U).lerp(new _t(.11*U,.17,.59),u),Z.rotation.y=.2+u*1.3,de.position.copy(Xe),be.position.copy(at),oe(Fe,Xe),he(Xe,ye),Re.position.copy(Xe),Re.position.x+=.072;const fe=.24*w+.25*A-.28*U*je+.1*U*L-.14*p,Pe=Math.max(h,S),Ze=new _t(U*(.28-.13*Pe),-.14+fe-.22*Pe,.14*U+.12*p),Ce=new _t(.23*U-.35*U*Pe,-.16+fe+.22*h,-.13-.16*Pe),T=at.clone().add(Ze.setLength(.36)),l=T.clone().add(Ce.setLength(.305));U===1&&(T.lerp(new _t(.59,.46,.24),y),l.lerp(new _t(.32,.122,.18),y)),T.lerp(new _t(.32*U,.31,-.42),u),l.lerp(new _t(.19*U,.155,-.76),u);const N=T.clone().lerp(l,.055);Be(at,N),Ne(N,N.clone().lerp(l,.21)),Ie(N,l),z(N.clone().lerp(l,.67),l),K.position.copy(l),K.rotation.z=U*(.69-y*.58),ve.position.copy(l).add(new _t(-U*.032,.012,-.044))}});function _(U,Z){const oe=new Yt,he=new kt(new Float32Array((U+1)*9),3);oe.setAttribute("position",he);const Re=[];for(let Ne=0;Ne<U;Ne++)for(let Ie=0;Ie<2;Ie++){const z=3*Ne+Ie;Re.push(z,z+3,z+1,z+1,z+3,z+4)}oe.setIndex(Re);const Be=o(t,oe,Z);return Be.frustumCulled=!1,Ne=>{for(let Ie=0;Ie<=U;Ie++)for(let z=0;z<3;z++)he.setXYZ(3*Ie+z,...Ne(Ie/U,z-1));he.needsUpdate=!0,oe.computeVertexNormals()}}const R=_(10,It),P=_(2,On),v=[_(10,lt),_(10,lt)],d=[_(3,lt),_(3,lt)],C=o(t,new Lt(.093,.093,.025),lt,0,.41,.205);C.rotation.z=Math.PI/4;const O=Un([[0,0,0,.84,35839],[0,0,0,.37,7864319]]),k=new Ic(1368063,.42,1.65),X=new Ca(new Yt,new Nc({color:9830399,size:.026,transparent:!0,blending:Yn,depthWrite:!1})),$=new kt(new Float32Array(72),3);X.geometry.setAttribute("position",$),X.frustumCulled=!1,n||t.add(O,k,X);let W=0;const ae=[_(10,60159),_(9,Bn),_(8,60159)];return(U,Z,oe,he,Re,Be,Ne,Ie,z,K,de,be,ve,Fe)=>{u=Fe,ve&&(p=w=h=S=A=L=b=0,x=1,r=!1),r&&!Ie&&(x=0,E=Fc.clamp(-z/10,.55,1)),r=Ie,x+=Be;const at=x/.11;A=E*at*Math.exp(1-at);const y=1-Math.exp(-Be*13),je=Math.abs(Math.sin((K-s)*.5))*2/Math.max(.001,Be);s=K,h+=((Ie&&!ve?Math.min(1,je/5):0)-h)*y,w+=(Ne-w)*y,p+=(oe-p)*y,S+=(Re-S)*y,b+=(he-b)*(1-Math.exp(-Be*22)),L+=((Math.sin(U*.31)*.45+de*1.35)*(1-Ne)-L)*y;const ye=Math.abs(Z),Te=Math.max(.19*p,.28*b,.19*S,.215*A,.12*ye),ue=(1-w)*(.032*Math.sin(U*.38)+.06*be);t.position.set(-.085+Z*.155-.06*Te,.825-Te+ue,-.07*p-.05*A+.05*Z),t.rotation.z=-Z*.44-.11-.42*b+.17*L,t.rotation.x=-.14-.32*S-.21*p-.22*A+.13*w,t.rotation.y=-.49+Z*.4-.42*h+.11*L,M.rotation.y=.49-Z*.76-.2*h,M.rotation.x=.18*p+.13*A+.22*S-.19*w,M.rotation.z=-t.rotation.z*.64,u&&(t.position.lerp(new _t(0,.39+.015*Math.sin(W*4),.19),u),t.rotation.x+=(-1.32-t.rotation.x)*u,t.rotation.y*=1-u,t.rotation.z*=1-u,M.rotation.set(.09,.08,0)),t.updateMatrix();for(const[Ce,T]of m.entries()){const l=2*Ce-1;T(new _t(0,0,.095*l).applyMatrix4(t.matrix),new _t(.192*l,.447,.027*l).applyMatrix4(t.matrix),b,Z)}function Xe(Ce,T){return[T*(.21+.105*Ce)-Z*Ce*.21,.47-.43*Ce+.086*Ce*Math.sin(U*.63-6*Ce+T)-T*T*.095,.174+Ce*.57-.093*T*T]}R(Xe);for(let Ce=0;Ce<2;Ce++){let T=function(N,H){const[Y,V,Ee]=Xe(N,l),[ne,_e,Me]=Xe(N,0);return[ne+(Y-ne)*H,_e+(V-_e)*H+.004,Me+(Ee-Me)*H+.009]};const l=2*Ce-1;v[Ce]((N,H)=>T(N,.898+H*.032)),d[Ce]((N,H)=>T(.25+.27*N+H*.026,.52*(1-N)))}P((Ce,T)=>Xe(1+.085*Ce,T)),W+=Be;const fe=1+.26*w+.18*p+.09*Math.sin(W*14)+.05*Math.sin(W*23),Pe=-.29-Z*.24+.09*Math.sin(W*7),Ze=M.position.clone().add(new _t(0,.22,0).applyQuaternion(M.quaternion));O.position.copy(Ze).add(new _t(Pe*.5,.29*fe,.37)),O.material.uniforms.strength.value=1.27*fe,k.position.copy(Ze).add(new _t(0,.13,.2)),k.intensity=.48*fe;for(let Ce=0;Ce<$.count;Ce++){const T=(W*1.24+Ce*.618)%1;$.setXYZ(Ce,Ze.x+T*(Pe+.22*Math.sin(Ce*59)),Ze.y+T*(.55*fe+.22*Math.sin(Ce*47)),Ze.z+T*(.94+.23*Math.sin(73*Ce)))}$.needsUpdate=!0,ae.forEach((Ce,T)=>Ce((l,N)=>{const H=T-1,Y=l*(T===0?1.18:T===1?.91:.79),V=(1-l)*(.108+.022*Math.sin(W*14-l*8+H));return[Ze.x+H*(.043+.055*Y)+N*V+Y*(Pe+.09*Math.sin(W*9-Y*6+H)),Ze.y+.49*fe*Math.sin(Y*1.78)+.084*Y*Math.sin(W*13-10*Y+H)+N*V*.53,Ze.z+Y*.73+.04*H]}))}}function eh(e){document.body.style.background="radial-gradient(circle at 28% 19%, #fffbd1 0 3.6vh,#ffdd8377 4vh, transparent 24%),linear-gradient(#59b9e6,#ffbb92 19%,#ffebc3 33%,#53cace 49%)",e.fog=new vi(16770221,.014);const n=ft.left-4,t=ft.right+4,i=[],o=new Lt,a=new dn(1),c=new wo(1,1,6),f=new Gt(.7,1,1,7),M=new Pa(3.7,.65,5,16,Math.PI),p=new Map,w=new Yt;w.setAttribute("position",new zn([0,0,0,1.6,.35,.6,1.6,.8,0,0,0,0,1.6,.8,0,1.6,.35,-.6,1.6,.35,.6,3.5,-.6,0,1.6,.8,0,1.6,.8,0,3.5,-.6,0,1.6,.35,-.6],3)),w.computeVertexNormals();function h(m,_,R,P,v,d,C,O){const k=new Dn;return k.position.set(R,P,-v),k.scale.set(d,C,O),k.userData.color=_,p.has(m)||p.set(m,[]),p.get(m).push(k),k}const S=15313746,A=16767618,L=1741955;function b(m,_,R,P){const v=m<0?1:-1;for(let d=0;d<5;d++)h(f,9130293,m+v*d*P*.27,_+(d+.4)*P,R,.22*P,1.2*P,.22*P).rotation.z=-v*.26;for(let d=0;d<9;d++)h(w,[2389831,7776296,4494403][d%3],m+v*1.24*P,_+4.8*P,R,P,P,P).rotation.set(0,d*2.4+R,d%2?.32:-.14,"YXZ")}const s=new Gt(.76,1,1,10);function r(m,_,R){h(s,S,m,R*.5-1,_,1.55,R+2,1.55);for(const[v,d,C]of[[.35,1.13,L],[1.34,1.02,4490869],[R-1.46,.9,9924163],[R-1.16,.94,A],[R-.62,1,S],[R-.23,1.08,A]])h(f,C,m,v,_,1.55*d,.48,1.55*d);h(o,A,m,R+.1,_,3.4,.38,3.4),h(o,S,m,R+.45,_,2.6,.42,2.6),h(c,16764530,m,R+1.14,_,.8,1.15,.8),h(a,8388579,m,R+1.94,_,.39,.57,.39),i.push([m,R+1.94,-_+.48,4,4587484]);for(let v=0;v<10;v++){const d=v*Math.PI*.2;h(o,16768907,m+Math.sin(d)*1.27,R-1.48,_+1.27*Math.cos(d),.19,.19,.19).rotation.z=.78}}function x(m,_,R,P){for(let v=0;v<7;v++){const d=R+v*.48;h(a,v%2?3764539:8496690,m,_,d,.65,.34+.14*Math.sin(d),.55);const C=2+Math.floor((1+Math.sin(d*13))*4);for(let O=0;O<C;O++)h(w,O%2?7445037:3175240,m+P*.27,_-.28*O,d+.07*Math.sin(O),.17,.18,.24).rotation.set(0,O%2?1.06:-1.06,-1.13,"YXZ");v%3===0&&h(a,16737325,m+P*.52,_+.13,d,.18,.18,.2)}}function E(m,_){for(let R=0;R<5;R++){const P=_+R*9;if(h(s,S,m,2,P,1.65,6,1.54),h(f,L,m,.55,P,1.8,1.45,1.8),h(f,9984300,m,4.42,P,1.65,.34,1.65),h(o,A,m,5,P,3.4,.65,2.8),R<4){const v=m<0?1:-1;x(m+v*1.34,9.88,P+.3,v);for(let d=0;d<=10;d++){const C=Math.PI*d/10,O=h(o,d===5?A:d%2?14194516:15907948,m+v*.43,5+3.76*Math.sin(C),P+4.5+3.76*Math.cos(C),1.19,d===5?1.32:.85,1.04);O.rotation.x=Math.PI/2-C}for(let d=0;d<5;d++)h(o,11630404,m+v*1.32,9.15,P+.85+1.8*d,.11,.43,.45).rotation.x=.785;h(M,S,m,5,P+4.5,1,1,1.5).rotation.y=Math.PI/2,h(o,A,m,9,P+4.5,2.6,1.3,9.1),h(o,11366727,m,9.67,P+4.5,3,.25,9.1)}}for(let R=0;R<4;R++)h(o,R%2?A:S,m,5+R*2,_,5-R*.7,10-R*1.5,5-R*.7);h(o,L,m,8,_-2.54,1.6,1.6,.2).rotation.z=Math.PI/4;for(let R=0;R<12;R++){const P=R*Math.PI/6;h(o,A,m+1.61*Math.cos(P),8+1.61*Math.sin(P),_-2.62,R%3?.46:.88,.15,.19).rotation.z=P}h(o,A,m,8,_-2.7,.85,.85,.14).rotation.z=.785;for(let R=0;R<6;R++)h(o,14063176,m,1+R*.45,_-5+R*.48,4.8-R*.18,.54,1.34),h(o,A,m,1.24+R*.45,_-5+R*.48,4.8-R*.18,.09,1.37);x(m,10,_-2.6,m<0?1:-1),h(o,L,m,12.4,_,.65,2,.65);for(let R=0;R<4;R++)h(o,A,m,9.8+R*1.33,_,5.3-R*.69,.27,5.3-R*.69)}for(let m=0;m<Math.ceil((pt+72)/44);m++){const _=32+m*44,R=m%2?-1:1,P=R<0?n-12:t+12;h(a,15056260,P,-1,_,12,3.7,14);for(let d=0;d<6;d++){const C=3+Math.sin(m+d)*2;h(a,10906953,P+R*d,C-2,_+d*3-5,6,6+C,6),h(a,6067260,P+R*d,C*2+2.6,_+d*3-5,6,2.3,6)}for(let d=0;d<4;d++)b(P-R*(7+d%2),1.4,_+d*4-7,.95+.34*Math.sin(d+m));const v=P+R*4;for(let d=0;d<4;d++){const C=10-d*1.8;h(o,12750932,v,8+d*1.6,_,C,1.55,C),h(o,A,v,8.8+d*1.6,_,C+.5,.25,C+.5)}for(const d of[-1,0,1]){const C=v+R*d*2.8,O=d?3.5:6.8;h(s,S,C,13+O*.5,_,1.24,O,1.24),h(o,A,C,13+O,_,2.3,.45,2.3),h(c,12023605,C,14.65+O,_,1.38,3,1.38),h(a,9498061,C,16.23+O,_,.24,.43,.24)}for(let d=0;d<20;d++){const C=_-12+1.27*d,O=.63+.37*Math.cos(d*19+m),k=P-R*(8+Math.sin(d*17));h(a,d%3?10054983:5921345,k,.55,C,O*1.8,O*2,O*1.72).rotation.z=.35*Math.sin(d),h(a,d%2?4420398:8430902,k,1.1+O*1.26,C,O*1.58,O,O*1.6),d%3===0&&h(w,3773777,k,1.6,C,.72,.67,.78).rotation.set(.13,d,-.66)}m%3===0&&E(n-3,_-8),m%4===2&&E(t+3,_);for(let d=0;d<3;d++)h(c,10257487,P+R*(11+d*8),0,_+15*d,24,38+11*Math.sin(m+d),19).rotation.z=.24*R}b(n-3,0,17,1.15);for(let m=0;m<12;m++){const _=m*2.4,R=n-3+Math.sin(_)*1.66,P=17+Math.cos(_)*1.33;h(a,9726013,R,.08,P,.87,.67,.75),h(a,m%2?4812592:7838003,R,.57,P,.78,.55,.75),h(w,5477172,R,.55,P,.52,.55,.6).rotation.set(.25,_,.48),m%3===0&&h(a,16737849,R,1.03,P,.19,.21,.25)}h(a,S,n-4,-1.3,17,4.5,2.1,4);for(let m=0;m<Math.ceil((pt+60)/81);m++){const _=33+m*81;r(n,_,11+3*Math.sin(m*17)),r(t,_+14,14+3*Math.cos(m*12));for(let R=0;R<7;R++){const P=n-5-R*1.35;h(a,9797963,P,1,_+26+R,3.4,6+R*1.55+Math.sin(R*4),4.2).rotation.z=.22+.17*Math.sin(R),h(a,6715186,P-2.4,6+R*1.24+Math.sin(R*4),_+26+R,3.7,1.2+Math.sin(R)*.44,4.2)}for(let R=0;R<13;R++){if(m===1||m===4)continue;const P=R/12,v=11+3*Math.sin(m*17)+(3+3*Math.cos(m*12)-3*Math.sin(m*17))*P-8*P*(1-P),d=n+(t-n)*P,C=Math.hypot(t-n,14);h(o,11832146,d,v,_+14*P,C/12+.05,.065,.065).rotation.set(0,Math.atan2(14,t-n),((2*P-1)*8+3+3*Math.cos(m*12)-3*Math.sin(m*17))/C,"YXZ"),R%3===0&&(h(a,16765542,d,v-.35,_+14*P,.23,.47,.23),i.push([d,v-.35,-_-14*P+.29,3.3,16755517]))}}e.add(Un(i,1.16));const u=new Nt({flatShading:!0,side:st});for(const[m,_]of p){const R=new Ln(m,u,_.length);_.forEach((P,v)=>{P.updateMatrix(),R.setMatrixAt(v,P.matrix),R.setColorAt(v,new ke(P.userData.color))}),e.add(R)}}function th(e){const i=new fn(Qn.width,Qn.length,32,64);i.rotateX(-Math.PI/2);const o=new ke,a=new kt(new Float32Array(i.attributes.position.count*3),3);for(let b=0;b<a.count;b++){const s=Math.abs(i.attributes.position.getX(b)),r=Qn.length/2-i.attributes.position.getZ(b),x=(r+s*.8)%2.5,E=s<1.23&&x<.68&&r>.8;o.set(E||r>7.75?16774350:s>1.55?16736548:s>1.37?16762178:1390680),a.setXYZ(b,o.r,o.g,o.b)}i.setAttribute("color",a);const c=new bt({vertexColors:!0,side:st}),f=Array.from({length:2},()=>{const b=new Ye(i.clone(),c);return b.frustumCulled=!1,e.add(b),b}),M=new vt;e.add(M);const p=[2569038,4215402,3425372,16755253,16772516].map(b=>new Nt({color:b,flatShading:!0})),w=new Lt;function h(b,s,r,x,E,u,m){const _=new Ye(w,p[m]);return _.position.set(b,s,r),_.scale.set(x,E,u),M.add(_),_}const S=ft.right-ft.left+8,A=(ft.left+ft.right)/2;h(A,3,0,S,10,Oi.depth,0);for(let b=0;b<11;b++){const s=A+(b-5)*S/11;h(s,3.75,1.5,S/11-.1,8,.32,1+b%2),h(s,8.15,0,S/11-.05,.7,3.5,1),h(s,7.75,1.71,S/11-.04,.18,.14,3),b%2===0&&(h(s,4.8,1.72,.68,.68,.14,3).rotation.z=Math.PI/4)}const L=new vt;M.add(L),M.scale.y=Oi.height/8.5;for(const b of[-1,1])for(const s of[5.9,6.95]){const r=h(b*.57,s,1.93,1.56,.27,.15,4);r.rotation.z=-b*.64,L.add(r)}return b=>{const s=$i(b-10);M.visible=!!s&&s.d<=pt&&s.d-b<108,s&&(M.position.z=-s.d,L.position.x=s.x);const r=Bi(b-18);for(let x=0;x<f.length;x++){const E=Bi(r.lip+x*Qn.spacing),u=f[x];if(u.visible=E.lip<=pt,u.userData.lip===E.lip)continue;u.userData.lip=E.lip,u.position.set(E.x,0,-E.lip+Qn.length/2);const m=u.geometry.attributes.position;for(let _=0;_<m.count;_++){const R=E.x+m.getX(_),P=-u.position.z-m.getZ(_);m.setY(_,it(R,P)+Co(R,P,E)+.025)}m.needsUpdate=!0}}}function nh(){const e=new vt,n=[[-.59,.083],[-.47,.131],[-.39,.195],[-.35,.223],[-.27,.265],[-.235,.282],[-.1,.33],[.05,.36],[.095,.36],[.21,.35],[.245,.34],[.36,.3],[.5,.218],[.61,.111],[.65,.026]],t=new Yt,i=[],o=[],a=[],c=24;n.forEach(([w,h],S)=>{for(let A=0;A<c;A++){const L=A*Math.PI*2/c,b=Math.sin(L);i.push(w,h*b,h*.73*Math.cos(L));const s=S===3||S===4||S===8||S===9,r=S===2||S===5||S===7||S===10,x=new ke(s?16775369:r?8924710:b>.56?15284767:16744727);if(x.lerp(new ke(16768375),Math.max(0,-b)*.87),o.push(x.r,x.g,x.b),S){const E=S*c+A,u=S*c+(A+1)%c;a.push(E-c,E,u,u,u-c,E-c)}}}),t.setAttribute("position",new zn(i,3)),t.setAttribute("color",new zn(o,3)),t.setIndex(a),t.computeVertexNormals(),e.add(new Ye(t,new Nt({vertexColors:!0,roughness:.52})));const f=new vt;f.name="tail",f.position.x=-.55,e.add(f);function M(w,h,S){const A=new Yt;A.setAttribute("position",new zn(h,3)),A.setIndex([0,1,2,0,2,3]),A.computeVertexNormals(),w.add(new Ye(A,new Nt({color:S,side:st,flatShading:!0})))}const p=new Cn(1,12,10);for(const w of[-1,1]){M(f,[.04,0,0,-.39,.31*w,.01,-.28,.035*w,.035,-.12,0,0],16008994),M(f,[.02,0,.01,-.39,.31*w,.01,-.23,.124*w,.042,-.11,0,.01],16758827),M(e,[.26,-.015,.22*w,-.075,-.14,.44*w,.01,-.218,.34*w,.18,-.155,.21*w],16755234);for(const[h,S,A]of[[16772497,.088,.159],[1255233,.067,.186],[16777215,.021,.22]]){const L=new Ye(p,new bt({color:h}));L.scale.set(S,S,S*.65),L.position.set(.442+(S<.03?.024:0),.058+(S<.03?.027:0),w*A),e.add(L)}}return M(e,[.23,.31,0,-.11,.506,0,-.36,.34,.018,-.28,.2,0],16012059),M(e,[.2,.338,0,-.11,.506,0,-.32,.369,.018,-.1,.407,.018],16763706),M(e,[0,-.32,0,-.24,-.436,0,-.3,-.26,0,-.16,-.22,0],15290656),e}function ih(e){const n=new vt,t=nh(),i=new vt,o=new vt,a=new vt,c=new vt,f={jellyfish:Vp(),debris:c,buoy:n,fish:t,rock:i,log:o,coconut:a};function M(s,r,x,E,u,m=0){const _=new Ye(r,new Nt({color:x,flatShading:!0}));return _.position.set(E,u,m),s.add(_),_}const p=16729878,w=16774607;M(n,new Gt(.42,.59,.75,12),p,0,.23),M(n,new Gt(.27,.42,.45,12),w,0,.82),M(n,new Gt(.19,.27,.36,12),p,0,1.22),M(n,new Cn(.18,10,6),16768322,0,1.5);for(let s=-1;s<=1;s++)M(c,new Lt(2.5+s*.24,.26,.39),s?6894118:12875065,0,.2,s*.43).rotation.z=.12*s,M(c,new Lt(.2,1.3-s*.3,.18),4596272,s*.8,.65).rotation.z=-.37;M(c,new Lt(1.65,.25,.18),16736808,0,.97,.18).rotation.z=-.21,M(i,new dn(1.44),4473958,0,.68).scale.y=1.14,M(i,new dn(.77),6907005,-.98,.12),M(i,new dn(.68),5854326,.93,.22),M(o,new Gt(.33,.36,2.95,10),9586985,0,.27).rotation.z=Math.PI/2;for(const s of[-1,1])M(o,new Gt(.3,.3,.05,10),16759923,s*1.48,.27).rotation.z=Math.PI/2,M(o,new Gt(.355,.36,.14,10),4794917,s*.87,.27).rotation.z=Math.PI/2;M(o,new Gt(.1,.19,.45,7),7354404,.35,.65).rotation.z=-.55,M(a,new dn(.5),12151842,0,.25);for(let s=-1;s<=1;s++)M(a,new Cn(.07,6,5),4333866,s*.13,.47,.35);const h=Array.from({length:12},()=>new vt);e.add(...h);const S=new Ln(new Cn(1,8,5),new bt({color:12255225,transparent:!0,opacity:.7}),100),A=new Dn;A.scale.set(.09,.07,.65),S.frustumCulled=!1,e.add(S);const L=new vt;e.add(L);const b=Array.from({length:28},()=>M(L,new ya(.11),13303807,0,0));return(s,r,x)=>{for(let E=Math.max(0,s.next-2);E<Math.max(0,s.next-2)+h.length;E++){const u=Gi(E,r,it),m=h[E%h.length];if(m.name!==u.kind&&(m.clear().add(f[u.kind].clone()),m.name=u.kind),m.scale.y=u.kind==="jellyfish"?1+.11*Math.sin(u.phase*12):1,m.position.set(u.x,u.base+(u.kind==="fish"?.36:0),-u.d),m.rotation.z=u.kind==="fish"?-u.phase*.87:u.kind==="log"?Math.atan((it(u.x+1.3,u.d)-it(u.x-1.3,u.d))/2.6):0,u.kind==="fish"){const _=m.getObjectByName("tail");_.rotation.y=.58*Math.sin(u.phase*16),m.rotation.y=.14*Math.sin(u.phase*16-.8)}else m.rotation.y=0;m.visible=u.d<=pt&&!u.hidden&&u.d-r<102&&u.d-r>-9}for(let E=0;E<100;E++){const u=E%2?ft.left:ft.right,m=(Math.floor(r/2)+Math.floor(E/2)-5)*2;A.position.set(u,it(u,m)+.055,-m),A.rotation.x=Math.atan(it(u,m+.5)-it(u,m-.5)),A.updateMatrix(),S.setMatrixAt(E,A.matrix)}if(S.instanceMatrix.needsUpdate=!0,L.visible=s.impact>0,L.visible){const E=.5-s.impact;L.position.set(s.origin.x,s.origin.y,-s.origin.d),b.forEach((u,m)=>{const _=E*(3+m%6);u.position.set(Math.cos(m*2.4)*_,(6+m%7)*E-15*E*E,Math.sin(m*2.4)*_),u.scale.setScalar(s.impact*2)}),x.position.x+=.15*s.impact*Math.sin(79*E),x.position.y+=.09*s.impact*Math.sin(103*E)}}}function ah(){const t=new fn(1,1,48,220),i=t.attributes.position,o=new kt(new Float32Array(i.count*3),3);t.setAttribute("color",o);const a=new Ye(t,new bt({vertexColors:!0,side:st,transparent:!0,depthWrite:!1}));a.frustumCulled=!1;const c=new ke(24973),f=new ke(319185),M=new ke(15925247),p=new ke;let w=NaN;function h(S,A,L){const b=Pn(A)-S;a.material.opacity=$t((b-3.6)/2.8)*$t((8-L)/3),a.visible=a.material.opacity>0;const s=Math.floor(A*2)*.5-12;if(!(!a.visible||s===w)){w=s,a.position.z=-s;for(let r=0;r<=220;r++){const x=s+r*.5,E=Pn(x),u=it(E,x),m=$t(.6+.68*Math.cos((x-9)*.067)),_=m*m*(3-2*m);for(let R=0;R<=48;R++){const P=R/48,v=r*49+R,d=_*P*(3.64+.14*Math.sin(x*.42)),C=7.6+.42*Math.sin(x*.29),O=Math.sin(11.4*x+43*R)*.5+.5,k=$t((P-.925)*10+O*.44),X=E-C*(1-Math.cos(d)),$=u-.07+6.1*Math.sin(d)+_*(.28*Math.sin(x*.6+P*5)*P+k*(O-.6));i.setXYZ(v,X,$,-r*.5);const W=Math.sin(x*1.7+d*2+Math.sin(x*.62+d)*3);p.copy(c).lerp(f,$t(.86-.71*Math.sin(P*Math.PI)+.12*W+.07*O)),p.lerp(M,Math.max(k,$t(1-P*10)*.74)),o.setXYZ(v,p.r,p.g,p.b)}}i.needsUpdate=o.needsUpdate=!0}}return{mesh:a,update:h}}function hi(e,n,t=Bi(n)){return t.lip>pt?0:Co(e,n,t)}function Wn(e,n){return it(e,n)+hi(e,n)}const Mt=new Oc,an=new ri(57,1,.08,300),rh=ih(Mt),oh=th(Mt),Hi=new yp({antialias:!0,alpha:!0});document.body.append(Hi.domElement);function zo(){Hi.setPixelRatio(Math.min(devicePixelRatio,1.6)),Hi.setSize(innerWidth,innerHeight),an.aspect=innerWidth/innerHeight,an.updateProjectionMatrix()}onresize=zo;zo();Mt.fog=new vi(16770244,.018);const sh=zt||mn?null:Hp(Mt),ch=zt?kp(Mt):null,lh=mn?zp(Mt):null,fh=At?Wp(Mt):null;Qt&&eh(Mt);const Wo=new Bc(zt?11324159:16770222,2.4);Wo.position.set(-7,9,2);Mt.add(Wo,new Gc(zt?12099583:16774655,7850990,1.8));const $n=new fn(110,130,220,260);$n.rotateX(-Math.PI/2);$n.translate(0,0,-47);const Wt=$n.attributes.position,Li=new kt(new Float32Array(Wt.count*3),3);$n.setAttribute("color",Li);const si=zt||mn||Qt||At?jp(Mt):null,Xo=new Ye($n,si?.material??new bt({vertexColors:!0,side:st}));Mt.add(Xo);const Ra=ah();Mt.add(Ra.mesh);const dh=new ke(Qt?294545:418952),uh=new ke(56012),da=new ke(16449517),Sn=new ke;let Gn=NaN;function ph(e){if(Gn===Math.floor(e*2)/2)return;const n=Gn;Gn=Math.floor(e*2)/2,Xo.position.z=-Gn;const t=$n.parameters.widthSegments+1,i=(Gn-n)*2*t;let o=Wt.count;if(i>0&&i<Wt.count){Li.array.copyWithin(i*3,0,(Wt.count-i)*3);for(let a=Wt.count-1;a>=i;a--)Wt.setY(a,Wt.getY(a-i));o=i}for(let a=0;a<o;a++){const c=Wt.getX(a),f=Gn-Wt.getZ(a),M=it(c,f);if(Wt.setY(a,M),si)continue;const p=Math.sin(c*43.1+f*83.3)*43258.545,w=p-Math.floor(p),h=Math.abs(c-Pn(f)+.28*Math.sin(f*2)),S=Math.sin(f*2+c*.45+Math.sin(c+f*.3)*2);Sn.copy(dh).lerp(uh,$t(.14+M*.137+.06*S+.06*w)),h<.25+w*.95?Sn.lerp(da,.65+.35*w):w>.977&&S>.48?Sn.lerp(da,.54):S>.8&&Sn.lerp(da,.07*w),Li.setXYZ(a,Sn.r,Sn.g,Sn.b)}Li.needsUpdate=Wt.needsUpdate=!0}function hh(e,n,t,i,o,a,c,f){const M=new Ye(new Cn(1,12,8),new Nt({color:n,flatShading:!0}));return M.scale.set(a,c,f),M.position.set(t,i,o),e.add(M),M}function Yo(e){const n=new vt,t=new vt,i=new vt;Mt.add(t),t.add(i),i.add(n),i.position.y=.72,n.position.y=-.72,Zp(n);const o=Jp(n,e),a=new cn,c=new Ki,f=new bt({color:9633791,transparent:!0,opacity:.35,depthWrite:!1});e&&t.traverse(p=>{p instanceof Ye&&(p.material=f)});let M=-1;return(p,w,h,S,A=0)=>{if(t.visible=!!p,!p){M=-1;return}e&&f.color.set("hit"in p&&p.hit?16748896:9633791);const L=p.heading;t.position.set(p.x,p.y+.095,-p.d);const b=Wn(p.x+.5,p.d)-Wn(p.x-.5,p.d),s=it(p.x,p.d+.5)-it(p.x,p.d-.5)+hi(p.x,p.d+.5,Bi(p.d))-hi(p.x,p.d-.5),r=p.air?Fp(p.y-Wn(p.x,p.d)):0,x=Math.atan(b*Math.sin(L)+s*Math.cos(L)),E=Math.atan(b*Math.cos(L)-s*Math.sin(L)),u=r*Math.sin(h.pitch/2)**2,m=Math.atan(p.vY/p.speed)*.64;c.set(x+(m-x)*r,-L,E*(1-r),"YXZ"),a.setFromEuler(c),t.quaternion.slerp(a,p.d<M||M<0?1:1-Math.exp(-w*22)),i.position.y=.72+(p.tilt?.72*Math.abs(Math.sin(h.pitch)):0),i.quaternion.copy(S),o(p.d,p.lean*(1-r*.8),p.charge,h.grab,u,w,r,p.air,p.vY,h.yaw,E,x,M<0||p.d<M,A),M=p.d}}const mh=Yo(!1),_h=Yo(!0),qo=new vt;Mt.add(qo);for(let e=ft.left;e<=ft.right;e++)for(let n=0;n<2;n++){const t=new Ye(new Lt(1.02,.07,.51),new bt({color:(e+n)%2?16777215:1515586})),i=pt+n*.5;t.position.set(e,Wn(e,i)+.09,-i),t.rotation.z=Math.atan(Wn(e+.5,i)-Wn(e-.5,i)),qo.add(t)}const bi=Array.from({length:96},()=>hh(Mt,15400959,0,0,0,.1,.035,.39));let wi=-1,gh=0,ti=0,En=NaN;function Ia(e,n,t,i,o,a,c=0,f=0){ph(e.d),si?.update(e.x,e.y,e.d,e.heading,e.air||hi(e.x,e.d)>0,n),sh?.(n,e.d),ch?.(n,e.d),lh?.(n,e.d,e.x,e.y),fh?.(n,e.d),si?Ra.mesh.visible=!1:Ra.update(e.x,e.d,e.y);const M=e.heading;if(mh(e,n,t,i,c),_h(a?.state??null,n,a?.pose??t,a?.rotation??i),!c&&e.d<wi&&(En=NaN,wi=-1,ti=0,bi.forEach(w=>w.visible=!1)),!si&&!e.air&&!hi(e.x,e.d)&&e.d-wi>.16){for(const w of[-1,1]){const h=bi[gh++%bi.length];h.visible=!0,h.userData={x:e.x-.77*Math.sin(M),d:e.d-.77*Math.cos(M),side:w,h:M}}wi=e.d}for(const w of bi){const{x:h,d:S,side:A,h:L}=w.userData,b=e.d-S;if(!S||b>10){w.visible=!1;continue}const s=h+A*(.18+b*.12+.061*Math.sin(S*12));w.position.set(s,it(s,S)+.05,-S),w.rotation.y=-L,w.scale.z=Qt?.19:.39,w.scale.x=(Qt?.045:.13)*(1-b/11)}if(ti+=(M-ti)*(1-Math.exp(-n*4)),Number.isFinite(En)||(En=e.y),En+=(e.y-En)*(1-Math.exp(-n*12)),an.position.set(e.x-ti*1.2,En*.89+3.05,-e.d+6.4),c){const w=it(e.x+.5,e.d)>it(e.x-.5,e.d)?-1:1;an.position.lerp(new ze(e.x+w*3.25,e.y+2.35,-e.d+2.45),c)}const p=an.aspect>1.25;f&&an.position.lerp(new ze(e.x-2.6,e.y+2.15,-e.d+3.9),f),an.lookAt(e.x-ti*.52*(1-c)+f*(p?2.65:0),En*.89+1.26+c*(.11*e.y-1.12)+f*(.11*e.y-.48),-e.d-4.2*(1-c)+f*4.2),oh(e.d),rh(o,e.d,an),Hi.render(Mt,an)}let gt=Bo();const Ci=document.querySelector("#warning");let He=Da();const vh=document.querySelector("#total"),Mh=document.querySelector("#combo"),oo=document.querySelector("#trick");let j=Do(),mi=performance.now(),ai=0;const _i=new cn;let Vi=Ho(),gi=Go(),Di={...j};const Et=new Set,Ko=kc+"-"+pt,Sh=document.querySelector("#race"),Tt=document.getElementById("summary"),$o=document.querySelector("progress");$o.max=pt;let ki=yo("ghost"),xt=!1,Na=!0,Jt,un,rn=jo();const ln=document.getElementById("count"),Fa=document.getElementById("points"),Oa=document.getElementById("hud"),Eh=yo("popups");let on=new URLSearchParams(location.search).has("ride")?3:0,ba=0,ci=!1,Ba=0,Ga=0,zi=1,Zo=0,Wi=0;const so=new cn;function xh(){dt?.resting(),dt?.cue("wall"),xt=!0,Ha("Respawn",ka),Zo=performance.now(),Tt.insertAdjacentHTML("afterbegin",'<div id="returnTimer">Menu in <span>5</span></div>'),Wi=window.setTimeout(()=>location.replace("./"),5e3)}function Th(e){const n=performance.now()-Zo,t=Math.max(0,5e3-n),i=document.querySelector("#returnTimer span");i.textContent=String(Math.ceil(t/1e3)),i.style.setProperty("--left",t/50+"%");const o=Math.min(1,n/640),a=o*o*(3-2*o),c=j.d-1.7*a,f=j.y+(it(j.x,c)-j.y)*a+.035*Math.sin(n*.005)*a,M={...j,d:c,y:f,air:!1,heading:j.heading*(1-a),vY:0,lean:0,charge:0,tilt:0};so.copy(_i).slerp(new cn,a),Ia(M,e,{grab:0,pitch:0,yaw:0},so,gt,void 0,a)}function ua(e,n,t){e.getAnimations().forEach(o=>o.cancel()),e.innerHTML=n;const i=e.animate([{opacity:.8,transform:"translate(-50%,-45%) scale(.68)"},{opacity:1,transform:"translate(-50%,-50%) scale(1.12)",offset:.14},{opacity:1,transform:"translate(-50%,-50%) scale(1)",offset:.32},{opacity:1,transform:"translate(-50%,-54%) scale(1)",offset:.74},{opacity:e===ln?1:0,transform:e===ln?"translate(-50%,-50%) scale(.94)":"translate(-50%,-70%) scale(.9)"}],t);i.onfinish=()=>{(e!==ln||!on)&&(e.textContent="")}}function Ha(e,n,t,i=""){Et.clear(),ln.textContent=Fa.textContent="",Oa.hidden=!0;const o='<button class="cta">'+e+'</button><a class="soft" href="./">Back to menu</a>';Tt.classList.toggle("wall-actions",!t),Tt.setAttribute("aria-label",t||"Wall hit"),Tt.innerHTML=t?'<div class="panel"><small>Afterwave　 /　 '+Math.floor(Math.min(j.d,pt))+" m</small><h2>"+t+"</h2>"+i+'<div class="row">'+o+"</div></div>":o,Tt.classList.toggle("results",!!hn),Tt.hidden=!!hn;const a=Tt.querySelector("button");a.onclick=n,hn||a.focus()}function Va(){xt||(ci=!ci,ci?(dt?.resting(),Ha("Resume",Va,"Paused",Vc())):(dt?.racing(),Tt.hidden=!0,Tt.replaceChildren(),Oa.hidden=!1,mi=performance.now(),on&&(ln.textContent=String(Math.ceil(on)))))}document.getElementById("pause").onclick=()=>{document.getElementById("pause").blur(),Va()};function jo(){return{frames:[Po(j,Vo(He),new cn,0,!1)],score:0}}function Ah(){const e=gi.sample(1);rn.frames.push(Po(j,e,Vi.sample(1,e,_i),He.total,gt.impact>0))}let hn,nn=0;const Qo=new cn;function Rh(e){if(!hn)return;const n=hn;nn+=e;const t=n.speed;n.air||(n.speed*=Math.exp(-e*.64),n.heading*=Math.exp(-e*2.7));const i=$t(Math.sin(n.heading)*t,-5.5,Zt.lateralLimit);n.x=$t(n.x+e*i,ft.left,ft.right),n.d+=e*Math.sqrt(Math.max(0,t*t-i*i));const o=it(n.x,n.d);n.air&&(n.y+=e*(n.vY-.5*Zt.gravity*e),n.vY-=Zt.gravity*e,n.y<=o&&(n.air=!1,dt?.cue("land",n.vY))),n.air||(n.y=o+.04*Math.sin(nn*2.4)*(1-Math.exp(-nn))),n.lean+=(.19*Math.sin(nn*2.2)-n.lean)*(1-Math.exp(-e*4)),n.charge*=Math.exp(-e*6),gt.impact=Math.max(0,gt.impact-e),_i.slerp(Qo,1-Math.exp(-e*5));const a=gi.sample(1);a.grab*=Math.exp(-nn*6),a.pitch*=Math.exp(-nn*5);const c=$t(nn/2.4);Ia(n,e,a,_i,gt,void 0,0,c*c*(3-2*c)),nn>=1.1&&Tt.hidden&&(Tt.hidden=!1,Tt.querySelector("button").focus({preventScroll:!0}))}function bh(){xt=!0,hn={...j},nn=0,Qo.setFromAxisAngle({x:0,y:1,z:0},j.stance*Math.PI/180),rn.score=He.total;const e=!Jt||rn.score>Jt.score;dt?.resting(),dt?.cue(e?"record":"finish"),e&&(un=rn,Lo(Ko,rn).then(t=>{t&&(!un||t.score>un.score)&&(un=t)}).catch(()=>{Na=!1}));const n=(t,i)=>'<div class="line">'+t+"<b>"+i+"</b></div>";Ha("Retry",ka,e?"New personal best":"Finish",n("Style",rn.score.toLocaleString()+" points")+n("Time",((rn.frames.length-1)*Zt.step).toFixed(2)+" s")+n("Highest combo","×"+zi)+n("Tricks landed",Ga)+n("Obstacles hit",Ba)+n("Previous best",Jt?Jt.score.toLocaleString():"—")+'<p><a href="./?meters='+pt+'#tracks">Choose track →</a></p>')}function ka(){ba=0,dt?.resting(),hn=void 0,Tt.classList.remove("results"),clearTimeout(Wi),Wi=0,j=Do(),gt=Bo(),Et.clear(),Ba=Ga=0,zi=1,on=3,mi=performance.now(),Oa.hidden=!1,ln.textContent=Fa.textContent="",Jt=un,xt=!1,ai=0,Tt.hidden=!0,Tt.replaceChildren(),He=Da(),Vi=Ho(),gi=Go(),Di={...j},rn=jo()}onkeydown=e=>{if(!e.repeat){if(e.code==="Escape"){Va();return}if(!(ci||xt)&&!(e.code==="Space"&&e.target===document.getElementById("pause"))){if(e.code==="Space"&&e.preventDefault(),e.code==="KeyG"&&(ki=!ki),e.code==="KeyR"){ka();return}j.air&&!e.repeat&&(e.code==="KeyA"||e.code==="KeyD")&&(j.queued=e.code==="KeyA"?-1:1),Et.add(e.code)}}};onkeyup=e=>{Et.delete(e.code)};onblur=()=>Et.clear();const wh=document.querySelector("#speed"),co=document.querySelector("#hint"),Ch=document.querySelector("section");function Ui(e){const n=Math.max(0,(e-mi)/1e3),t=Math.min(.1,n);if(mi=e,Wi?Th(t):hn&&Rh(t),xt||ci){requestAnimationFrame(Ui);return}const i=on>0;if(i){on=Math.max(0,on-n);const _=String(Math.ceil(on));on?ln.textContent!==_&&(dt?.cue("tick"),ua(ln,_,1e3)):(dt?.racing(),dt?.cue("go"),ua(ln,"GO!",660))}else ai+=t;const o=He.total;for(;!xt&&ai>=Zt.step;){Object.assign(Di,j);const _=j.air;if(zc(j,{turn:Number(Et.has("KeyD"))-Number(Et.has("KeyA")),pump:Et.has("ShiftLeft")||Et.has("ShiftRight"),jump:Et.has("Space")}),Np(j)){xh(),requestAnimationFrame(Ui);return}!_&&j.air&&dt?.cue("jump"),_&&!j.air&&dt?.cue("land",j.vY);const R=He.grabHeld,P=He.degrees+He.flipDegrees>0,v=_&&!j.air?Aa(He).multiplier:1;Gp(He,_,j.air,{spin:Et.has("KeyJ"),flip:Et.has("KeyK"),grab:Et.has("KeyL")},Zt.step),!R&&He.grabHeld&&dt?.cue("grab"),!P&&He.degrees+He.flipDegrees>0&&dt?.cue("turn"),_&&!j.air&&He.landedPoints&&(zi=Math.max(zi,v),Ga+=+(He.degrees>=45)+ +(He.flipDegrees>=45)+Number(He.elapsed>=Xt.grab.duration||He.notice.includes(Xt.grab.name))),At&&_&&!j.air&&j.launchLip===bn.lip&&(Math.abs(j.x-bn.x)<bn.landing&&!He.loss&&!He.interrupted?(He.total+=500,gt.message="Wave transfer · +500"):(j.speed*=.68,gt.message="Rough transfer · −32% speed"),gt.timer=1.6),_&&!j.air&&Wc(j,He.degrees,He.loss,He.flipDegrees,Ht.clean);const d=gt.impact;Ip(gt,j,He,it,Zt.step),gt.impact>d&&(Ba++,dt?.cue("hit"));const C=Vo(He),O=j.air&&He.degrees>0&&He.flipDegrees>0,k=O&&Et.has("KeyJ")?ao(C.yaw):C.yaw;C.yaw=(j.stance+j.skid)*Math.PI/180+(j.air?k:0),C.pitch=j.air&&Et.has("KeyK")?ao(C.pitch):j.air?C.pitch:j.tilt*Math.PI/180,Vi.push(C,O),gi.push(C),Ah(),j.d>=pt&&bh(),ai-=Zt.step}const a=He.total-o;!xt&&!i&&dt?.ride(j.speed,j.lean,j.air),a>0&&!xt&&dt?.cue(a>=300?"combo":"points"),a>0&&Eh&&!xt&&ua(Fa,"+"+a.toLocaleString()+"<small>STYLE</small>",1180);const c=xt?1:ai/Zt.step,f={...j};for(const _ of["x","y","d","heading","lean","vY","charge"])f[_]=Di[_]+(j[_]-Di[_])*c;const M=gi.sample(c),p=rn.frames.length-1,w=ki&&Jt?Xc(Jt,p-1+c):void 0,h=w&&Jt&&p<Jt.frames.length&&Math.hypot(w.state.x-j.x,w.state.d-j.d)>.32?w:void 0;Ia(f,t,M,Vi.sample(c,M,_i),gt,h);const S=He.total-(w?.state.score??0);$o.value=j.d;const A=Yc(j.d);Sh.textContent=(zt?"Midnight Tide · ":mn?"Storm Breaker · "+(j.air?"Airborne":"Drift "+(A<0?"← ":"→ ")+Math.abs(A).toFixed(1)+" m/s")+" · ":"")+Math.min(pt,Math.floor(j.d))+" / "+pt+" m  ·  "+(p*Zt.step).toFixed(1)+" s"+(w?"  ·  Ghost "+w.state.score+"  ·  "+(S>=0?"+":"")+S+" pts":"")+(un?"  ·  Best "+un.score:"")+"  ·  G "+(ki?"on":"off")+(Na?"":"  ·  Session only");const L=Array.from({length:10},(_,R)=>Gi(gt.next+R,j.d,it)).filter(_=>!_.hidden);if(!i&&!xt){for(const _ of L)ba<_.d-7&&j.d>=_.d-7&&dt?.pass(_,j.x);ba=j.d}const b=L.find(_=>_.d>j.d&&Math.abs(_.line-j.x)<_.radius+2.5)??L[0],s=b.d-j.d,r=b.line-j.x;Ci.textContent=gt.timer>0?gt.message:s>0&&s<48&&Math.abs(r)<9?(r<-2?"← ":r>2?"→ ":"")+b.kind+" · "+Math.ceil(s)+" m":"",At&&j.d>190&&j.d<bn.lip&&gt.timer<=0&&(Ci.textContent="← Ramp shortcut · Main route →");const x=$i(j.d);if(x&&j.d>x.lip-60&&j.d<x.lip&&gt.timer<=0){const _=x.x-j.x;Ci.textContent="Wall · "+(Math.abs(_)<1.5?"Ramp aligned":_>0?"Ramp right →":"← Ramp left")+" · "+Math.ceil(x.lip-j.d)+" m"}vh.textContent=He.total.toLocaleString(),Mh.textContent="×"+He.multiplier;const{labels:E,base:u}=Aa(He),m=[...E];He.grabHeld&&m.push("Holding · release L"),He.reaching&&m.push(Xt.grab.name+" "+Math.floor(He.elapsed*100/Xt.grab.duration)+"%"),oo.textContent=j.air?m.join(" + ")+(u?" · "+u+" base":""):He.timer>0?He.notice:"",wh.textContent=String(Math.round(j.speed*3.6)),co.textContent=j.tilt?"Hold "+(j.tilt>0?"D":"A")+" to level · "+Math.round(Math.abs(j.tilt))+"°":j.skid?"Hold "+(j.skid>0?"D":"A")+" to straighten · "+Math.round(Math.abs(j.skid))+"°":j.air?j.queued?j.queued<0?"Left queued":"Right queued":"A / D queue landing turn":j.ready>0?"Release Shift":Math.abs(j.x-Pn(j.d))<3.4&&Math.abs(j.heading)>.15?"Space to pop":j.x>Pn(j.d)?"A to return to the crest":j.heading>.25?"Climb to the foam":j.charge?"Carve right to climb":j.heading<-.18?"Hold Shift to load":"Turn left to drop in",xt&&(co.textContent="R to retry",oo.textContent=""),j.d>pt-45&&(!x||j.d>x.d+2)&&(Ci.textContent=xt?"R · Retry":"Finish · "+Math.ceil(pt-j.d)+" m"),Ch.textContent=xt||He.notice&&He.timer>0?"":j.flash>0?j.feedback:"",requestAnimationFrame(Ui)}Hc();Lo(Ko).then(e=>{Jt=un=e}).catch(()=>{Na=!1}).finally(()=>{mi=performance.now(),requestAnimationFrame(Ui)});
