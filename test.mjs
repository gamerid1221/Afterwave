import {start,step,water,tune} from './src/surf.ts'
import assert from 'node:assert/strict'
function ride(mode,fps=120){
 const s=start()
 let peak=0,boost=0
 for(let frame=0;frame<5*fps;frame++)for(let j=0;j<120/fps;j++){
 const i=frame*120/fps+j
 step(s,{turn:i<72?-1:i<336?1:i<400?-1:0,pump:mode==='spam'?i%6<3:mode==='pump'&&i>=72&&i<120,jump:i===312})
 if(i===120)boost=s.speed
 peak=Math.max(peak,s.y-water(s.x,s.d))
 assert.ok(s.y>=water(s.x,s.d))
 }
 return {peak,boost,s}
}
const run=ride('pump')
console.log(run)
assert.ok(run.boost>ride('glide').boost+3)
assert.equal(ride('spam').boost,ride('glide').boost)
assert.ok(run.peak>2.5&&!run.s.air)
for(const fps of [30,60,120])assert.deepEqual(ride('pump',fps),run)
const tick=(s,turn,jump=false)=>step(s,{turn,pump:false,jump})
for(const direction of [-1,1]){
 const s=start()
 for(let i=0;i<90;i++)tick(s,direction)
 const reverse={...s},x=s.x
 for(let i=0;i<48;i++)tick(s,0)
 assert.ok(direction*(s.x-x)>1 && direction*s.heading>.18)
 for(let i=0;i<12;i++)tick(reverse,-direction)
 assert.ok(reverse.heading*direction>.15)
 for(let i=0;i<24;i++)tick(reverse,-direction)
 assert.ok(reverse.heading*direction<0)
 const flight=start()
 flight.x=7
 flight.d=36
 flight.y=water(7,flight.d)
 flight.heading=direction*.4
 tick(flight,direction,true)
 assert.ok(flight.air)
 const neutral={...flight}
 for(let i=0;i<300&&flight.air;i++){
   tick(flight,i===10?-direction:0)
   tick(neutral,0)
   for(const key of ['x','d','y','heading','air'])assert.equal(flight[key],neutral[key])
 }
 assert.ok(!flight.air)
 for(let i=0;i<40;i++)tick(flight,0)
 assert.ok(flight.heading*direction<0)
 for(let i=0;i<150;i++)tick(flight,0)
 assert.equal(flight.heading,0)
}

import {newScore,updateScore,preview} from './src/tricks.ts'
const style=newScore()
function hold(key,ticks){
 for(let i=0;i<ticks;i++)updateScore(style,true,true,key?{[key]:true}:{},1/120)
}
function land(){
 updateScore(style,true,false,{},1/120)
 updateScore(style,false,true,{},1/120)
}
hold('spin',72)
hold('grab',36)
assert.equal(style.total,0)
assert.equal(preview(style).base,400)
assert.equal(style.multiplier,1.5)
hold(null,15)
land()
assert.equal(style.total,750)
assert.equal(style.multiplier,1)
hold('grab',36)
assert.equal(style.pending,75)
hold('flip',14)
land()
const afterSkid=style.total
assert.ok(afterSkid>750&&afterSkid<950)
hold('spin',36)
hold(null,16)
assert.equal(preview(style).base,100)
land()
assert.equal(style.total,afterSkid+125)
hold('flip',72)
land()
assert.equal(style.total,afterSkid+325)

import {touchDown} from './src/surf.ts'
for(const angle of [75,90,125,180,360,450,540]){
 const g=newScore(),s=start()
 for(let i=0;i<angle/5;i++)updateScore(g,true,true,{spin:true},1/120)
 for(let i=0;i<15;i++)updateScore(g,true,true,{},1/120)
 assert.equal(g.degrees,angle)
 const base=preview(g).base
 updateScore(g,true,false,{},1/120)
 touchDown(s,g.degrees,g.loss)
 if(angle%180===0){
   assert.equal(s.skid,0)
   assert.equal(s.speed,tune.cruise)
   assert.equal(g.total,Math.round(base*1.25))
 }else{
   assert.ok(s.speed<tune.cruise&&g.total<base&&g.total>0)
   const offset=s.skid
   for(let i=0;i<90;i++)tick(s,0,true)
   assert.equal(s.skid,offset)
   assert.ok(!s.air)
   for(let i=0;i<60&&s.skid;i++)tick(s,Math.sign(offset))
   assert.equal(s.skid,0)
 }
}

import {poseFor} from './src/tricks.ts'
for(const release of [true,false]){
 const g=newScore()
 for(let i=0;i<105;i++){
   updateScore(g,true,true,{grab:true},1/120)
   if(i>17)assert.equal(poseFor(g).grab,1)
 }
 assert.equal(g.pending,150)
 assert.equal(g.chain.length,1)
 if(release){
   for(let i=0;i<16;i++)updateScore(g,true,true,{},1/120)
   assert.equal(poseFor(g).grab,0)
 }
 updateScore(g,true,false,{grab:!release},1/120)
 assert.equal(poseFor(g).grab,0)
 assert.equal(g.total,release?188:150)
}

