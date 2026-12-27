import {sound,startAudio,volumeControls} from './audio'
import {preference} from './menu'
import {current} from './surf'
import {midnight,storm,trackKey,canyon,shortcut} from './track'
import {snapshot,record,playback,finishDistance,type Run} from './ghost'
import {course,obstacle,encounter,hitWall} from './obstacles'
let field=course()
const warning=document.querySelector('#warning')!
import {Quaternion} from 'three'
import {motion,launchPitch,comboMotion} from './motion'
import {newScore,updateScore,poseFor,rules,tricks,preview} from './tricks'
let score=newScore()
const total=document.querySelector('#total')!,combo=document.querySelector('#combo')!,trick=document.querySelector('#trick')!
import {start,step,touchDown,tune,crest,water,wallAt,bounds,clamp} from './surf'
import {draw} from './view'
let s=start(),last=performance.now(),lag=0
const rotation=new Quaternion()
let comboMotionFilter=comboMotion(),animation=motion(),previous={...s}
const keys=new Set<string>()
const track=trackKey+'-'+finishDistance
const status=document.querySelector('#race')!,summary=document.getElementById('summary')!
const meter=document.querySelector('progress')!
meter.max=finishDistance
let enabled=preference("ghost"),done=false,local=true
let best:Run|undefined
let saved:Run|undefined
let run:Run=begin()
const count=document.getElementById('count')!,points=document.getElementById('points')!
const hud=document.getElementById('hud')!
const popups=preference('popups')
let countdown=new URLSearchParams(location.search).has('ride')?3:0
let previousSoundD=0
let paused=false,hits=0,landed=0,highest=1
let wallTime=0,returnTimer=0
const fallenRotation=new Quaternion()
function crash(){
 sound?.resting()
 sound?.cue("wall")
 done=true
 showActions('Respawn',restart)
 wallTime=performance.now()
 summary.insertAdjacentHTML('afterbegin','<div id="returnTimer">Menu in <span>5</span></div>')
 returnTimer=window.setTimeout(()=>location.replace('./'),5000)
}
function drawCrash(dt:number){
 const elapsed=performance.now()-wallTime
 const remaining=Math.max(0,5000-elapsed)
 const counter=document.querySelector<HTMLElement>('#returnTimer span')!
 counter.textContent=String(Math.ceil(remaining/1000))
 counter.style.setProperty('--left',remaining/50+'%')
 const t=Math.min(1,elapsed/640)
 const fall=t*t*(3-2*t)
 const d=s.d-1.7*fall
 const y=s.y+(water(s.x,d)-s.y)*fall+.035*Math.sin(elapsed*.005)*fall
 const fallen={...s,d,y,air:false,heading:s.heading*(1-fall),vY:0,lean:0,charge:0,tilt:0}
 fallenRotation.copy(rotation).slerp(new Quaternion(),fall)
 draw(fallen,dt,{grab:0,pitch:0,yaw:0},fallenRotation,field,undefined,fall)
}
function pop(node:HTMLElement,text:string,duration:number){
 node.getAnimations().forEach(a=>a.cancel())
 node.innerHTML=text
 const motion=node.animate([
  {opacity:.8,transform:'translate(-50%,-45%) scale(.68)'},
  {opacity:1,transform:'translate(-50%,-50%) scale(1.12)',offset:.14},
  {opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.32},
  {opacity:1,transform:'translate(-50%,-54%) scale(1)',offset:.74},
  {opacity:node===count?1:0,transform:node===count?'translate(-50%,-50%) scale(.94)':'translate(-50%,-70%) scale(.9)'}
 ],duration)
 motion.onfinish=()=>{if(node!==count||!countdown)node.textContent=''}
}
function showActions(action:string,callback:()=>void,heading?:string,details=''){
 keys.clear()
 count.textContent=points.textContent=''
 hud.hidden=true
 const actions='<button class="cta">'+action+'</button><a class="soft" href="./">Back to menu</a>'
 summary.classList.toggle('wall-actions',!heading)
 summary.setAttribute('aria-label',heading||'Wall hit')
 summary.innerHTML=heading?
   '<div class="panel"><small>Afterwave　 /　 '+Math.floor(Math.min(s.d,finishDistance))+' m</small><h2>'+heading+'</h2>'+details+'<div class="row">'+actions+'</div></div>':actions
 summary.classList.toggle("results",!!glide)
 summary.hidden=!!glide
 const button=summary.querySelector('button')!
 button.onclick=callback
 if(!glide)button.focus()
}
function pause(){
 if(done)return
 paused=!paused
 if(paused){
   sound?.resting()
   showActions('Resume',pause,'Paused',volumeControls())
 }
 else{
   sound?.racing()
   summary.hidden=true;summary.replaceChildren()
   hud.hidden=false
   last=performance.now()
   if(countdown)count.textContent=String(Math.ceil(countdown))
 }
}
document.getElementById('pause')!.onclick=()=>{document.getElementById('pause')!.blur();pause()}

