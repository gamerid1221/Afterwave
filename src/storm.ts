import {finishDistance} from './track'
import {glow,type LightSpot} from './glow'
import {crest,water} from './surf'
import * as T from 'three'

export function stormBreaker(scene:T.Scene){
  document.title='Afterwave • Storm Breaker'
  scene.fog=new T.FogExp2(0x91b6cb,.019)
  const lights:LightSpot[]=[]
  const box=new T.BoxGeometry(),stone=new T.DodecahedronGeometry(),tower=new T.CylinderGeometry(.43,.5,1,12)
  const batches=new Map<T.BufferGeometry,{matrix:T.Matrix4,color:number}[]>()
  function place(shape:T.BufferGeometry,color:number,x:number,y:number,z:number,w:number,h:number,l:number,roll=0,yaw=0){
    const obj=new T.Object3D()
    obj.position.set(x,y,z)
    obj.rotation.set(0,yaw,roll)
    obj.scale.set(w,h,l)
    obj.updateMatrix()
    if(!batches.has(shape))batches.set(shape,[])
    batches.get(shape)!.push({matrix:obj.matrix,color})
  }
  for(let i=0;i<Math.ceil((finishDistance+46)/26);i++){
    const side=i%2?1:-1,x=side<0?-24:40,z=-29-i*26,h=16+6*Math.cos(i*4)
    for(let j=0;j<12;j++){
      place(stone,j%2?0x263349:0x394258,x+side*(3+5*Math.sin(j*4)),0,z+j*2-12,4,3+2*Math.cos(j+i),4,j)
    }
    if(i%3===2){
      for(let k=-3;k<=3;k++){
        place(box,k%2?0x482731:0x693727,x+k*1.7,1+k*k*.37,z,1.78,5,5-.21*k*k,k*.31)
      }
      place(box,0x342337,x-2,8,z,.47,18,.47,.28)
      place(box,0x342337,x-3,12,z,10,.35,.35,.28)
      for(let j=-4;j<=4;j++){
        const len=5+Math.sin(j*4)*2
        place(box,0xa67766,x-3+j,12+j*.28-len/2,z+.42,len>4?.97:.75,len,.14,.08)
      }
      continue
    }
    place(tower,0x33354b,x,h/2-1,z,8,h+2,8)
    for(let j=0;j<4;j++){
      place(tower,0x202538,x,h-j*4,z,8.8+j*.2,.65,8.8+j*.2)
    }
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,u=Math.sin(a),v=Math.cos(a)
      const top=.4+2*Math.max(0,Math.sin(j*2+i))
      place(box,0x3e4254,x+3.4*u,h+top/2,z+3.4*v,1.35,top,1,0,a)
      place(box,0x202438,x+3.55*u,h-2,z+3.55*v,.95,2.9,.4,0,a)
      if((j+i)%3)lights.push([x+4*u,h-2,z+4*v,3.1,0xff7628])
      if((j+i)%3)place(box,0xff8125,x+3.71*u,h-2,z+3.71*v,.44,2,.35,0,a)
      if(j%2===0)place(box,0x272d41,x+3.75*u,h/2-3,z+3.75*v,1.1,h-3,1.2,0,a)
    }
  }
  for(const [shape,parts] of batches){
    const mesh=new T.InstancedMesh(shape,new T.MeshStandardMaterial({flatShading:true}),parts.length)
    parts.forEach(({matrix,color},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color))})
    scene.add(mesh)
  }
  const lanterns=glow(lights,1.34)
  scene.add(lanterns)
  const drops=new Float32Array(600*6)
  const geometry=new T.BufferGeometry()
  const positions=new T.BufferAttribute(drops,3)
  geometry.setAttribute('position',positions)
  const rain=new T.LineSegments(geometry,new T.LineBasicMaterial({color:0xc6eeff,transparent:true,opacity:.28,depthWrite:false}))
  rain.frustumCulled=false
  scene.add(rain)
  const sprayGeo=new T.BufferGeometry()
  const sprayPos=new T.BufferAttribute(new Float32Array(3600*3),3)
  sprayGeo.setAttribute('position',sprayPos)
  const spray=new T.Points(sprayGeo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying float opacity;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        float seed=fract(float(gl_VertexID)*.618);
        gl_PointSize=clamp((18.+80.*seed)/max(1.,-eye.z),1.,23.);
        opacity=(.85-.48*seed)*(1.-smoothstep(26.,36.,-eye.z));
      }`,
    fragmentShader:`
      varying float opacity;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.84,.99,1.,opacity*(1.-smoothstep(.04,.5,r)));
      }`
  }))
  spray.frustumCulled=false
  scene.add(spray)
  let time=0
  return (dt:number,d:number,x:number,y:number)=>{
    time+=dt
    lanterns.material.uniforms.strength.value=1.28+.16*Math.sin(time*8)+.09*Math.sin(time*17)
    // Anchor each burst to a stretch of crest as the camera passes.
    for(let j=0;j<120;j++){
      const source=j*.35+42*Math.ceil((d-6-j*.35)/42)
      const lip=crest(source),top=water(lip,source)
      for(let k=0;k<30;k++){
        const i=j*30+k
        const age=(i*.618034+time*1.28)%1
        // Sample the burst at launch so droplets follow a continuous arc.
        const pulse=.5+.5*Math.sin(source*1.31-(time-age/1.28)*4)
        const force=.26+.74*pulse*pulse
        const reach=force*age*(1.55+1.41*Math.sin(i*37))
        const lift=force*age*(1-age)*(6+4*Math.sin(i*71))
        sprayPos.setXYZ(i,lip-reach+.16*Math.sin(i),top+lift-.84*age*age,
          -source+(.19+age*.68)*Math.cos(i*13))
      }
    }
    sprayPos.needsUpdate=true
    rain.position.set(x,y,-d)
    for(let i=0;i<600;i++){
      const u=(i*13.63+time*6)%34-17,v=17-(i*7.31+time*25)%21,w=4-(i*3.79+time*19)%34
      positions.setXYZ(i*2,u,v,w)
      positions.setXYZ(i*2+1,u+.09,v-.38,w)
    }
    positions.needsUpdate=true
  }
}
