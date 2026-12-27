import {storm,canyon,shortcut} from './track.ts'
export const bounds={left:-15,right:31}
export const tune={step:1/120, cruise:23, maxSpeed:34, impactScale:.30, skidDrag:.22, grip:9, glideTime:.95, reverseTime:.23, tapTime:.34, turn:.45, lateralLimit:5.5, pump:4.6, pop:7.5, gravity:15}
export const clamp=(x:number,a=0,b=1)=>Math.max(a,Math.min(x,b))
export function crest(d:number){return 8+1.6*Math.sin(d*.048)+(storm?.68*Math.sin(.17*d)+.22*Math.sin(.39*d):0)}
export function current(d:number){return storm?2.55*Math.sin(.058*d+.4):0}
export function water(x:number,d:number){
 const u=x-crest(d)
 if(storm){
   // A narrow pitching face and a long trailing shoulder share a smooth peak.
   const set=Math.sin(.066*d)
   const height=8.65+1.95*set+.75*Math.sin(.187*d+2)+.28*Math.cos(.47*d)
   const width=u<0?5.9-.72*set+.55*Math.sin(.126*d):15+1.8*Math.sin(.095*d)
   const round=1.55+.42*Math.sin(.35*d)
   const profile=Math.exp((round-Math.sqrt(u*u+round*round))/width)
   const chop=.18*Math.sin(.7*x+.27*d)+.12*Math.cos(.47*d-.35*x)+.065*Math.sin(1.31*x-.76*d)
   return height*profile+chop+.34*Math.sin(.28*x+.109*d)
 }
 const second=canyon?3.6*Math.exp(-((x+2.5)**2)/12)*Math.exp(-((d-301)**2)/1200):0
 return second+(5.6+.48*Math.sin(.112*d))*Math.exp(-u*u/(u>0?35:73))+.13*Math.sin(.46*x+.3*d)+.1*Math.cos(.51*d-.18*x)
}
export const ramp={length:8,width:4.6,height:2.1,first:102,spacing:144,lines:[0,canyon?shortcut.x:-4.5,6,-5,10,2.5]}
export function rampAt(d:number){
 const index=Math.max(0,Math.ceil((d-ramp.first)/ramp.spacing))
 return {required:index%2===0,x:ramp.lines[index%ramp.lines.length],lip:ramp.first+index*ramp.spacing}
}
export const wall={gap:19,height:storm?12:8.5,depth:3}
export function wallAt(d:number){
 const r=rampAt(d-wall.gap-wall.depth)
 return r.required?{...r,d:r.lip+wall.gap}:null
}
export function deck(x:number,d:number,r=rampAt(d)){
 const t=clamp(1+(d-r.lip)/ramp.length)
 const edge=clamp((ramp.width/2-Math.abs(x-r.x))/.8)
 return ramp.height*t*t*edge*edge*(3-2*edge)
}
export function floorAt(x:number,d:number){
 return water(x,d)+deck(x,d)
}
export function start(){return {launchLip:-1,x:0,d:0,y:water(0,0),speed:tune.cruise,heading:0,lean:0,vY:0,stance:0,skid:0,tilt:0,air:false,queued:0,tap:0,lastTurn:0,charge:0,buffer:0,lastJump:false,loadDir:0,ready:0,feedback:'',flash:0}}
export type State=ReturnType<typeof start>
export type Input={turn:number,pressed?:number,pump:boolean,jump:boolean}
export function touchDown(s:State,degrees:number,loss:number,flip=0,clean=20){
 const angle=s.stance+degrees
 s.stance=(Math.round(angle/180)*180)%360
 if(!loss)return
 s.skid=angle-Math.round(angle/180)*180
 s.tilt=flip-Math.round(flip/360)*360
 if(Math.abs(s.tilt)<=clean)s.tilt=0
 if(Math.abs(s.skid)<=clean)s.skid=0
 s.speed*=1-loss*tune.impactScale
 s.queued=s.tap=s.buffer=0
 s.flash=0
}
export function step(s:State,k:Input){
 const t=tune.step, old=s.y
 s.flash-=t
 if(s.skid||s.tilt){
   // Slide forward under drag until the player rotates either end into line.
   s.lastJump=k.jump
   s.d+=Math.cos(s.heading)*s.speed*t
   s.x=clamp(s.x+Math.sin(s.heading)*s.speed*t,bounds.left,bounds.right)
   s.y=floorAt(s.x,s.d)
   s.speed=Math.max(2,s.speed*(1-tune.skidDrag*t))
   s.lean*=.9
   if(s.tilt){
     s.tilt-=k.turn*300*t
     if(Math.abs(s.tilt)>180)s.tilt-=Math.sign(s.tilt)*360
     if(Math.abs(s.tilt)<6)s.tilt=0
     return
   }
   s.skid-=k.turn*195*t
   if(Math.abs(s.skid)>90){
     s.skid-=Math.sign(s.skid)*180
     s.stance=180-s.stance
   }
   if(Math.abs(s.skid)<6)s.skid=0
   return
 }
 s.buffer=k.jump&&!s.lastJump?.19:s.buffer-t
 s.lastJump=k.jump
 const pressed=k.pressed || (k.turn!==s.lastTurn?k.turn:0)
 s.lastTurn=k.turn
 if(s.air){
   // Only a fresh press queues a turn. Keep the takeoff velocity and pose.
   if(pressed)s.queued=pressed
 }else{
   if(k.turn||s.tap<=0)s.queued=0
   const turn=k.turn||s.queued
   s.tap=Math.max(0,s.tap-t)
   s.lean+=(turn-s.lean)*(turn?10:5)*t
   if(turn && turn*s.heading>=0){
     s.heading+=(s.lean*tune.turn-s.heading)*t*tune.grip
   }else{
     const unwind=tune.turn*t/(turn?tune.reverseTime:tune.glideTime)
     s.heading-=clamp(s.heading,-unwind,unwind)
   }
 }
 const approach=rampAt(s.d)
 const lateral=clamp(Math.sin(s.heading)*s.speed,-tune.lateralLimit,tune.lateralLimit)
 // Fixed edges stop outward travel without steering the rider back.
 s.x=clamp(s.x+(lateral+(s.air?0:current(s.d)))*t,bounds.left,bounds.right)
 s.d+=Math.sqrt(s.speed**2-lateral**2)*t
 const crossed=s.d>approach.lip
 const lift=crossed?deck(s.x,approach.lip,approach):0
 const launch=!s.air&&lift>.25
 const floor=launch?water(s.x,s.d)+lift:floorAt(s.x,s.d), lip=crest(s.d)
 function signal(label:string){s.feedback=label;s.flash=.75}
 if(s.air){
   s.vY-=tune.gravity*t
   s.y+=s.vY*t
   if(s.y<=floor){
     s.air=false
     s.tap=s.queued?tune.tapTime:0
     s.y=floor
     const error=Math.abs(s.heading)
     s.speed*=1-.15*clamp((error-.42)/.86)
     signal(error<.45?'Clean landing':'Touchdown')
   }
   return
 }
 s.y=floor
 const slope=(floor-old)/(s.speed*t)
 const acceleration=(tune.cruise-s.speed)*.47-8*slope-1.15*s.lean**2
 // Keep momentum through small ripples on the way to either side of the lip.
 const climbing=slope>0 || (lip-s.x)*lateral>0
 s.speed+=t*(climbing?Math.max(0,acceleration):acceleration)
 if(k.pump){
   if(!s.charge)s.loadDir=s.heading
   s.charge=clamp(s.charge+2*t)
   if(s.loadDir<-.25&&s.heading>.05){s.ready=.4;s.loadDir=0}
 }else{
   if(s.charge>.4&&s.ready>0&&s.x<lip-2&&s.x>lip-16){
     s.speed+=s.charge*tune.pump
     signal('Pump')
   }
   s.charge=0
   s.ready=0
 }
 s.ready-=t
 s.speed=clamp(s.speed,5,tune.maxSpeed)
 if(launch||(s.buffer>0&&Math.abs(s.x-lip)<3.4&&Math.abs(s.heading)>.15)){
   s.air=true
   s.queued=s.tap=0
   s.vY=launch?7+lift*1.55:tune.pop+clamp(slope,0,.6)*s.speed*.65
   s.launchLip=launch?approach.lip:-1
   if(canyon&&s.launchLip===shortcut.lip){
     s.vY=11.5
     s.speed=tune.maxSpeed
   }
   if(launch&&approach.required){
     // Target a safe crossing height at the wall even after a slow approach.
     s.speed=Math.max(17,s.speed)
     const time=wall.gap/Math.sqrt(s.speed**2-lateral**2)
     s.vY=Math.max(s.vY,(wall.height+2.6-s.y)/time+tune.gravity*time/2)
   }
   s.buffer=s.charge=s.ready=0
   signal(launch?'Ramp launch':'Air')
 }
}
