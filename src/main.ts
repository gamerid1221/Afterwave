import {trackKey,canyon,shortcut} from './track'
import {snapshot,record,playback,finishDistance,type Run} from './ghost'
import {course,obstacle,encounter,checkBarrier} from './obstacles'
let field=course()
const warning=document.querySelector('#warning')!
import {Quaternion} from 'three'
import {motion,launchPitch,comboMotion} from './motion'
import {newScore,updateScore,poseFor,rules,tricks,preview} from './tricks'
let score=newScore()
const total=document.querySelector('#total')!,combo=document.querySelector('#combo')!,trick=document.querySelector('#trick')!
import {start,step,touchDown,tune,crest,water,wallAt} from './surf'
import {draw} from './view'
let s=start(),last=performance.now(),lag=0
const rotation=new Quaternion()
let comboMotionFilter=comboMotion(),animation=motion(),previous={...s}
const keys=new Set<string>()
const track=trackKey+'-'+finishDistance
const status=document.querySelector('#race')!,summary=document.getElementById('summary')!
const meter=document.querySelector('progress')!
meter.max=finishDistance
let enabled=true,done=false,local=true
let best:Run|undefined
let saved:Run|undefined
let run:Run=begin()
function begin():Run{
 return {frames:[snapshot(s,poseFor(score),new Quaternion(),0,false)],score:0}
}
function capture(){
 const pose=animation.sample(1)
 run.frames.push(snapshot(s,pose,comboMotionFilter.sample(1,pose,rotation),score.total,field.impact>0))
}
function finish(){
 done=true
 run.score=score.total
 const improved=!best||run.score>best.score
 if(improved){
   saved=run
   record(track,run).then(value=>{
     if(value&&(!saved||value.score>saved.score))saved=value
   }).catch(()=>{local=false})
 }
 summary.textContent=(improved?'New personal best':'Finish')+' · '+run.score.toLocaleString()+' points · '+((run.frames.length-1)*tune.step).toFixed(2)+' s'
 summary.hidden=false
}
function restart(){
 best=saved
 done=false
 lag=0
 summary.hidden=true
 score=newScore()
 comboMotionFilter=comboMotion()
 animation=motion()
 previous={...s}
 run=begin()
}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='KeyG')enabled=!enabled
 if(e.code==='KeyR'){
   field=course()
   s=start()
   restart()
 }
 if(s.air&&!e.repeat&&(e.code==='KeyA'||e.code==='KeyD'))s.queued=e.code==='KeyA'?-1:1
 keys.add(e.code)
}
onkeyup=e=>{keys.delete(e.code)}
onblur=()=>keys.clear()
const speed=document.querySelector('#speed')!,hint=document.querySelector('#hint')!,msg=document.querySelector('section')!
function frame(now:number){
 const dt=Math.min(.1,(now-last)/1000)
 last=now
 lag+=dt
 while(!done&&lag>=tune.step){
 Object.assign(previous,s)
 const wasAir=s.air
 step(s,{turn:Number(keys.has('KeyD'))-Number(keys.has('KeyA')),pump:keys.has('ShiftLeft')||keys.has('ShiftRight'),jump:keys.has('Space')})
 if(checkBarrier(s,field)){
   restart()
   break
 }
 updateScore(score,wasAir,s.air,{
   spin:keys.has('KeyJ'),flip:keys.has('KeyK'),grab:keys.has('KeyL')
 },tune.step)
 if(canyon&&wasAir&&!s.air&&s.launchLip===shortcut.lip){
   if(Math.abs(s.x-shortcut.x)<shortcut.landing&&!score.loss&&!score.interrupted){
     score.total+=500
     field.message='Wave transfer · +500'
   }else{
     s.speed*=.68
     field.message='Rough transfer · −32% speed'
   }
   field.timer=1.6
 }
 if(wasAir&&!s.air)touchDown(s,score.degrees,score.loss,score.flipDegrees,rules.clean)
 encounter(field,s,score,water,tune.step)
 const pose=poseFor(score)
 const combined=s.air&&score.degrees>0&&score.flipDegrees>0
 const spin=combined&&keys.has('KeyJ')?launchPitch(pose.yaw):pose.yaw
 pose.yaw=(s.stance+s.skid)*Math.PI/180+(s.air?spin:0)
 pose.pitch=s.air&&keys.has('KeyK')?launchPitch(pose.pitch):s.air?pose.pitch:s.tilt*Math.PI/180
 comboMotionFilter.push(pose,combined)
 animation.push(pose)
 capture()
 if(s.d>=finishDistance)finish()
 lag-=tune.step
 }
 const alpha=done?1:lag/tune.step
 const visual={...s}
 for(const axis of ['x','y','d','heading','lean','vY','charge'] as const){
   visual[axis]=previous[axis]+(s[axis]-previous[axis])*alpha
 }
 const rendered=animation.sample(alpha)
 const ticks=run.frames.length-1
 const replay=enabled&&best?playback(best,ticks-1+alpha):undefined
 const rival=replay&&best&&ticks<best.frames.length&&Math.hypot(replay.state.x-s.x,replay.state.d-s.d)>.32?replay:undefined
 draw(visual,dt,rendered,comboMotionFilter.sample(alpha,rendered,rotation),field,rival)
 const delta=score.total-(replay?.state.score??0)
 meter.value=s.d
 status.textContent=Math.min(finishDistance,Math.floor(s.d))+' / '+finishDistance+' m  ·  '+(ticks*tune.step).toFixed(1)+' s'+
   (replay?'  ·  Ghost '+replay.state.score+'  ·  '+(delta>=0?'+':'')+delta+' pts':'')+
   (saved?'  ·  Best '+saved.score:'')+'  ·  G '+(enabled?'on':'off')+(local?'':'  ·  Session only')
 const nearby=Array.from({length:10},(_,i)=>obstacle(field.next+i,s.d,water)).filter(o=>!o.hidden)
 const next=nearby.find(o=>o.d>s.d&&Math.abs(o.line-s.x)<o.radius+2.5)??nearby[0]
 const distance=next.d-s.d
 const offset=next.line-s.x
 warning.textContent=field.timer>0?field.message:distance>0&&distance<48&&Math.abs(offset)<9?
   (offset<-2?'← ':offset>2?'→ ':'')+next.kind+' · '+Math.ceil(distance)+' m':''
 if(canyon&&s.d>190&&s.d<shortcut.lip&&field.timer<=0){
   warning.textContent='← Ramp shortcut · Main route →'
 }
 const barrier=wallAt(s.d)
 if(barrier&&s.d>barrier.lip-60&&s.d<barrier.lip&&field.timer<=0){
   const dx=barrier.x-s.x
   warning.textContent='Wall · '+(Math.abs(dx)<1.5?'Ramp aligned':dx>0?'Ramp right →':'← Ramp left')+' · '+Math.ceil(barrier.lip-s.d)+' m'
 }
 total.textContent=score.total.toLocaleString()
 combo.textContent='×'+score.multiplier
 const {labels,base}=preview(score)
 const chain=[...labels]
 if(score.grabHeld)chain.push("Holding · release L")
 if(score.reaching)chain.push(tricks.grab.name+' '+Math.floor(score.elapsed*100/tricks.grab.duration)+'%')
 trick.textContent=s.air?(chain.join(' + ')+(base?' · '+base+' base':'')):
   score.timer>0?score.notice:''
 speed.textContent=String(Math.round(s.speed*3.6))
 hint.textContent=s.tilt?'Hold '+(s.tilt>0?'D':'A')+' to level · '+Math.round(Math.abs(s.tilt))+'°':s.skid?'Hold '+(s.skid>0?'D':'A')+' to straighten · '+Math.round(Math.abs(s.skid))+'°':s.air?(s.queued?(s.queued<0?'Left queued':'Right queued'):'A / D queue landing turn'):s.ready>0?'Release Shift':Math.abs(s.x-crest(s.d))<3.4&&Math.abs(s.heading)>.15?'Space to pop':s.x>crest(s.d)?'A to return to the crest':s.heading>.25?'Climb to the foam':s.charge?'Carve right to climb':s.heading<-.18?'Hold Shift to load':'Turn left to drop in'
 if(done){hint.textContent='R to retry';trick.textContent=''}
 if(s.d>finishDistance-45)warning.textContent=done?'R · Retry':'Finish · '+Math.ceil(finishDistance-s.d)+' m'
 msg.textContent=done?'':score.notice&&score.timer>0?"":s.flash>0?s.feedback:''
 requestAnimationFrame(frame)
}
record(track).then(value=>{best=saved=value}).catch(()=>{local=false}).finally(()=>{
 last=performance.now()
 requestAnimationFrame(frame)
})
