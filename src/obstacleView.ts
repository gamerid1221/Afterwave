import {finishDistance} from './track'
import {jelly} from "./midnight"
import {reefFish} from './reefFish'
import * as T from 'three'
import {obstacle,type Course} from './obstacles'
import {water,bounds} from './surf'

export function obstacleView(scene:T.Scene){
  const buoy=new T.Group(),fish=reefFish(),rock=new T.Group()
  const log=new T.Group(),coconut=new T.Group()
  const debris=new T.Group()
  const models={jellyfish:jelly(),debris,buoy,fish,rock,log,coconut}
  function part(group:T.Group,geometry:T.BufferGeometry,color:number,x:number,y:number,z=0){
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,flatShading:true}))
    mesh.position.set(x,y,z)
    group.add(mesh)
    return mesh
  }
  const orange=0xff4716,white=0xfff5cf
  part(buoy,new T.CylinderGeometry(.42,.59,.75,12),orange,0,.23)
  part(buoy,new T.CylinderGeometry(.27,.42,.45,12),white,0,.82)
  part(buoy,new T.CylinderGeometry(.19,.27,.36,12),orange,0,1.22)
  part(buoy,new T.SphereGeometry(.18,10,6),0xffdd42,0,1.5)
  for(let i=-1;i<=1;i++){
    part(debris,new T.BoxGeometry(2.5+i*.24,.26,.39),i?0x693226:0xc47539,0,.2,i*.43).rotation.z=.12*i
    part(debris,new T.BoxGeometry(.2,1.3-i*.3,.18),0x462230,i*.8,.65).rotation.z=-.37
  }
  part(debris,new T.BoxGeometry(1.65,.25,.18),0xff6228,0,.97,.18).rotation.z=-.21
  part(rock,new T.DodecahedronGeometry(1.44),0x444466,0,.68).scale.y=1.14
  part(rock,new T.DodecahedronGeometry(.77),0x69647d,-.98,.12)
  part(rock,new T.DodecahedronGeometry(.68),0x595476,.93,.22)
  part(log,new T.CylinderGeometry(.33,.36,2.95,10),0x924929,0,.27).rotation.z=Math.PI/2
  for(const side of [-1,1]){
    part(log,new T.CylinderGeometry(.30,.3,.05,10),0xffbc73,side*1.48,.27).rotation.z=Math.PI/2
    part(log,new T.CylinderGeometry(.355,.36,.14,10),0x492a25,side*.87,.27).rotation.z=Math.PI/2
  }
  part(log,new T.CylinderGeometry(.1,.19,.45,7),0x703824,.35,.65).rotation.z=-.55
  part(coconut,new T.DodecahedronGeometry(.5),0xb96c22,0,.25)
  for(let i=-1;i<=1;i++)part(coconut,new T.SphereGeometry(.07,6,5),0x42212a,i*.13,.47,.35)
  const slots=Array.from({length:12},()=>new T.Group())
  scene.add(...slots)
  const lines=new T.InstancedMesh(new T.SphereGeometry(1,8,5),new T.MeshBasicMaterial({color:0xbafff9,transparent:true,opacity:.7}),100)
  const marker=new T.Object3D()
  marker.scale.set(.09,.07,.65)
  lines.frustumCulled=false
  scene.add(lines)
  const splash=new T.Group()
  scene.add(splash)
  const drops=Array.from({length:28},()=>part(splash,new T.OctahedronGeometry(.11),0xcaffff,0,0))
  return (c:Course,d:number,camera:T.Camera)=>{
    for(let i=Math.max(0,c.next-2);i<Math.max(0,c.next-2)+slots.length;i++){
      const o=obstacle(i,d,water)
      const m=slots[i%slots.length]
      if(m.name!==o.kind){
        m.clear().add(models[o.kind].clone())
        m.name=o.kind
      }
      m.scale.y=o.kind==="jellyfish"?1+.11*Math.sin(o.phase*12):1
      m.position.set(o.x,o.base+(o.kind==='fish'?.36:0),-o.d)
      m.rotation.z=o.kind==='fish'?-o.phase*.87:o.kind==='log'?
        Math.atan((water(o.x+1.3,o.d)-water(o.x-1.3,o.d))/2.6):0
      if(o.kind==='fish'){
        const tail=m.getObjectByName('tail')!
        tail.rotation.y=.58*Math.sin(o.phase*16)
        m.rotation.y=.14*Math.sin(o.phase*16-.8)
      }else m.rotation.y=0
      m.visible=o.d<=finishDistance&&!o.hidden&&o.d-d<102&&o.d-d>-9
    }
    for(let i=0;i<100;i++){
      const x=i%2?bounds.left:bounds.right
      const z=(Math.floor(d/2)+Math.floor(i/2)-5)*2
      marker.position.set(x,water(x,z)+.055,-z)
      marker.rotation.x=Math.atan(water(x,z+.5)-water(x,z-.5))
      marker.updateMatrix()
      lines.setMatrixAt(i,marker.matrix)
    }
    lines.instanceMatrix.needsUpdate=true
    splash.visible=c.impact>0
    if(splash.visible){
      const t=.5-c.impact
      splash.position.set(c.origin.x,c.origin.y,-c.origin.d)
      drops.forEach((drop,i)=>{
        const r=t*(3+i%6)
        drop.position.set(Math.cos(i*2.4)*r,(6+i%7)*t-15*t*t,Math.sin(i*2.4)*r)
        drop.scale.setScalar(c.impact*2)
      })
      camera.position.x+=.15*c.impact*Math.sin(79*t)
      camera.position.y+=.09*c.impact*Math.sin(103*t)
    }
  }
}
