import {atmosphere} from './atmosphere'
import {midnightTide} from './midnight'
import {stormBreaker} from './storm'
import {midnight,storm,canyon,paradise} from './track'
import {rockyCanyon} from './canyon'
import {customBoard} from './board'
import {lagoon} from './lagoon'
import {createRider} from './rider'
import {tropical} from "./tropical"
import {finishDistance,type Sample,type playback} from './ghost'
import {createRamps} from "./ramps"
import {obstacleView} from './obstacleView'
import type {Course} from './obstacles'
import {airBlend} from './motion'
import type {Pose} from './tricks'
import {createCurl} from "./curl"
import * as T from 'three'
import {bounds,water,deck as rampDeck,rampAt,crest,clamp,type State} from './surf'
function deck(x:number,d:number,r=rampAt(d)){return r.lip>finishDistance?0:rampDeck(x,d,r)}
function floorAt(x:number,d:number){return water(x,d)+deck(x,d)}
const scene=new T.Scene(), camera=new T.PerspectiveCamera(57,1,.08,300)
const drawObstacles=obstacleView(scene)
const drawRamps=createRamps(scene)
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
document.body.append(renderer.domElement)
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
 renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
}
onresize=resize
resize()
scene.fog=new T.FogExp2(0xffe4c4,.018)
const airEffects=midnight||storm?null:atmosphere(scene)
const tide=midnight?midnightTide(scene):null
const weather=storm?stormBreaker(scene):null
const updateCanyon=canyon?rockyCanyon(scene):null
if(paradise)tropical(scene)
const light=new T.DirectionalLight(midnight?0xaccaff:0xffe4ae,2.4)
light.position.set(-7,9,2)
scene.add(light,new T.HemisphereLight(midnight?0xb89fff:0xfff5ff,0x77cbee,1.8))
const geo=new T.PlaneGeometry(110,130,220,260)
geo.rotateX(-Math.PI/2)
geo.translate(0,0,-47)
const pos=geo.attributes.position
const colors=new T.BufferAttribute(new Float32Array(pos.count*3),3)
geo.setAttribute('color',colors)
const coast=midnight||storm||paradise||canyon?lagoon(scene):null
const ocean=new T.Mesh(geo,coast?.material??new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
scene.add(ocean)
const curl=createCurl()
scene.add(curl.mesh)
const deep=new T.Color(paradise?0x047e91:0x066488),aqua=new T.Color(0x00dacc),white=new T.Color(0xfaffed),c=new T.Color()
let row=NaN
function surface(d:number){
 if(row===Math.floor(d*2)/2)return
 const previous=row
 row=Math.floor(d*2)/2
 ocean.position.z=-row
 // Plane rows run from far to near. Shift cached heights and colors toward
 // the camera, leaving local x/z coordinates and triangle indices intact.
 const stride=geo.parameters.widthSegments+1
 const added=(row-previous)*2*stride
 let count=pos.count
 if(added>0&&added<pos.count){
   colors.array.copyWithin(added*3,0,(pos.count-added)*3)
   for(let i=pos.count-1;i>=added;i--)pos.setY(i,pos.getY(i-added))
   count=added
 }
 for(let i=0;i<count;i++){
  const x=pos.getX(i),z=row-pos.getZ(i),y=water(x,z)
  pos.setY(i,y)
  if(coast)continue
  const r=Math.sin(x*43.1+z*83.3)*43258.545
  const n=r-Math.floor(r),f=Math.abs(x-crest(z)+.28*Math.sin(z*2))
  const ripple=Math.sin(z*2+x*.45+Math.sin(x+z*.3)*2)
  c.copy(deep).lerp(aqua,clamp(.14+y*.137+.06*ripple+.06*n))
  if(f<.25+n*.95)c.lerp(white,.65+.35*n)
  else if(n>.977&&ripple>.48)c.lerp(white,.54)
  else if(ripple>.8)c.lerp(white,.07*n)
  colors.setXYZ(i,c.r,c.g,c.b)
 }
 colors.needsUpdate=pos.needsUpdate=true
}
const vec=T.Vector3
function oval(group:T.Object3D,color:number,x:number,y:number,z:number,w:number,h:number,l:number){
 const mesh=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({color,flatShading:true}))
 mesh.scale.set(w,h,l)
 mesh.position.set(x,y,z)
 group.add(mesh)
 return mesh
}
function rider(ghost:boolean){
const board=new T.Group()
const trajectory=new T.Group(),pivot=new T.Group()
scene.add(trajectory)
trajectory.add(pivot)
pivot.add(board)
pivot.position.y=.72
board.position.y=-.72
customBoard(board)

const animate=createRider(board,ghost)
const targetRotation=new T.Quaternion(),orientation=new T.Euler()

 const tint=new T.MeshBasicMaterial({color:0x92ffff,transparent:true,opacity:.35,depthWrite:false})
 if(ghost)trajectory.traverse(obj=>{if(obj instanceof T.Mesh)obj.material=tint})
 let last=-1
 return (s:Sample|State|null,dt:number,pose:Pose,rotation:T.Quaternion,fall=0)=>{
 trajectory.visible=!!s
 if(!s){last=-1;return}
 if(ghost)tint.color.set('hit' in s&&s.hit?0xff9160:0x92ffff)
 const h=s.heading
 trajectory.position.set(s.x,s.y+.095,-s.d)
 const sx=floorAt(s.x+.5,s.d)-floorAt(s.x-.5,s.d)
 const sz=water(s.x,s.d+.5)-water(s.x,s.d-.5)+deck(s.x,s.d+.5,rampAt(s.d))-deck(s.x,s.d-.5)
 const air=s.air?airBlend(s.y-floorAt(s.x,s.d)):0
 const facePitch=Math.atan(sx*Math.sin(h)+sz*Math.cos(h))
 const faceRoll=Math.atan(sx*Math.cos(h)-sz*Math.sin(h))
 const tuck=air*Math.sin(pose.pitch/2)**2
 const arcPitch=Math.atan(s.vY/s.speed)*.64
 orientation.set(facePitch+(arcPitch-facePitch)*air,-h,faceRoll*(1-air),'YXZ')
 targetRotation.setFromEuler(orientation)
 trajectory.quaternion.slerp(targetRotation,s.d<last||last<0?1:1-Math.exp(-dt*22))
 pivot.position.y=.72+(s.tilt?.72*Math.abs(Math.sin(pose.pitch)):0)
 pivot.quaternion.copy(rotation)
 animate(s.d,s.lean*(1-air*.8),s.charge,pose.grab,tuck,
   dt,air,s.air,s.vY,pose.yaw,faceRoll,facePitch,last<0||s.d<last,fall)
 last=s.d
 }
}
const player=rider(false),ghost=rider(true)
const finish=new T.Group()
scene.add(finish)
for(let x=bounds.left;x<=bounds.right;x++){
 for(let row=0;row<2;row++){
   const tile=new T.Mesh(new T.BoxGeometry(1.02,.07,.51),new T.MeshBasicMaterial({color:(x+row)%2?0xffffff:0x172042}))
   const z=finishDistance+row*.5
   tile.position.set(x,floorAt(x,z)+.09,-z)
   tile.rotation.z=Math.atan(floorAt(x+.5,z)-floorAt(x-.5,z))
   finish.add(tile)
 }
}
const wake=Array.from({length:96},()=>oval(scene,0xeaffff,0,0,0,.1,.035,.39))
let lastD=-1,index=0,follow=0,cameraY=NaN
export function draw(s:State,dt:number,pose:Pose,rotation:T.Quaternion,course:Course,replay?:ReturnType<typeof playback>,fall=0,pan=0){
 surface(s.d)
 coast?.update(s.x,s.y,s.d,s.heading,s.air||deck(s.x,s.d)>0,dt)
 airEffects?.(dt,s.d)
 tide?.(dt,s.d)
 weather?.(dt,s.d,s.x,s.y)
 updateCanyon?.(dt,s.d)
 if(coast)curl.mesh.visible=false;else curl.update(s.x,s.d,s.y)

 const h=s.heading
 player(s,dt,pose,rotation,fall)
 ghost(replay?.state??null,dt,replay?.pose??pose,replay?.rotation??rotation)
 if(!fall&&s.d<lastD){cameraY=NaN;lastD=-1;follow=0;wake.forEach(m=>m.visible=false)}
 if(!coast&&!s.air&&!deck(s.x,s.d)&&s.d-lastD>.16){
  for(const side of [-1,1]){
   const m=wake[index++%wake.length]
   m.visible=true
   m.userData={x:s.x-.77*Math.sin(h),d:s.d-.77*Math.cos(h),side,h}
  }
  lastD=s.d
 }
 for(const m of wake){
  const {x,d,side,h}=m.userData
  const age=s.d-d
  if(!d||age>10){m.visible=false;continue}
  const wx=x+side*(.18+age*.12+.061*Math.sin(d*12))
  m.position.set(wx,water(wx,d)+.05,-d)
  m.rotation.y=-h
  m.scale.z=paradise?.19:.39
  m.scale.x=(paradise?.045:.13)*(1-age/11)
 }
 follow+=(h-follow)*(1-Math.exp(-dt*4))
 if(!Number.isFinite(cameraY))cameraY=s.y
 cameraY+=(s.y-cameraY)*(1-Math.exp(-dt*12))
 camera.position.set(s.x-follow*1.2,cameraY*.89+3.05,-s.d+6.4)
 if(fall){
   const side=water(s.x+.5,s.d)>water(s.x-.5,s.d)?-1:1
   camera.position.lerp(new T.Vector3(s.x+side*3.25,s.y+2.35,-s.d+2.45),fall)
 }
 const wide=camera.aspect>1.25
 if(pan)camera.position.lerp(new T.Vector3(s.x-2.6,s.y+2.15,-s.d+3.9),pan)
 camera.lookAt(s.x-follow*.52*(1-fall)+pan*(wide?2.65:0),
   cameraY*.89+1.26+fall*(.11*s.y-1.12)+pan*(.11*s.y-.48),
   -s.d-4.2*(1-fall)+pan*4.2)
 drawRamps(s.d)
 drawObstacles(course,s.d,camera)
 renderer.render(scene,camera)
}