for(const degrees of [90,180,270,360,450,720]){
 const g=newScore(),s=start()
 for(let i=0;i<degrees/5;i++){
   if(i===10)for(let j=0;j<12;j++)updateScore(g,true,true,{},1/120)
   updateScore(g,true,true,{flip:true},1/120)
 }
 for(let i=0;i<15;i++)updateScore(g,true,true,{},1/120)
 assert.equal(g.flipDegrees,degrees)
 assert.equal(preview(g).labels.length,1)
 assert.equal(poseFor(g).pitch,degrees*Math.PI/180)
 updateScore(g,true,false,{},1/120)
 touchDown(s,g.degrees,g.loss,g.flipDegrees)
 if(degrees%360===0){
   assert.equal(g.total,degrees/360*500)
   assert.equal(s.tilt,0)
 }else{
   assert.ok(s.tilt && s.speed<tune.cruise && g.loss>0)
   const tilt=s.tilt
   for(let i=0;i<30;i++)tick(s,0,true)
   assert.equal(s.tilt,tilt)
   for(let i=0;i<90&&s.tilt;i++)tick(s,Math.sign(tilt))
   assert.equal(s.tilt,0)
 }
}

for(const [spin,flip] of [[90,0],[0,90]]){
 const rider=start()
 assert.equal(rider.speed,tune.cruise)
 touchDown(rider,spin,.6,flip)
 assert.ok(Math.abs(rider.speed/tune.cruise-.82)<1e-6)
 for(let i=0;i<60;i++)tick(rider,0)
 assert.ok(rider.speed>tune.cruise*.73)
}

const mix=newScore()
function mixTick(keys,n){
 for(let i=0;i<n;i++)updateScore(mix,true,true,keys,1/120)
}
mixTick({spin:true,flip:true,grab:true},60)
assert.equal(poseFor(mix).grab,1)
assert.equal(mix.degrees,180)
assert.equal(mix.flipDegrees,180)
mixTick({spin:true},36)
assert.equal(poseFor(mix).grab,0)
assert.equal(mix.degrees,360)
assert.equal(mix.flipDegrees,180)
mixTick({flip:true},36)
assert.equal(mix.degrees,360)
assert.equal(mix.flipDegrees,360)
assert.equal(preview(mix).base,800)
assert.equal(mix.multiplier,2)
mixTick({},15)
updateScore(mix,true,false,{},1/120)
assert.equal(mix.total,2000)

for(const side of [-1,1]){
 const rider=start()
 rider.x=8+side*7
 rider.y=water(rider.x,0)
 rider.speed=23
 for(let i=0;i<120;i++){
   const before=rider.speed
   tick(rider,-side)
   assert.ok(rider.speed>=before)
 }
}

import {motion,blendAngle} from './src/motion.ts'
const animation=motion()
for(let i=1;i<=8;i++)animation.push({yaw:i*.1,pitch:i*.1,grab:0})
for(const axis of ['yaw','pitch']){
 assert.ok(Math.abs(animation.sample(.75)[axis]-animation.sample(.25)[axis]-.05)<1e-9)
}
for(let i=0;i<5;i++)animation.push({yaw:.8,pitch:.8,grab:0})
assert.ok(Math.abs(animation.sample(.5).pitch-.8)<1e-9)
assert.ok(Math.abs(blendAngle(2*Math.PI-.1,0,.5)-(2*Math.PI-.05))<1e-9)

import {airBlend,launchPitch} from './src/motion.ts'
assert.equal(airBlend(0),0)
assert.equal(airBlend(2),1)
assert.ok(launchPitch(.1)<.05)
for(let i=1;i<=72;i++){
 const pitch=i*Math.PI/36
 assert.ok(launchPitch(pitch)>launchPitch(pitch-Math.PI/36))
 if(i>=18)assert.equal(launchPitch(pitch),pitch)
}

import {comboMotion} from './src/motion.ts'
import {Quaternion,Euler,PlaneGeometry} from 'three'
const filter=comboMotion(),baseMotion=motion()
const out=new Quaternion()
let prior=new Quaternion()
for(let i=0;i<100;i++){
 const pose={yaw:Math.min(72,i)*Math.PI/36,pitch:Math.min(54,i)*Math.PI/36,grab:0}
 baseMotion.push(pose)
 filter.push(pose,true)
 for(const alpha of [0,.25,.5,.75]){
   filter.sample(alpha,baseMotion.sample(alpha),out)
   assert.ok(prior.angleTo(out)<.06)
   prior.copy(out)
 }
}
assert.ok(out.angleTo(new Quaternion().setFromEuler(new Euler(1.5*Math.PI,2*Math.PI,0,'YXZ')))<1e-6)
const plane=new PlaneGeometry(110,130,220,260)
plane.rotateX(-Math.PI/2)
assert.equal(plane.attributes.position.getZ(221)-plane.attributes.position.getZ(0),.5)