function begin():Run{
 return {frames:[snapshot(s,poseFor(score),new Quaternion(),0,false)],score:0}
}
function capture(){
 const pose=animation.sample(1)
 run.frames.push(snapshot(s,pose,comboMotionFilter.sample(1,pose,rotation),score.total,field.impact>0))
}
// Animate a copy after the finish. Never append the glide to the timed run.
let glide:ReturnType<typeof start>|undefined
let glideTime=0
const settledRotation=new Quaternion()
function coastAfterFinish(dt:number){
 if(!glide)return
 const rider=glide
 glideTime+=dt
 const before=rider.speed
 if(!rider.air){
   rider.speed*=Math.exp(-dt*.64)
   rider.heading*=Math.exp(-dt*2.7)
 }
 const lateral=clamp(Math.sin(rider.heading)*before,-tune.lateralLimit,tune.lateralLimit)
 rider.x=clamp(rider.x+dt*lateral,bounds.left,bounds.right)
 rider.d+=dt*Math.sqrt(Math.max(0,before*before-lateral*lateral))
 const surface=water(rider.x,rider.d)
 if(rider.air){
   rider.y+=dt*(rider.vY-.5*tune.gravity*dt)
   rider.vY-=tune.gravity*dt
   if(rider.y<=surface){rider.air=false;sound?.cue('land',rider.vY)}
 }
 if(!rider.air)rider.y=surface+.04*Math.sin(glideTime*2.4)*(1-Math.exp(-glideTime))
 rider.lean+=(.19*Math.sin(glideTime*2.2)-rider.lean)*(1-Math.exp(-dt*4))
 rider.charge*=Math.exp(-dt*6)
 field.impact=Math.max(0,field.impact-dt)
 rotation.slerp(settledRotation,1-Math.exp(-dt*5))
 const pose=animation.sample(1)
 pose.grab*=Math.exp(-glideTime*6)
 pose.pitch*=Math.exp(-glideTime*5)
 const pan=clamp(glideTime/2.4)
 draw(rider,dt,pose,rotation,field,undefined,0,pan*pan*(3-2*pan))
 if(glideTime>=1.1&&summary.hidden){
   summary.hidden=false
   summary.querySelector('button')!.focus({preventScroll:true})
 }
}
function finish(){
 done=true
 glide={...s}
 glideTime=0
 settledRotation.setFromAxisAngle({x:0,y:1,z:0},s.stance*Math.PI/180)
 run.score=score.total
 const improved=!best||run.score>best.score
 sound?.resting()
 sound?.cue(improved?"record":"finish")
 if(improved){
   saved=run
   record(track,run).then(value=>{
     if(value&&(!saved||value.score>saved.score))saved=value
   }).catch(()=>{local=false})
 }
 const stat=(label:string,value:string|number)=>'<div class="line">'+label+'<b>'+value+'</b></div>'
 showActions('Retry',restart,improved?'New personal best':'Finish',
   stat('Style',run.score.toLocaleString()+' points')+stat('Time',((run.frames.length-1)*tune.step).toFixed(2)+' s')+
   stat('Highest combo','×'+highest)+stat('Tricks landed',landed)+stat('Obstacles hit',hits)+
   stat('Previous best',best?best.score.toLocaleString():'—')+'<p><a href="./?meters='+finishDistance+'#tracks">Choose track →</a></p>')
}
function restart(){
 previousSoundD=0
 sound?.resting()
 glide=undefined
 summary.classList.remove("results")
 clearTimeout(returnTimer)
 returnTimer=0
 s=start()
 field=course()
 keys.clear()
 hits=landed=0
 highest=1
 countdown=3
 last=performance.now()
 hud.hidden=false
 count.textContent=points.textContent=""
 best=saved
 done=false
 lag=0
 summary.hidden=true;summary.replaceChildren()
 score=newScore()
 comboMotionFilter=comboMotion()
 animation=motion()
 previous={...s}
 run=begin()
}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='Escape'){pause();return}
 if(paused||done)return
 if(e.code==="Space"&&e.target===document.getElementById("pause"))return
 if(e.code==='Space')e.preventDefault()
 if(e.code==='KeyG')enabled=!enabled
 if(e.code==='KeyR'){restart();return}
 if(s.air&&!e.repeat&&(e.code==='KeyA'||e.code==='KeyD'))s.queued=e.code==='KeyA'?-1:1
 keys.add(e.code)
}
onkeyup=e=>{keys.delete(e.code)}
onblur=()=>keys.clear()
const speed=document.querySelector('#speed')!,hint=document.querySelector('#hint')!,msg=document.querySelector('section')!
function frame(now:number){
 const elapsed=Math.max(0,(now-last)/1000)
 const dt=Math.min(.1,elapsed)
 last=now
 if(returnTimer)drawCrash(dt)
 else if(glide)coastAfterFinish(dt)
 if(done||paused){requestAnimationFrame(frame);return}
 const waiting=countdown>0
 if(waiting){
   countdown=Math.max(0,countdown-elapsed)
   const digit=String(Math.ceil(countdown))
   if(!countdown){sound?.racing();sound?.cue('go');pop(count,'GO!',660)}
   else if(count.textContent!==digit){sound?.cue('tick');pop(count,digit,1000)}
 }else lag+=dt
 const beforeScore=score.total
 while(!done&&lag>=tune.step){
 Object.assign(previous,s)
 const wasAir=s.air
 step(s,{turn:Number(keys.has('KeyD'))-Number(keys.has('KeyA')),pump:keys.has('ShiftLeft')||keys.has('ShiftRight'),jump:keys.has('Space')})
 if(hitWall(s)){
   crash()
   requestAnimationFrame(frame)
   return
 }
 if(!wasAir&&s.air)sound?.cue('jump')
 if(wasAir&&!s.air)sound?.cue('land',s.vY)
 const holding=score.grabHeld
 const rotating=score.degrees+score.flipDegrees>0
 const comboAtLanding=wasAir&&!s.air?preview(score).multiplier:1
 updateScore(score,wasAir,s.air,{
   spin:keys.has('KeyJ'),flip:keys.has('KeyK'),grab:keys.has('KeyL')
 },tune.step)
 if(!holding&&score.grabHeld)sound?.cue('grab')
 if(!rotating&&score.degrees+score.flipDegrees>0)sound?.cue('turn')
 if(wasAir&&!s.air&&score.landedPoints){
   highest=Math.max(highest,comboAtLanding)
   landed+=Number(score.degrees>=45)+Number(score.flipDegrees>=45)+Number(score.elapsed>=tricks.grab.duration||score.notice.includes(tricks.grab.name))
 }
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
 const impact=field.impact
 encounter(field,s,score,water,tune.step)
 if(field.impact>impact){hits++;sound?.cue('hit')}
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
 const gained=score.total-beforeScore
 if(!done&&!waiting)sound?.ride(s.speed,s.lean,s.air)
 if(gained>0&&!done)sound?.cue(gained>=300?'combo':'points')
 if(gained>0&&popups&&!done)pop(points,'+'+gained.toLocaleString()+'<small>STYLE</small>',1180)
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
 const flow=current(s.d)
 status.textContent=(midnight?'Midnight Tide · ':storm?'Storm Breaker · '+(s.air?'Airborne':'Drift '+(flow<0?'← ':'→ ')+Math.abs(flow).toFixed(1)+' m/s')+' · ':'')+Math.min(finishDistance,Math.floor(s.d))+' / '+finishDistance+' m  ·  '+(ticks*tune.step).toFixed(1)+' s'+
   (replay?'  ·  Ghost '+replay.state.score+'  ·  '+(delta>=0?'+':'')+delta+' pts':'')+
   (saved?'  ·  Best '+saved.score:'')+'  ·  G '+(enabled?'on':'off')+(local?'':'  ·  Session only')
 const nearby=Array.from({length:10},(_,i)=>obstacle(field.next+i,s.d,water)).filter(o=>!o.hidden)
 if(!waiting&&!done){
   for(const o of nearby){
     if(previousSoundD<o.d-7&&s.d>=o.d-7)sound?.pass(o,s.x)
   }
   previousSoundD=s.d
 }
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
 if(s.d>finishDistance-45&&(!barrier||s.d>barrier.d+2))warning.textContent=done?'R · Retry':'Finish · '+Math.ceil(finishDistance-s.d)+' m'
 msg.textContent=done?'':score.notice&&score.timer>0?"":s.flash>0?s.feedback:''
 requestAnimationFrame(frame)
}
startAudio()
record(track).then(value=>{best=saved=value}).catch(()=>{local=false}).finally(()=>{
 last=performance.now()
 requestAnimationFrame(frame)
})
