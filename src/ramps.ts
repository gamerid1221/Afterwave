import {finishDistance} from './track'
import * as T from 'three'
import {ramp,rampAt,deck,water,wall,wallAt,bounds} from './surf'

export function createRamps(scene:T.Scene){
  // Reuse two decks as the rider progresses along the wave.
  const columns=32,rows=64
  const geometry=new T.PlaneGeometry(ramp.width,ramp.length,columns,rows)
  geometry.rotateX(-Math.PI/2)
  const color=new T.Color()
  const colors=new T.BufferAttribute(new Float32Array(geometry.attributes.position.count*3),3)
  for(let i=0;i<colors.count;i++){
    const x=Math.abs(geometry.attributes.position.getX(i))
    const along=ramp.length/2-geometry.attributes.position.getZ(i)
    const stripe=(along+x*.8)%2.5
    const arrow=x<1.23&&stripe<.68&&along>.8
    color.set(arrow||along>7.75?0xfff4ce:x>1.55?0xff6124:x>1.37?0xffc542:0x153858)
    colors.setXYZ(i,color.r,color.g,color.b)
  }
  geometry.setAttribute('color',colors)
  const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  const pool=Array.from({length:2},()=>{
    const mesh=new T.Mesh(geometry.clone(),material)
    mesh.frustumCulled=false
    scene.add(mesh)
    return mesh
  })
  const barrier=new T.Group()
  scene.add(barrier)
  const materials=[0x27334e,0x40526a,0x34445c,0xffaa35,0xffeda4].map(color=>
    new T.MeshStandardMaterial({color,flatShading:true}))
  const box=new T.BoxGeometry()
  function block(x:number,y:number,z:number,w:number,h:number,l:number,id:number){
    const stone=new T.Mesh(box,materials[id])
    stone.position.set(x,y,z)
    stone.scale.set(w,h,l)
    barrier.add(stone)
    return stone
  }
  const width=bounds.right-bounds.left+8
  const center=(bounds.left+bounds.right)/2
  block(center,3,0,width,10,wall.depth,0)
  for(let i=0;i<11;i++){
    const x=center+(i-5)*width/11
    block(x,3.75,1.5,width/11-.1,8,.32,1+i%2)
    block(x,8.15,0,width/11-.05,.7,3.5,1)
    block(x,7.75,1.71,width/11-.04,.18,.14,3)
    if(i%2===0)block(x,4.8,1.72,.68,.68,.14,3).rotation.z=Math.PI/4
  }
  const arrows=new T.Group()
  barrier.add(arrows)
  barrier.scale.y=wall.height/8.5
  for(const side of [-1,1])for(const y of [5.9,6.95]){
    const bar=block(side*.57,y,1.93,1.56,.27,.15,4)
    bar.rotation.z=-side*.64
    arrows.add(bar)
  }
  return (d:number)=>{
    const b=wallAt(d-10)
    barrier.visible=!!b&&b.d<=finishDistance&&b.d-d<108
    if(b){
      barrier.position.z=-b.d
      arrows.position.x=b.x
    }
    const first=rampAt(d-18)
    for(let i=0;i<pool.length;i++){
      const r=rampAt(first.lip+i*ramp.spacing)
      const m=pool[i]
      m.visible=r.lip<=finishDistance
      if(m.userData.lip===r.lip)continue
      m.userData.lip=r.lip
      m.position.set(r.x,0,-r.lip+ramp.length/2)
      const pos=m.geometry.attributes.position
      for(let j=0;j<pos.count;j++){
        const x=r.x+pos.getX(j),z=-m.position.z-pos.getZ(j)
        pos.setY(j,water(x,z)+deck(x,z,r)+.025)
      }
      pos.needsUpdate=true
    }
  }
}
