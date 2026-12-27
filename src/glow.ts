import * as T from 'three'

// Camera-facing soft light in world units. Keep depth testing so foreground
// geometry can obscure distant lights without a full-screen bloom pass.
export type LightSpot=[number,number,number,number,number]
export function glow(spots:LightSpot[],strength=1){
  const base=new T.PlaneGeometry()
  const geo=new T.InstancedBufferGeometry()
  geo.index=base.index
  geo.setAttribute('position',base.attributes.position)
  geo.setAttribute('offset',new T.InstancedBufferAttribute(new Float32Array(spots.flatMap(([x,y,z,r])=>[x,y,z,r])),4))
  geo.setAttribute('tint',new T.InstancedBufferAttribute(new Float32Array(spots.flatMap(s=>new T.Color(s[4]).toArray())),3))
  geo.instanceCount=spots.length
  const mat=new T.ShaderMaterial({
    uniforms:{strength:{value:strength}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec4 offset;attribute vec3 tint;varying vec2 local;varying vec3 colorOut;
    void main(){
      vec4 eye=modelViewMatrix*vec4(offset.xyz,1.);
      if(eye.z>-.3 || eye.z< -86.){gl_Position=vec4(2.,2.,2.,1.);return;}
      local=position.xy*2.;
      eye.xy+=local*offset.w;
      colorOut=tint*(1.-smoothstep(20.,86.,-eye.z))*smoothstep(.3,2.,-eye.z);
      gl_Position=projectionMatrix*eye;
    }`,
    fragmentShader:`varying vec2 local;varying vec3 colorOut;uniform float strength;
    void main(){
      float r=length(local);
      float light=exp(-5.*r*r)*.46+exp(-28.*r*r)*.54;
      gl_FragColor=vec4(colorOut,strength*light*(1.-smoothstep(.8,1.,r)));
    }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false
  mesh.renderOrder=3
  return mesh
}
