import * as T from 'three'

const navy=0x081936,ink=0x0c3156,blue=0x195884,sea=0x188697,gold=0xf4ae39,brass=0xb76e24,ice=0x9bddff
const up=new T.Vector3(0,1,0)
const V=T.Vector3
export function createRider(board:T.Group){
 const torso=new T.Group()
 board.add(torso)
 const materials=new Map<number,T.Material>()
 function part(parent:T.Object3D,geometry:T.BufferGeometry,color:number,x=0,y=0,z=0){
   if(!materials.has(color))materials.set(color,color===ice||color===0x00eaff?
     new T.MeshBasicMaterial({color,side:T.DoubleSide}):new T.MeshStandardMaterial({color,flatShading:true,side:T.DoubleSide}))
   const m=new T.Mesh(geometry,materials.get(color)!)
   parent.add(m)
   m.position.set(x,y,z)
   return m
 }
 function facet(parent:T.Object3D,color:number,x:number,y:number,z:number,w:number,h:number,l:number){
   const m=part(parent,new T.DodecahedronGeometry(1),color,x,y,z)
   m.scale.set(w,h,l)
   return m
 }
 function band(parent:T.Object3D,color:number,y:number,a:number,b:number,h:number){
   const m=part(parent,new T.CylinderGeometry(a,b,h,8),color,0,y)
   m.scale.z=.79
   return m
 }
 function segment(color:number,r1:number,r2:number){
   const m=part(board,new T.CylinderGeometry(r2,r1,1,7),color)
   return (a:T.Vector3,b:T.Vector3)=>{
     m.position.lerpVectors(a,b,.5)
     m.scale.y=a.distanceTo(b)+.025
     m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
   }
 }
 // Layered tunic and mantle. Torso coordinates are relative to the hips.
 band(torso,ink,.24,.29,.18,.52)
 band(torso,blue,-.035,.2,.35,.31)
 band(torso,gold,.093,.218,.226,.046)
 band(torso,sea,-.17,.347,.363,.044)
 band(torso,blue,.48,.23,.37,.2)
 band(torso,gold,.57,.236,.252,.038)
 band(torso,navy,.61,.22,.235,.074)
 const head=new T.Group()
 torso.add(head)
 head.position.set(.025,.76,-.07)
 facet(head,navy,0,0,0,.223,.238,.217)
 facet(head,gold,0,.081,.012,.239,.213,.233)
 facet(head,ink,0,.009,-.129,.207,.132,.121)
 const mask=part(head,new T.ConeGeometry(.172,.2,5),0xffd477,0,-.114,-.184)
 mask.rotation.x=Math.PI
 mask.scale.z=.59
 const crest=part(head,new T.ConeGeometry(.145,.24,4),gold,0,.21,-.04)
 crest.scale.z=1.16
 for(const side of [-1,1]){
   const eye=facet(head,0x00eaff,side*.083,-.012,-.242,.073,.021,.018)
   eye.rotation.z=side*.32
   part(head,new T.BoxGeometry(.052,.255,.092),ice,side*.187,-.044,-.117).rotation.z=side*.1
   facet(head,gold,side*.208,0,0,.052,.096,.096)
   for(let i=0;i<2;i++){
     const mark=part(head,new T.BoxGeometry(.112,.017,.016),navy,side*.042,.085+i*.05,-.214+i*.014)
     mark.rotation.z=side*.74
   }
 }
 const limbs=[-1,1].map(side=>{
   const boot=facet(board,ink,.015,.161,.46*side,.22,.103,.117)
   boot.rotation.y=.2
   facet(board,gold,.155,.151,.46*side-.024,.089,.07,.106)
   const thigh=segment(navy,.139,.121),shin=segment(ink,.117,.072)
   const kneeGuard=facet(board,gold,0,0,0,.063,.113,.108)
   const sleeve=segment(blue,.185,.231),cuff=segment(sea,.23,.22)
   const forearm=segment(navy,.102,.065),glove=segment(gold,.071,.052)
   const hand=facet(board,gold,0,0,0,.065,.073,.067)
   return (hip:T.Vector3,shoulder:T.Vector3,grab:number,lean:number)=>{
     const foot=new V(0,.18,.46*side)
     const knee=new V(.255+(.69-hip.y)*.41,(hip.y+.15)*.54,.35*side)
     thigh(hip,knee);shin(knee,foot)
     kneeGuard.position.copy(knee);kneeGuard.position.x+=.092
     const elbow=shoulder.clone().add(new V(.43*side,-.16-side*lean*.1,.12*side))
     const wrist=elbow.clone().add(new V(.29*side,-.19,.02))
     if(side===1){
       elbow.lerp(new V(.48,.42,.2),grab)
       wrist.lerp(new V(.32,.122,.18),grab)
     }
     const hem=elbow.clone().lerp(wrist,.31)
     sleeve(shoulder,hem);cuff(hem,hem.clone().lerp(wrist,.21))
     forearm(hem,wrist);glove(hem.clone().lerp(wrist,.67),wrist)
     hand.position.copy(wrist)
   }
 })
 // Ribbons are built in local space so they follow spins and grabs.
 function ribbon(rows:number,color:number){
   const geo=new T.BufferGeometry()
   const pos=new T.BufferAttribute(new Float32Array((rows+1)*9),3)
   geo.setAttribute('position',pos)
   const indices:number[]=[]
   for(let i=0;i<rows;i++)for(let j=0;j<2;j++){
     const a=3*i+j
     indices.push(a,a+3,a+1,a+1,a+3,a+4)
   }
   geo.setIndex(indices)
   const m=part(torso,geo,color)
   m.frustumCulled=false
   return (shape:(u:number,v:number)=>[number,number,number])=>{
     for(let i=0;i<=rows;i++)for(let j=0;j<3;j++)pos.setXYZ(3*i+j,...shape(i/rows,j-1))
     pos.needsUpdate=true
     geo.computeVertexNormals()
   }
 }
 const cape=ribbon(10,ink),trim=ribbon(2,sea)
 const emblem=part(torso,new T.BoxGeometry(.14,.14,.025),gold,0,.41,.305)
 emblem.rotation.z=Math.PI/4
 const wisps=[ribbon(10,0x00eaff),ribbon(9,ice),ribbon(8,0x00eaff)]
 return (d:number,lean:number,charge:number,grab:number,tuck:number)=>{
   torso.position.set(-.08+lean*.12,.7-.175*charge-.25*grab-.12*tuck,0)
   torso.rotation.z=-lean*.38-.11-.42*grab
   torso.rotation.x=-.14-.18*tuck
   torso.updateMatrix()
   for(const [i,move] of limbs.entries()){
     const side=2*i-1
     move(new V(0,0,.095*side).applyMatrix4(torso.matrix),new V(.14*side,.43,.09*side).applyMatrix4(torso.matrix),grab,lean)
   }
   function cloth(u:number,v:number):[number,number,number]{
     return [v*(.29+.18*u)-lean*u*.21,.48-.55*u+.086*u*Math.sin(d*.63-6*u+v)-v*v*.095,.18+u*.68-.12*v*v]
   }
   cape(cloth)
   trim((u,v)=>cloth(1+.085*u,v))
   wisps.forEach((draw,i)=>draw((u,v)=>{
     const k=i-1,t=u*(i===0?1.16:i===1?1:.84)
     const width=(1-u)*.136
     return [.03+k*.087+v*width+t*(-.34+.10*Math.sin(d*.48-t*6+k)-lean*.26),
       .91+.55*Math.sin(t*1.96)+.068*t*Math.sin(d*.85-10*t+k)+v*v*width+v*width*.65,
       .024+t*.71]
   }))
 }
}