import {course,obstacle,encounter} from './src/obstacles.ts'
for(const [index,loss] of [[0,.30],[1,.50],[2,.75],[16,.35],[9,.15]]){
 const c=course(),r=start(),g=newScore()
 c.next=index
 const o=obstacle(index,0,water)
 r.x=o.line
 r.d=o.d
 r.y=water(r.x,r.d)
 encounter(c,r,g,water,tune.step)
 encounter(c,r,g,water,tune.step)
 assert.ok(c.hit)
 assert.equal(r.speed,tune.cruise*(1-loss))
 const speed=r.speed
 for(let i=0;i<120;i++)tick(r,0)
 assert.ok(r.speed>speed)
}
for(const mode of ['near','far','clear','collision']){
 const c=course(),r=start(),g=newScore()
 r.air=['clear','collision'].includes(mode)
 r.x=mode==='near'?1.3:mode==='far'?5:0
 for(let i=0;i<60;i++){
   r.d=39+i*.1
   r.y=water(r.x,r.d)+(mode==='clear'?4:0)
   if(r.air)updateScore(g,true,true,{spin:i<36},tune.step)
   encounter(c,r,g,water,tune.step)
 }
 if(r.air)updateScore(g,true,false,{},tune.step)
 assert.equal(c.next,1)
 assert.equal(g.total,mode==='near'?150:mode==='clear'?325:0)
}

import {bounds} from './src/surf.ts'
for(const side of [-1,1]){
 const r=start()
 for(let i=0;i<900;i++)tick(r,side)
 assert.equal(r.x,side<0?bounds.left:bounds.right)
}
for(let i=0;i<18;i++){
 const o=obstacle(i,0,water)
 assert.ok(o.line>=bounds.left&&o.line<=bounds.right)
 assert.equal(obstacle(i+3,0,water).d-o.d,36)
}

import {ramp,floorAt} from './src/surf.ts'
for(const [i,x] of ramp.lines.entries()){
 const r=start()
 r.x=x
 r.d=ramp.first+i*ramp.spacing-ramp.length-1
 r.y=water(x,r.d)
 for(let n=0;n<100&&!r.air;n++){
   tick(r,0)
   if(!r.air)assert.equal(r.y,floorAt(x,r.d))
 }
 assert.ok(r.air&&r.vY>9)
 for(let n=0;n<300&&r.air;n++)tick(r,0)
 assert.ok(!r.air)
}
const bypass=start()
bypass.d=ramp.first-10
bypass.x=3
bypass.y=water(3,bypass.d)
for(let i=0;i<220;i++){
 tick(bypass,0)
 assert.equal(bypass.air,false)
}

import {wallAt,wall} from './src/surf.ts'
import {hitWall} from './src/obstacles.ts'
for(const i of [0,2,4]){
 const lip=ramp.first+i*ramp.spacing
 const b=wallAt(lip)
 assert.ok(b)
 assert.equal(wallAt(lip+ramp.spacing),null)
 for(const speed of [6,18.5,27,tune.cruise,tune.maxSpeed]){
   const r=start(),c=course()
   r.d=lip-10
   r.x=b.x
   r.speed=speed
   r.y=water(r.x,r.d)
   for(let j=0;j<550&&r.d<b.d+3;j++){
     tick(r,0)
     assert.equal(hitWall(r),false)
     if(Math.abs(r.d-b.d)<1)assert.ok(r.air&&r.y>wall.height)
   }
   assert.ok(r.d>b.d+2)
 }
 for(const x of [bounds.left,b.x,bounds.right]){
   const r=start()
   Object.assign(r,{x,d:b.d,air:true,y:20})
   assert.ok(hitWall(r))
   assert.equal(r.d,b.d)
 }
}

import {snapshot,playback} from './src/ghost.ts'
const ghostRider=start()
const plain={yaw:0,pitch:0,grab:0}
const frameAt=(d,score)=>snapshot({...ghostRider,d},plain,new Quaternion(),score,false)
const ghostRun={frames:[frameAt(100,0),frameAt(101,100),frameAt(70,100)],score:100}
assert.equal(playback(ghostRun,.5).state.d,100.5)
assert.equal(playback(ghostRun,.5).state.score,0)
assert.equal(playback(ghostRun,1.9).state.d,101)
assert.equal(playback(ghostRun,2).state.d,70)
assert.equal(playback(ghostRun,500).state.score,100)
