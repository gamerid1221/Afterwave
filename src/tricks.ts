import {storm,midnight} from './track.ts'
export const tricks = {
  half:{name:'180°',points:100},
  full:{name:'360°',points:250},
  flip:{name:'Backflip',points:400},
  grab:{name:'Board grab',points:150,duration:.28}
}
type Trick=keyof typeof tricks
type Actions={spin?:boolean,flip?:boolean,grab?:boolean}
export const rules={variety:.5,repeat:.5,perfectMargin:.10,combinedRate:.6,spinRate:600,flipRate:600,clean:midnight?11:storm?14:20,maxLoss:.6}
export type Pose={yaw:number,pitch:number,grab:number}
export function newScore(){
  return {total:0,landedPoints:0,interrupted:false,clearBonus:0,pending:0,multiplier:1,history:[] as Trick[],chain:[] as string[],
    reaching:false,elapsed:0,degrees:0,flipDegrees:0,grabHeld:false,
    notice:'',timer:0,settled:0,loss:0}
}
export type Score=ReturnType<typeof newScore>
export function poseFor(g:Score):Pose {
  const pose={yaw:g.degrees*Math.PI/180,pitch:g.flipDegrees*Math.PI/180,grab:0}
  if(g.reaching){
    const t=g.elapsed/tricks.grab.duration
    pose.grab=Math.sin(Math.PI*.5*Math.min(1,2*t))
  }
  if(g.grabHeld)pose.grab=1
  return pose
}
function award(g:Score,id:Trick,points=tricks[id].points){
  const repeat=g.history.filter(t=>t===id).length
  g.pending+=Math.round(points*rules.repeat**repeat)
  g.history=[...g.history,id].slice(-4)
}
function finish(g:Score,id:'grab'){
  award(g,id)
  g.chain.push(tricks[id].name)
  g.settled=0
  g.reaching=false
  g.grabHeld=true
}
// Revalue a continuous spin from its total angle, including any stop and restart.
function spinValue(g:Score){
  const deg=Math.round(g.degrees)
  const half=tricks.half.points,full=tricks.full.points
  const remainder=deg%360
  const fraction=remainder<=180?half*remainder/180:half+(full-half)*(remainder-180)/180
  const points=deg<45?0:Math.round(Math.floor(deg/360)*full+fraction)
  return {id:deg>=270?'full':'half',points} as const

}
export function preview(g:Score){
  const {id,points}=spinValue(g)
  const spin=Math.round(points*rules.repeat**g.history.filter(t=>t===id).length)
  const labels=g.degrees?[Math.round(g.degrees)+'°',...g.chain]:[...g.chain]
  if(g.flipDegrees)labels.unshift('Flip '+Math.round(g.flipDegrees)+'°')
  const flip=g.flipDegrees<45?0:Math.round(g.flipDegrees/360*tricks.flip.points*rules.repeat**g.history.filter(t=>t==='flip').length)
  const count=Number(flip>0)+new Set(g.chain).size+Number(points>0)
  return {labels,base:g.pending+spin+flip,multiplier:1+rules.variety*Math.max(0,count-1)}
}
export function updateScore(g:Score,wasAir:boolean,air:boolean,keys:Actions,dt:number){
  g.timer-=dt
  if(!wasAir&&air)Object.assign(g,newScore(),{total:g.total,history:g.history})
  if(!air&&!wasAir)return
  g.settled+=dt
  if(air){
    const rotationTime=dt*(keys.spin&&keys.flip?rules.combinedRate:1)
    if(keys.spin)g.degrees+=rules.spinRate*rotationTime
    if(keys.flip)g.flipDegrees+=rules.flipRate*rotationTime
    if(keys.spin||keys.flip||keys.grab)g.settled=0
  }
  if(!keys.grab){
    g.grabHeld=g.reaching=false
    g.elapsed=0
  }else if(air&&!g.grabHeld){
    g.reaching=true
    g.elapsed+=dt
    if(g.elapsed>=tricks.grab.duration)finish(g,'grab')
  }
  const {labels,base,multiplier}=preview(g)
  g.multiplier=multiplier
  if(air)return
  const error=Math.abs(g.degrees-180*Math.round(g.degrees/180))
  const tilt=Math.abs(g.flipDegrees-360*Math.round(g.flipDegrees/360))
  const worst=Math.min(90,Math.max(error,tilt))
  g.loss=rules.maxLoss*Math.max(0,(worst-rules.clean)/(90-rules.clean))
  if(g.flipDegrees>=45)g.history=[...g.history,'flip' as const].slice(-4)
  const {id,points}=spinValue(g)
  if(points)g.history=[...g.history,id].slice(-4)
  if(g.interrupted){
    g.notice='Collision · Combo lost'
  }else if(g.reaching){
    g.notice='Missed trick · Combo lost'
  }else if(labels.length){
    const perfect=!g.loss&&g.settled>=rules.perfectMargin
    const earned=Math.round(base*multiplier*(perfect?1.25:1)*(1-g.loss))
    const bonus=earned&&!g.loss?g.clearBonus:0
    g.landedPoints=earned
    g.total+=earned+bonus
    const grade=g.loss?'Skid −'+Math.round(g.loss*100)+'% · ':perfect?'Perfect +25% · ':''
    g.notice=labels.join(' + ')+' ×'+multiplier+' · '+grade+'+'+earned+(bonus?' · Clear +'+bonus:'')
  }
  g.timer=2.3
  g.grabHeld=false
  g.reaching=false
  g.pending=0
  g.multiplier=1
  g.chain=[]
}
