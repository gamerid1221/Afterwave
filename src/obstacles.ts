import {midnight,tideGates,storm,canyon,shortcut,spur} from './track.ts'
import {wallAt,wall} from './surf.ts'
import type {State} from './surf'
import type {Score} from './tricks'

export const hazards={
  jellyfish:{radius:.85,height:1.64,loss:.35},
  debris:{radius:1.35,height:1.6,loss:.60},
  coconut:{radius:.48,height:.73,loss:.15},
  log:{radius:1.6,height:.66,loss:.35},
  buoy:{radius:.55,height:1.65,loss:.30},
  fish:{radius:.8,height:.72,loss:.50},
  rock:{radius:1.45,height:2.1,loss:.75}
}
type Kind=keyof typeof hazards
type Surface=(x:number,d:number)=>number
const sequence:[Kind,number][]=[
  ['buoy',0],['fish',6],['rock',12.5],
  ['log',-4.5],['coconut',2],['buoy',9],
  ['rock',0],['log',6],['fish',12],
  ['coconut',-5],['buoy',4],['rock',10],
  ['fish',0],['rock',7.5],['log',13],
  ['rock',-4.5],['log',2.5],['coconut',8]
]
const reef:[Kind,number][]=[
  ['jellyfish',-2],['rock',10],['jellyfish',4],['rock',-5],['jellyfish',2],['rock',8],
  ['rock',1],['jellyfish',5],['rock',12],['jellyfish',-3],['rock',8],['jellyfish',2],
  ['rock',-5],['jellyfish',11],['jellyfish',3],['rock',1],['jellyfish',8],['rock',13]
]
const wrecks:[Kind,number][]=[
  ['debris',1],['rock',8],['buoy',-5],['rock',12],['debris',-4],['buoy',6],
  ['rock',1],['debris',10],['rock',-3],['debris',5],['buoy',12],['rock',-4],
  ['debris',-1],['rock',8],['debris',14],['buoy',2],['rock',-3],['debris',9]
]
const rapids:[Kind,number][]=[
  ['log',3],['rock',-3],['rock',10],['rock',2],['log',8],['rock',-3],
  ['rock',0],['log',5],['rock',11],['rock',3],['log',-2],['rock',10],
  ['log',7],['rock',1],['rock',11],['rock',4],['log',9],['rock',-3]
]
export function course(){
  return {gate:0,prize:0,spurHit:false,next:0,hit:false,closest:Infinity,over:false,
    message:'',timer:0,impact:0,origin:{x:0,y:0,d:0}}
}
export type Course=ReturnType<typeof course>
export function obstacle(index:number,distance:number,water:Surface){
  const [kind,line]=canyon&&index===18?['rock' as const,shortcut.x]:(midnight?reef:storm?wrecks:canyon?rapids:sequence)[index%sequence.length]
  const d=42+Math.floor(index/3)*36+(index%3)*8
  const phase=Math.max(-1,Math.min(1,(distance-d)/14))
  const x=kind==='jellyfish'?line+1.3*Math.sin(index+phase*2):kind==='fish'?line+phase*3:line
  const emerging=canyon&&kind==='rock'&&index!==18
  const lift=emerging?-2.3*Math.max(0,-phase)**2:kind==='fish'?1.65*(1-phase*phase)-.44:0
  const base=water(x,d)+lift
  const barrier=wallAt(d-22)
  const hidden=(midnight&&d>=232&&d<=250)||(canyon&&[16,17,19,20].includes(index))||!!barrier&&d>=barrier.lip-30&&d<=barrier.d+22
  return {kind,d,x,base,phase,line,hidden,...hazards[kind]}
}
export function encounter(c:Course,s:State,g:Score,water:Surface,dt:number){
  c.timer-=dt
  if(midnight){
    const ring=tideGates[c.gate]
    if(ring&&s.d>=ring.d){
      c.gate++
      if(s.air&&Math.hypot(s.x-ring.x,s.y+.8-ring.y)<ring.r){
        c.prize=ring.points
        c.message='Tide gate · Land a clean trick'
        c.timer=1
      }
    }
    if(c.prize&&!s.air){
      const earned=!g.loss&&!g.interrupted&&g.landedPoints>0
      if(earned)g.total+=c.prize
      c.message=earned?'Tide gate · +'+c.prize:'Gate missed · Clean trick needed'
      c.timer=1.6
      c.prize=0
    }
  }
  c.impact=Math.max(0,c.impact-dt)
  if(canyon&&!c.spurHit&&s.d>=251&&s.d<286){
    for(let i=0;i<9;i++){
      const ridge=spur(i)
      if(s.y>ridge.y+.35||Math.hypot((s.x-ridge.x)/2,(s.d-ridge.d)/3)>1)continue
      c.spurHit=true
      c.impact=.5
      c.origin={x:s.x,y:s.y,d:s.d}
      c.message='Rock ridge · −75% speed'
      c.timer=1
      s.speed*=.25
      g.interrupted=true
      break
    }
  }
  let o=obstacle(c.next,s.d,water)
  while(o.hidden)o=obstacle(++c.next,s.d,water)
  const dz=o.d-s.d
  if(dz>4)return
  // Logs lie across the slope, so use a capsule along the timber.
  const dx=Math.abs(o.x-s.x)
  const gap=o.kind==='log'?Math.hypot(Math.max(0,dx-1.25),dz)-.74:Math.hypot(dx,dz)-o.radius-.39
  const base=o.kind==='log'?water(Math.max(o.x-1.25,Math.min(o.x+1.25,s.x)),o.d):o.base
  const above=s.y>base+o.height
  const below=s.y+1.55<base
  if(!above&&!below)c.closest=Math.min(c.closest,gap)
  if(gap<=0&&!c.hit){
    if(above&&s.air)c.over=true
    if(!above&&!below){
      c.hit=true
      c.impact=.5
      c.origin={x:s.x,y:s.y,d:s.d}
      s.speed*=1-o.loss
      c.message=o.kind+' hit · −'+Math.round(o.loss*100)+'% speed'
      c.timer=.85
      g.clearBonus=0
      if(s.air)g.interrupted=true
    }
  }
  if(dz < -o.radius-.45){
    if(!c.hit&&c.over&&s.air){
      g.clearBonus=200
      c.message='Cleared · Land a trick for +200'
      c.timer=1
    }else if(!c.hit&&c.closest<=1){
      g.total+=150
      c.message='Near miss · +150'
      c.timer=.75
    }
    c.next++
    c.hit=c.over=false
    c.closest=Infinity
  }
}

export function hitWall(s:State){
  const b=wallAt(s.d)
  if(!b||Math.abs(s.d-b.d)>wall.depth/2+.5)return false
  if(s.air&&s.launchLip===b.lip&&s.y>wall.height)return false
  return true
}
