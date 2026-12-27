import {finishDistance} from './track'
import {glow,type LightSpot} from './glow'
import {bounds} from './surf'
import * as T from 'three'
import {tideGates} from './track'

export function jelly(){
  const group=new T.Group()
  const pink=new T.MeshBasicMaterial({color:0xff76ec})
  const bell=new T.Mesh(new T.SphereGeometry(.85,24,14,0,Math.PI*2,0,Math.PI*.54),
    new T.MeshBasicMaterial({color:0xec49ff,transparent:true,opacity:.67,side:T.DoubleSide}))
  bell.position.y=.84
  const heart=new T.Mesh(new T.SphereGeometry(.48,16,12),pink)
  heart.position.y=.96
  const rim=new T.Mesh(new T.TorusGeometry(.83,.042,7,36),new T.MeshBasicMaterial({color:0xffdedb}))
  rim.rotation.x=Math.PI/2
  rim.position.y=.78
  group.add(heart,bell,rim,glow([[0,.87,.38,2.8,0xff20ce],[0,.98,.76,1.1,0xff9fec]],.84))
  for(let i=0;i<9;i++){
    const a=i*2.4
    const points=Array.from({length:8},(_,j)=>new T.Vector3(.63*Math.cos(a)+.095*Math.sin(j+a),.8-j*.142,.63*Math.sin(a)))
    group.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),16,.029,5),pink))
  }
  return group
}

export function midnightTide(scene:T.Scene){
  document.title='Afterwave • Midnight Tide'
  scene.fog=new T.FogExp2(0x19113d,.021)
  const rock=new T.DodecahedronGeometry(),stone=new T.BoxGeometry(),shard=new T.OctahedronGeometry()
  const spots:LightSpot[]=[]
  const batches=new Map<T.BufferGeometry,T.Object3D[]>()
  function add(shape:T.BufferGeometry,color:number,x:number,y:number,d:number,w:number,h:number,l:number,angle=0){
    const obj=new T.Object3D()
    obj.position.set(x,y,-d)
    obj.scale.set(w,h,l)
    obj.rotation.set(0,shape===stone?0:d,angle)
    obj.updateMatrix()
    obj.userData.color=color
    if(!batches.has(shape))batches.set(shape,[])
    batches.get(shape)!.push(obj)
  }
  for(let i=0;i<Math.ceil((finishDistance+50)/4.7);i++){
    const d=i*4.7
    const sector=d%500
    const cave=(sector>135&&sector<216)||(sector>230&&sector<320)||(sector>425&&sector<490)
    if(cave)add(rock,0x101029,8,32,d,39,8,9)
    for(const sign of [-1,1]){
      const x=sign<0?bounds.left-9:bounds.right+9
      add(rock,0x171335,x+sign*2,1,d,7,cave?29:4+3*Math.cos(i*3),7)
      if(i%2===0){
        spots.push([x-sign*6,2,-d,9,i%4?0x862bff:0x157cff])
        spots.push([x-sign*6,3.1,-d,4,0x29eaff])
        if(cave){
          const cx=8+sign*(11+5*Math.cos(i))
          add(shard,0x804cff,cx,20,d,1.4,6+3*Math.sin(i),1.4,sign*.19)
          spots.push([cx,16,-d+1.6,8,0x944fff])
        }
        for(let k=-1;k<=1;k++){
          const height=3.3+1.6*Math.cos(i+k*2)
          add(shard,k===0?0x41ffef:0x924fff,x-sign*4+k,2.1,d+k,height*.21,height,height*.21,-k*.36)
        }
      }
      if(i%8===4){
        add(stone,0x222044,x,7,d,3.4,16,3.4)
        for(const y of [3,11,14]){
          add(stone,0x39345c,x,y,d,4.2,.7,4.2)
          add(stone,0x4dfafa,x,y+.42,d,4,.09,4)
        }
        spots.push([x,17,-d+1.6,7,0x9766ff],[x,7,-d+2,5,0x15bfff])
        add(shard,0xa092ff,x,17,d,1.35,2.6,1.35)
        for(let k=0;k<3;k++)add(stone,0x64faff,x,6+k*1.35,d-1.75,.68,.68,.09,.785)
      }
    }
  }
  for(const [shape,objs] of batches){
    const material=new T.MeshStandardMaterial({flatShading:true})
    // Dissolve far cave silhouettes into the sky beyond the next bend.
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace("#include <fog_fragment>",
        `#include <fog_fragment>
         if(vFogDepth>80. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))<smoothstep(80.,112.,vFogDepth))discard;`)
    }
    const mesh=new T.InstancedMesh(shape,material,objs.length)
    objs.forEach((obj,i)=>{
      mesh.setMatrixAt(i,obj.matrix)
      mesh.setColorAt(i,new T.Color(obj.userData.color).multiplyScalar(obj.userData.color>0x400000?2.7:.58))
    })
    scene.add(mesh)
  }
  const halos=glow(spots,.78)
  scene.add(halos)
  const time={value:0}
  const film=new T.ShaderMaterial({
    uniforms:{time},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float time;
    void main(){
      float u=v.x*6.283185;
      float wave=sin(u*3.+v.y*16.+time)+.23*sin(u*13.-v.y*29.+time);
      float glow=pow(.5+.5*cos(wave*2.+v.y*41.+time*2.),12.);
      float fade=smoothstep(0.,.12,min(v.y,1.-v.y));
      float thread=pow(.5+.5*cos(wave*2.+v.y*41.+time*2.),125.);
      vec3 core=vec3(.45,.95,1.)*thread;
      gl_FragColor=vec4(core+mix(vec3(.08,.86,1.),vec3(.53,.13,1.),.5+.5*sin(u*2.+v.y*8.)),fade*(.12+.86*glow+.18*sqrt(glow)));
    }`
  })
  for(const [x,y,d,r,len] of [[3,2,59,13,43],[8,9,186,6,32],[-4.5,7,263,5,34],[3,2,464,14,54]]){
    const tube=new T.Mesh(new T.CylinderGeometry(r,r,len,72,1,true),film)
    tube.rotation.x=Math.PI/2
    tube.position.set(x,y,-d)
    scene.add(tube)
    if(finishDistance===1000){
      const next=tube.clone()
      next.position.z-=500
      scene.add(next)
    }
  }
  const rings=tideGates.map(({x,y,d,r})=>{
    const ring=new T.Mesh(new T.TorusGeometry(r,.075,8,84),new T.MeshBasicMaterial({color:0xffdc75}))
    ring.position.set(x,y,-d)
    for(let i=0;i<12;i++){
      const gem=new T.Mesh(shard,ring.material)
      gem.scale.set(.14,.42,.14)
      gem.position.set(Math.sin(i*Math.PI/6)*r,Math.cos(i*Math.PI/6)*r,0)
      gem.rotation.z=-i*Math.PI/6
      ring.add(gem)
    }
    ring.add(glow(Array.from({length:12},(_,i)=>[Math.sin(i*Math.PI/6)*r,Math.cos(i*Math.PI/6)*r,.1,2,0xffac36] as LightSpot),.66))
    scene.add(ring)
    return ring
  })
  return (dt:number,d:number)=>{
    time.value+=dt
    halos.material.uniforms.strength.value=.79+.13*Math.sin(time.value*2.4)
    for(const ring of rings){
      ring.rotation.z=time.value*.43
      ring.visible=Math.abs(d+ring.position.z)<82
    }
  }
}
