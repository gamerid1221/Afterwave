import * as T from 'three'
import {crest,water,clamp} from './surf'

// Sweep a breaking lip over the rideable face. Leave open shoulders between sets.
export function createCurl(){
 const width=48, rows=220
 const geometry=new T.PlaneGeometry(1,1,width,rows)
 const position=geometry.attributes.position
 const colors=new T.BufferAttribute(new Float32Array(position.count*3),3)
 geometry.setAttribute('color',colors)
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({
   vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false
 }))
 mesh.frustumCulled=false
 const dark=new T.Color(0x00618d),light=new T.Color(0x04ded1)
 const foam=new T.Color(0xf2ffff),color=new T.Color()
 let row=NaN
 function update(x:number,d:number,y:number){
   // Cut away the overhead sheet when the chase camera crosses the lip.
   const clearance=crest(d)-x
   mesh.material.opacity=clamp((clearance-3.6)/2.8)*clamp((8-y)/3)
   mesh.visible=mesh.material.opacity>0
   const base=Math.floor(d*2)*.5-12
   if(!mesh.visible||base===row)return
   row=base
   mesh.position.z=-base
   for(let j=0;j<=rows;j++){
     const z=base+j*.5,edge=crest(z),height=water(edge,z)
     const strength=clamp(.6+.68*Math.cos((z-9)*.067))
     const arc=strength*strength*(3-2*strength)
     for(let k=0;k<=width;k++){
       const t=k/width,i=j*(width+1)+k
       const angle=arc*t*(3.64+.14*Math.sin(z*.42))
       const radius=7.6+.42*Math.sin(z*.29)
       const noise=Math.sin(11.4*z+43*k)*.5+.5
       const froth=clamp((t-.925)*10+noise*.44)
       const px=edge-radius*(1-Math.cos(angle))
       const y=height-.07+6.1*Math.sin(angle)+arc*(.28*Math.sin(z*.6+t*5)*t+froth*(noise-.6))
       position.setXYZ(i,px,y,-j*.5)
       const streak=Math.sin(z*1.7+angle*2+Math.sin(z*.62+angle)*3)
       color.copy(dark).lerp(light,clamp(.86-.71*Math.sin(t*Math.PI)+.12*streak+.07*noise))
       color.lerp(foam,Math.max(froth,clamp(1-t*10)*.74))
       colors.setXYZ(i,color.r,color.g,color.b)
     }
   }
   position.needsUpdate=colors.needsUpdate=true
 }
 return {mesh,update}
}
