import {glow} from './glow'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'

const navy=0x081936,ink=0x0c3156,blue=0x195884,sea=0x188697,gold=0xf4ae39,brass=0xb76e24,ice=0x9bddff
const up=new T.Vector3(0,1,0)
const V=T.Vector3
export function createRider(board:T.Group,ghost=false){
 const torso=new T.Group()
 board.add(torso)
 const materials=new Map<number,T.Material>()
 function part(parent:T.Object3D,geometry:T.BufferGeometry,color:number,x=0,y=0,z=0){
   if(!materials.has(color))materials.set(color,color===ice||color===0x00eaff?
     new T.MeshBasicMaterial({color,side:T.DoubleSide}):new T.MeshStandardMaterial({color,metalness:color===gold?.56:.08,roughness:color===gold?.31:.64,side:T.DoubleSide}))
   const m=new T.Mesh(geometry,materials.get(color)!)
   parent.add(m)
   m.position.set(x,y,z)
   return m
 }
 // Narrow bevels catch light without rounding off the square silhouette.
 function facet(parent:T.Object3D,color:number,x:number,y:number,z:number,w:number,h:number,l:number){
   return part(parent,new RoundedBoxGeometry(2*w,2*h,2*l,1,Math.min(w,h,l)*.23),color,x,y,z)
 }
 function band(parent:T.Object3D,color:number,y:number,a:number,b:number,h:number){
   return facet(parent,color,0,y,0,a,h/2,b*.7)
 }
 function segment(color:number,r1:number,r2:number){
   const r=(r1+r2)*.5
   const m=facet(board,color,0,0,0,r,.5,r)
   if(color===blue||color===ink){
     facet(m,navy,0,.26,0,r+.003,.063,r+.003)
     facet(m,gold,0,.19,0,r+.005,.018,r+.005)
     facet(m,sea,0,-.03,r,.27*r,.135,.004)
   }
   return (a:T.Vector3,b:T.Vector3)=>{
     m.position.lerpVectors(a,b,.5)
     m.scale.y=a.distanceTo(b)+.025
     m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
   }
 }
 // Layered tunic and mantle. Torso coordinates are relative to the hips.
 facet(torso,ink,0,.235,0,.177,.283,.124)
 facet(torso,navy,0,.035,0,.184,.136,.134)
 facet(torso,blue,0,.361,0,.215,.109,.148)
 for(const side of [-1,1]){
   facet(torso,gold,side*.099,.355,-.155,.111,.016,.009).rotation.z=side*.41
   facet(torso,sea,side*.099,.298,-.155,.107,.01,.009).rotation.z=side*.41
   facet(torso,brass,side*.161,.09,-.122,.031,.041,.025)
 }
 facet(torso,gold,0,.09,-.139,.05,.036,.016)
 facet(torso,navy,0,.09,-.156,.032,.02,.006)
 band(torso,blue,.015,.175,.208,.14)
 band(torso,gold,.09,.181,.185,.028)
 band(torso,sea,-.055,.21,.214,.021)
 band(torso,blue,.47,.226,.214,.12)
 band(torso,gold,.535,.136,.185,.023)
 band(torso,navy,.59,.094,.111,.096)
 const head=new T.Group()
 torso.add(head)
 head.position.set(.025,.745,-.072)
 head.scale.set(.84,.84,.84)
 // Keep the visor flat and soften the outline of the shell and brow.
 part(head,new RoundedBoxGeometry(.472,.442,.448,4,.114),navy,0,.018)
 part(head,new RoundedBoxGeometry(.498,.222,.476,4,.098),gold,0,.158)
 part(head,new RoundedBoxGeometry(.5,.082,.479,3,.04),brass,0,.086)
 part(head,new RoundedBoxGeometry(.425,.16,.078,3,.038),0x030b21,0,-.012,-.206)
 facet(head,ink,0,-.146,-.197,.169,.069,.045)
 facet(head,gold,0,-.127,-.248,.058,.081,.019)
 facet(head,ink,0,.263,0,.066,.029,.214)
 facet(head,ice,0,.29,0,.025,.007,.176)
 facet(head,ink,0,.034,.222,.145,.111,.019)
 for(const side of [-1,1]){
   facet(head,0x00eaff,side*.103,-.012,-.25,.078,.019,.009).rotation.z=side*.18
   facet(head,gold,side*.184,-.078,-.2,.031,.12,.038)
   facet(head,gold,side*.238,-.032,.005,.028,.104,.115)
   facet(head,ink,side*.264,-.032,.005,.012,.076,.085)
   facet(head,ice,side*.277,-.032,.005,.006,.042,.042).rotation.x=.785
   for(let i=0;i<3;i++){
     facet(head,ink,side*.11,-.113-i*.031,-.246,.035,.008,.006)
     facet(head,brass,side*.245,.145,.132-i*.054,.008,.04,.009)
   }
   for(const face of [-1,1]){
     facet(head,navy,side*.062,.174,.238*face,.081,.022,.009).rotation.z=side*.57
     facet(head,ice,side*.062,.045,.246*face,.062,.01,.006).rotation.z=side*.27
   }
   facet(head,gold,side*.159,-.068,.208,.019,.114,.013)
 }
 // Per-rider animation state, shared by the torso and both arms.
 let pump=0,flight=0,spin=0,fold=0,landing=0,balance=0,reach=0
 let previousYaw=0,wasFlying=false,impactAge=1,impactStrength=0,down=0
 const limbs=[-1,1].map(side=>{
   const boot=facet(board,ink,.015,.158,.46*side,.17,.079,.09)
   boot.rotation.y=.2
   facet(boot,navy,0,-.063,0,.178,.02,.094)
   facet(boot,sea,0,-.041,0,.176,.007,.093)
   for(const x of [.01,.058])facet(boot,brass,x,.077,0,.011,.009,.083)
   facet(boot,gold,.12,-.008,0,.059,.057,.082)
   const thigh=segment(navy,.113,.078),shin=segment(ink,.084,.052)
   const kneeGuard=facet(board,gold,0,0,0,.035,.085,.075)
   const sleeve=segment(blue,.094,.069),cuff=segment(sea,.076,.074)
   const forearm=segment(navy,.071,.041),glove=segment(gold,.054,.045)
   const hand=facet(board,ink,0,0,0,.046,.079,.051)
   const joint=facet(board,navy,0,0,0,.08,.078,.079)
   const pad=facet(board,blue,0,0,0,.107,.101,.119)
   facet(pad,gold,0,.087,0,.11,.017,.122)
   facet(pad,ink,0,0,.117,.074,.047,.008)
   facet(pad,ice,0,0,.126,.028,.028,.005).rotation.z=.785
   facet(kneeGuard,ink,.034,0,0,.009,.052,.051)
   for(const y of [-.047,-.015,.017])facet(hand,brass,0,y,.052,.043,.011,.005)
   const thumb=facet(board,gold,0,0,0,.021,.046,.019)
   return (hip:T.Vector3,shoulder:T.Vector3,grab:number,lean:number)=>{
     const foot=new V(0,.18,.46*side)
     const axis=foot.clone().sub(hip)
     const bend=new V(1,0,side*.16)
     bend.addScaledVector(axis,-bend.dot(axis)/axis.lengthSq()).normalize()
     const knee=hip.clone().lerp(foot,.5).addScaledVector(bend,Math.sqrt(Math.max(.01,.421**2-axis.lengthSq()/4)))
     knee.lerp(new V(.13*side,.19,-.11+.12*side),down)
     foot.lerp(new V(.11*side,.17,.59),down)
     boot.position.set(.015,.158,.46*side).lerp(new V(.11*side,.17,.59),down)
     boot.rotation.y=.2+down*1.3
     joint.position.copy(knee)
     pad.position.copy(shoulder)
     thigh(hip,knee);shin(knee,foot)
     kneeGuard.position.copy(knee);kneeGuard.position.x+=.072
     // Raise the outside arm for balance and pull both arms in for rotations.
     const lift=.24*flight+.25*landing-.28*side*lean+.1*side*balance-.14*pump
     const close=Math.max(spin,fold)
     const upper=new V(side*(.28-.13*close),-.14+lift-.22*close,.14*side+.12*pump)
     const lower=new V(.23*side-.35*side*close,-.16+lift+.22*spin,-.13-.16*close)
     const elbow=shoulder.clone().add(upper.setLength(.36))
     const wrist=elbow.clone().add(lower.setLength(.305))
     if(side===1){
       elbow.lerp(new V(.59,.46,.24),grab)
       wrist.lerp(new V(.32,.122,.18),grab)
     }
     elbow.lerp(new V(.32*side,.31,-.42),down)
     wrist.lerp(new V(.19*side,.155,-.76),down)
     const hem=elbow.clone().lerp(wrist,.055)
     sleeve(shoulder,hem);cuff(hem,hem.clone().lerp(wrist,.21))
     forearm(hem,wrist);glove(hem.clone().lerp(wrist,.67),wrist)
     hand.position.copy(wrist)
     hand.rotation.z=side*(.69-grab*.58)
     thumb.position.copy(wrist).add(new V(-side*.032,.012,-.044))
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
 const borders=[ribbon(10,gold),ribbon(10,gold)]
 const insignia=[ribbon(3,gold),ribbon(3,gold)]
 const emblem=part(torso,new T.BoxGeometry(.093,.093,.025),gold,0,.41,.205)
 emblem.rotation.z=Math.PI/4
 const aura=glow([[0,0,0,.84,0x008bff],[0,0,0,.37,0x77ffff]])
 const flameLight=new T.PointLight(0x14dfff,.42,1.65)
 const sparks=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({
   color:0x95ffff,size:.026,transparent:true,blending:T.AdditiveBlending,depthWrite:false
 }))
 const embers=new T.BufferAttribute(new Float32Array(24*3),3)
 sparks.geometry.setAttribute('position',embers)
 sparks.frustumCulled=false
 if(!ghost)torso.add(aura,flameLight,sparks)
 let time=0
 const wisps=[ribbon(10,0x00eaff),ribbon(9,ice),ribbon(8,0x00eaff)]
 return (d:number,lean:number,charge:number,grab:number,tuck:number,
   dt:number,air:number,flying:boolean,vertical:number,yaw:number,roll:number,pitch:number,reset:boolean,fall:number)=>{
   down=fall
   if(reset){
     pump=flight=spin=fold=landing=balance=reach=0
     impactAge=1
     wasFlying=false
   }
   if(wasFlying&&!flying){
     impactAge=0
     impactStrength=T.MathUtils.clamp(-vertical/10,.55,1)
   }
   wasFlying=flying
   impactAge+=dt
   const phase=impactAge/.11
   landing=impactStrength*phase*Math.exp(1-phase)
   const ease=1-Math.exp(-dt*13)
   const turnRate=Math.abs(Math.sin((yaw-previousYaw)*.5))*2/Math.max(.001,dt)
   previousYaw=yaw
   spin+=((flying&&!reset?Math.min(1,turnRate/5):0)-spin)*ease
   flight+=(air-flight)*ease
   pump+=(charge-pump)*ease
   fold+=(tuck-fold)*ease
   reach+=(grab-reach)*(1-Math.exp(-dt*22))
   balance+=((Math.sin(d*.31)*.45+roll*1.35)*(1-air)-balance)*ease
   const carve=Math.abs(lean)
   const squat=Math.max(.19*pump,.28*reach,.19*fold,.215*landing,.12*carve)
   const bounce=(1-flight)*(.032*Math.sin(d*.38)+.06*pitch)
   torso.position.set(-.085+lean*.155-.06*squat,.825-squat+bounce,-.07*pump-.05*landing+.05*lean)
   torso.rotation.z=-lean*.44-.11-.42*reach+.17*balance
   torso.rotation.x=-.14-.32*fold-.21*pump-.22*landing+.13*flight
   torso.rotation.y=-.49+lean*.4-.42*spin+.11*balance
   head.rotation.y=.49-lean*.76-.2*spin
   head.rotation.x=.18*pump+.13*landing+.22*fold-.19*flight
   head.rotation.z=-torso.rotation.z*.64
   // Kneel on the deck and brace both hands on the rails after impact.
   if(down){
     torso.position.lerp(new V(0,.39+.015*Math.sin(time*4),.19),down)
     torso.rotation.x+=(-1.32-torso.rotation.x)*down
     torso.rotation.y*=1-down
     torso.rotation.z*=1-down
     head.rotation.set(.09,.08,0)
   }
   torso.updateMatrix()
   for(const [i,move] of limbs.entries()){
     const side=2*i-1
     move(new V(0,0,.095*side).applyMatrix4(torso.matrix),new V(.192*side,.447,.027*side).applyMatrix4(torso.matrix),reach,lean)
   }
   function cloth(u:number,v:number):[number,number,number]{
     return [v*(.21+.105*u)-lean*u*.21,.47-.43*u+.086*u*Math.sin(d*.63-6*u+v)-v*v*.095,.174+u*.57-.093*v*v]
   }
   cape(cloth)
   for(let i=0;i<2;i++){
     const side=2*i-1
     // Interpolate across the same three vertices as the cape.
     function stitch(u:number,v:number):[number,number,number]{
       const [x,y,z]=cloth(u,side)
       const [cx,cy,cz]=cloth(u,0)
       return [cx+(x-cx)*v,cy+(y-cy)*v+.004,cz+(z-cz)*v+.009]
     }
     borders[i]((u,v)=>stitch(u,.898+v*.032))
     insignia[i]((u,v)=>stitch(.25+.27*u+v*.026,.52*(1-u)))
   }
   trim((u,v)=>cloth(1+.085*u,v))
   time+=dt
   const flare=1+.26*flight+.18*pump+.09*Math.sin(time*14)+.05*Math.sin(time*23)
   const wind=-.29-lean*.24+.09*Math.sin(time*7)
   const base=head.position.clone().add(new V(0,.22,0).applyQuaternion(head.quaternion))
   aura.position.copy(base).add(new V(wind*.5,.29*flare,.37))
   aura.material.uniforms.strength.value=1.27*flare
   flameLight.position.copy(base).add(new V(0,.13,.2))
   flameLight.intensity=.48*flare
   for(let i=0;i<embers.count;i++){
     const t=(time*1.24+i*.618)%1
     embers.setXYZ(i,base.x+t*(wind+.22*Math.sin(i*59)),
       base.y+t*(.55*flare+.22*Math.sin(i*47)),base.z+t*(.94+.23*Math.sin(73*i)))
   }
   embers.needsUpdate=true
   wisps.forEach((draw,i)=>draw((u,v)=>{
     const k=i-1,t=u*(i===0?1.18:i===1?.91:.79)
     const width=(1-u)*(.108+.022*Math.sin(time*14-u*8+k))
     return [base.x+k*(.043+.055*t)+v*width+t*(wind+.09*Math.sin(time*9-t*6+k)),
       base.y+.49*flare*Math.sin(t*1.78)+.084*t*Math.sin(time*13-10*t+k)+v*width*.53,
       base.z+t*.73+.04*k]
   }))
 }
}
