import {storm,midnight,canyon,paradise,inMenu,lightningRate,waterfallDistances,bridges,finishDistance} from './track'
import {bounds} from './surf'
import type {obstacle} from './obstacles'

const theme=inMenu?'menu':storm?'storm':midnight?'midnight':canyon?'canyon':paradise?'tropical':'music'
const ambience=storm?'rain':midnight?'aurora':canyon?'falls':paradise?'palms':null
const themeGain={music:.52,menu:1.87,tropical:1.33,canyon:1.07,storm:.87,midnight:.81}
const ambienceGain={rain:2.3,aurora:.53,falls:1.08,palms:17,thunder:1.25}

const levels={master:80,music:38,effects:75}
type Bus=keyof typeof levels
const buses=Object.keys(levels) as Bus[]
for(const key of buses){
 try{
   const value=localStorage.getItem('aw-volume-'+key)
   if(value!==null&&Number.isFinite(+value))levels[key]=Math.max(0,Math.min(100,+value))
 }catch{}
}

function mixer(){
 const ctx=new AudioContext()
 const gain=(output:AudioNode,value=0)=>{
   const node=ctx.createGain()
   node.gain.value=value
   node.connect(output)
   return node
 }
 const master=gain(ctx.destination)
 const music=gain(master),effects=gain(master)
 const channels={master,music,effects}
 const adjust=(param:AudioParam,target:number,period=.026)=>{
   param.setTargetAtTime(target,ctx.currentTime,period)
 }
 function volume(){
   for(const key of buses){
     const param=channels[key].gain
     const now=ctx.currentTime,value=param.value
     param.cancelScheduledValues(now)
     param.setValueAtTime(value,now)
     param.linearRampToValueAtTime(levels[key]/100,now+.035)
   }
 }
 volume()
 const sea=gain(effects,storm?5:3.6)
 const score=gain(music,themeGain[theme])
 async function load(name:string){
   const response=await fetch('./audio/'+name+'.wav')
   if(!response.ok)throw Error(name+' unavailable')
   return ctx.decodeAudioData(await response.arrayBuffer())
 }
 async function loop(name:string,output:GainNode){
   const buffer=await load(name)
   // Short fades remove discontinuities when the source wraps.
   for(let ch=0;ch<buffer.numberOfChannels;ch++){
     const samples=buffer.getChannelData(ch)
     const n=Math.floor(buffer.sampleRate*(name===theme?.008:.085))
     for(let i=0;i<n;i++){
       samples[i]*=i/n
       samples[samples.length-1-i]*=i/n
     }
   }
   const node=ctx.createBufferSource()
   node.buffer=buffer
   node.loop=true
   node.connect(output)
   node.start()
   return node
 }
 void loop('surf',sea).catch(console.warn)
 void loop(theme,score).catch(console.warn)

 // Load only the active scene. A shared clock keeps thunder aligned with the shader.
 const locationPan=ctx.createStereoPanner()
 locationPan.connect(effects)
 const layer=gain(locationPan)
 let lastDistance=0
 const tunnels=[59,186,263,464,559,686,763,964]
 function scenery(x:number,d:number){
   // Trigger only as the board crosses a landmark, never while sitting still.
   const from=lastDistance
   lastDistance=d
   if(d<=from||d>finishDistance||ctx.state!=='running')return
   const crosses=(marker:number)=>from<marker&&d>=marker
   if(canyon&&bridges.some(crosses)){
     rush(340,.24,.72)
     ping(182,92,.68,.065)
     ping(182,92,.76,.035,.16)
   }
   if(storm){
     const wreck=Math.floor((d-81)/78)
     if(crosses(81+78*wreck)){
       ping(165,87,.62,.095)
       ping(193,126,.48,.055,.18)
       rush(420,.18,.94)
     }
   }
   if(midnight){
     if(tunnels.some(m=>crosses(m-12))){
       ping(295,880,1.25,.07)
       ping(442,1320,1.55,.045,.18)
     }
     if(Math.floor(from/28.2)!==Math.floor(d/28.2)){
       const edge=Math.min(x-bounds.left,bounds.right-x)
       ping(1680,1671,.8,.044/(1+edge*.09))
     }
   }
   if(paradise&&Math.floor((from-33)/81)!==Math.floor((d-33)/81)){
     ping(1120,1090,1.2,.055)
     ping(1660,1650,1,.029,.12)
   }
 }
 let thunder:AudioBuffer|undefined,lastFlash=-1
 if(ambience)void loop(ambience,layer).catch(console.warn)
 if(storm)void load('thunder').then(buffer=>{thunder=buffer}).catch(console.warn)
 function environment(x:number,d:number,time:number){
   if(!ambience)return
   scenery(x,d)
   let strength=1,side=0
   if(canyon){
     let closest=Infinity
     for(const [i,distance] of waterfallDistances.entries()){
       const dx=(i%2?bounds.right+2:bounds.left-2)-x
       const range=Math.hypot(dx,distance-d)
       if(range<closest){
         closest=range
         side=.78*dx/Math.max(1,range)
       }
     }
     strength=1/(1+(closest/25)**3)
   }else if(storm){
     const flash=Math.floor((time-.42)*lightningRate/(2*Math.PI))
     if(flash>lastFlash&&thunder&&ctx.state==='running'){
       lastFlash=flash
       burst(thunder,0,thunder.duration,ambienceGain.thunder,.94+Math.random()*.12)
     }
     strength=.86+.14*Math.sin(time*.83)
   }else if(midnight){
     strength=.76+.24*Math.sin(time*.58)
     side=.48*Math.sin(time*.27)
   }else{
     strength=.6+.4*Math.cos((d-32)*Math.PI/22)
     side=.46*Math.cos((d-32)*Math.PI/44)
   }
   adjust(layer.gain,ambienceGain[ambience]*strength,.14)
   adjust(locationPan.pan,side,.16)
 }

 // Reuse a single noise buffer for the board, wind and short splashes.
 const noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate)
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
 function rush(frequency:number,volume:number,duration=0){
   const node=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
   const output=gain(effects,volume)
   node.buffer=noise
   node.loop=true
   filter.type='bandpass'
   filter.frequency.value=frequency
   filter.Q.value=.72
   node.connect(filter).connect(output)
   node.start(0,Math.random())
   if(duration){
     const now=ctx.currentTime
     output.gain.setValueAtTime(0,now)
     output.gain.linearRampToValueAtTime(volume,now+.016)
     output.gain.exponentialRampToValueAtTime(.0001,now+duration)
     filter.frequency.exponentialRampToValueAtTime(frequency*.32,now+duration)
     node.stop(now+duration)
   }
   return {output,filter}
 }
 const pan=ctx.createStereoPanner()
 pan.connect(effects)
 const wake=gain(pan)
 let spray:AudioBufferSourceNode|undefined,splash:AudioBuffer|undefined
 let loading=false,lastCarve=-1
 function loadWater(){
   if(loading)return
   loading=true
   void loop('spray',wake).then(node=>{spray=node}).catch(console.warn)
   void load('splash').then(buffer=>{splash=buffer}).catch(console.warn)
 }
 function burst(buffer:AudioBuffer,offset:number,duration:number,level:number,rate:number){
   const source=ctx.createBufferSource()
   const amp=gain(effects)
   const now=ctx.currentTime
   source.buffer=buffer
   source.playbackRate.value=rate
   source.connect(amp)
   amp.gain.setValueAtTime(0,now)
   amp.gain.linearRampToValueAtTime(level,now+.018)
   amp.gain.setTargetAtTime(0,now+duration*.58/rate,duration*.09/rate)
   source.start(now,offset,duration)
 }
 // A second, lower layer keeps the board cutting through water between spray peaks.
 const rail=rush(1300,0),wind=rush(500,0),hull=rush(320,0)
 let nextChop=0
 function pass(o:ReturnType<typeof obstacle>,x:number){
   if(o.hidden||o.d>=finishDistance||ctx.state!=='running')return
   const dx=o.x-x
   const level=1/(1+Math.abs(dx)*.17)
   if(level<.24)return
   const side=Math.max(-.9,Math.min(.9,dx/7))
   switch(o.kind){
     case 'jellyfish':
       ping(430,1240,.23,.15*level,0,side)
       ping(740,350,.44,.12*level,.105,side)
       ping(1340,1870,.3,.055*level,.21,side)
       break
     case 'fish':
       if(splash)burst(splash,.26,.86,1.7*level,1.42)
       break
     case 'buoy':
       ping(866,852,.56,.08*level,0,side)
       ping(1304,1298,.33,.038*level,.025,side)
       break
     case 'debris':case 'log':case 'coconut':
       ping(o.kind==='debris'?215:335,93,.19,.11*level,0,side)
       if(o.kind==='debris')ping(140,85,.31,.08*level,.09,side)
       break
     case 'rock':
       rush(canyon?390:810,.26*level,.52)
       if(canyon)ping(106,53,.33,.1*level,0,side)
   }
 }
 function ride(speed:number,lean:number,air:boolean){
   const flow=Math.min(1,speed/34)
   const carve=Math.abs(lean)
   adjust(wake.gain,air?0:flow*(1.55+1.65*carve),.065)
   adjust(pan.pan,-lean*.52,.09)
   if(spray?.buffer){
     adjust(spray.playbackRate,1.02+1.12*flow+.17*carve,.14)
     if(!air&&carve>.6&&flow>.25&&ctx.currentTime-lastCarve>.85){
       burst(spray.buffer,Math.random()>.5?.29:1.31,.59,.79,1.48+Math.random()*.31)
       lastCarve=ctx.currentTime
     }
   }
   if(!air&&flow>.25&&ctx.currentTime>=nextChop){
     nextChop=ctx.currentTime+(.24-.15*flow)*(.8+Math.random()*.4)
     rush(1050+Math.random()*1600,flow*(.065+.05*carve),.13)
   }
   adjust(hull.output.gain,air?0:.19*flow,.055)
   adjust(hull.filter.frequency,280+flow*630,.085)
   adjust(rail.output.gain,air?0:flow*(.103+.076*carve),.045)
   adjust(rail.filter.frequency,770+flow*1990+Math.abs(lean)*1100,.09)
   adjust(wind.output.gain,flow*(air?.2:.105),.12)
 }
 function ping(from:number,to:number,length:number,level:number,delay=0,side=0){
   const spatial=ctx.createStereoPanner()
   spatial.pan.value=side
   spatial.connect(effects)
   const osc=ctx.createOscillator(),amp=gain(spatial)
   const t=ctx.currentTime+delay
   osc.frequency.setValueAtTime(from,t)
   osc.frequency.exponentialRampToValueAtTime(to,t+length)
   amp.gain.setValueAtTime(0,t)
   amp.gain.linearRampToValueAtTime(level,t+.009)
   amp.gain.exponentialRampToValueAtTime(.0001,t+length)
   osc.connect(amp)
   osc.start(t)
   osc.stop(t+length)
 }
 function cue(kind:Cue,impact=10){
   if(ctx.state!=='running'||!levels.effects||!levels.master)return
   switch(kind){
     case 'tick':ping(510,440,.18,.14);break
     case 'go':ping(740,1100,.46,.16);break
     case 'jump':
       if(spray?.buffer)burst(spray.buffer,1.33,.81,1.65,1.24)
       rush(2700,.15,.42);ping(120,550,.32,.045);break
     case 'grab':ping(390,195,.13,.14);break
     case 'turn':rush(730,.21,.39);break
     case 'land':{
       const force=Math.min(1,Math.abs(impact)/15)
       if(splash){
         // Keep the short impact controlled while bringing up the foam tail.
         burst(splash,.092,1.96,.43+.25*force,1.08-.2*force)
         burst(splash,.22,1.72,1.15+.95*force,.94+Math.random()*.14)
       }
       rush(950,splash?.17:.36,.53);rush(3400,.15,.72)
       break
     }
     case 'hit':case 'wall':
       rush(560,.54,.61);ping(kind==='hit'?176:112,42,.54,.38)
       if(splash)burst(splash,.21,1.95,kind==='wall'?2.5:1.35,.91)
       if(kind==='wall')rush(2400,.33,1.35)
       break
     case 'points':ping(660,890,.24,.11);break
     case 'combo':ping(660,880,.32,.14);ping(990,1320,.38,.1,.09);break
     case 'record':case 'finish':
       ping(425,850,.54,.18);ping(850,1275,.65,.14,.18)
       if(kind==='record')ping(1275,1700,.88,.13,.37)
       break
   }
 }
 function resting(){
   ride(0,0,false)
   adjust(sea.gain,2.7,.18)
   adjust(layer.gain,0,.22)
 }
 function racing(){
   loadWater()
   adjust(sea.gain,storm?5:midnight?3:canyon?4:3.6,.18)
 }
 return {ctx,volume,cue,ride,resting,racing,environment,pass}
}
type Cue='tick'|'go'|'jump'|'grab'|'turn'|'land'|'hit'|'wall'|'points'|'combo'|'record'|'finish'
export let sound:ReturnType<typeof mixer>|undefined
function enable(){
 if(document.hidden||!window.AudioContext)return
 try{
   sound??=mixer()
   if(sound.ctx.state!=='running')void sound.ctx.resume().catch(()=>{})
 }catch(error){console.warn('Audio unavailable',error)}
}
for(const event of ['pointerdown','keydown','click'])window.addEventListener(event,enable,true)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)void sound?.ctx.suspend()
 else if(sound)enable()
})
export function startAudio(){
 enable()
 sound?.racing()
}
export function volumeControls(){
 const label={master:'Master volume',music:'Music',effects:'Sound effects'}
 return buses.map(key=>'<label class="line volume">'+label[key]+'<input type="range" data-volume="'+key+'" min="0" max="100" value="'+levels[key]+'"><output>'+levels[key]+'%</output></label>').join('')
}
document.addEventListener('input',event=>{
 const slider=event.target
 if(!(slider instanceof HTMLInputElement)||!slider.dataset.volume)return
 const key=slider.dataset.volume as Bus
 levels[key]=slider.valueAsNumber
 slider.nextElementSibling!.textContent=levels[key]+'%'
 sound?.volume()
 try{localStorage.setItem('aw-volume-'+key,slider.value)}catch{}
})
document.addEventListener('change',event=>{
 if(event.target instanceof HTMLInputElement&&event.target.dataset.volume==='effects')sound?.cue('points')
})
