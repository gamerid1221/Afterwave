import {volumeControls} from './audio'
import {record,finishDistance} from './ghost'
import {inMenu,distances} from './track'

const maps=[
 ['tropical','Tropical Paradise','Easy','Carve past sunlit temples and launch from the ramps to clear both walls.'],
 ['canyon','Rocky Canyon','Medium','Follow the rapids or take the left ramp to transfer across the ridge.'],
 ['storm','Storm Breaker','Hard','Read the shifting current and line up your jumps between the wrecks.'],
 ['midnight','Midnight Tide','Expert','Find the gold gates and land a clean trick for bonus points.']
]

const photos=['tropical','canyon','storm','midnight'].map(id=>new URL(`../docs/${id}-clean.jpg`,import.meta.url).href)
const names=['tropical-preview','rocky-canyon','storm-breaker','midnight-tide']
const main=document.querySelector('main')!,sea=document.getElementById('sea')!
let distance=finishDistance
const scores=new Map<string,string>()
function selector(){
 return '<div class="lengths" role="group" aria-label="Distance">'+distances.map(m=>
   '<button data-meters="'+m+'" aria-pressed="'+(distance===m)+'">'+m.toLocaleString('en-US')+' m</button>').join('')+'</div>'
}
function loadScores(){
 names.forEach(async name=>{
   const key=name+'-'+distance
   if(scores.has(key))return
   scores.set(key,'—')
   const best=await record(key).catch(()=>undefined)
   if(best)scores.set(key,best.score.toLocaleString()+' pts')
   if(location.hash==='#records')render()
 })
}
let index=0
const button=(name:string,page:string,style='')=>'<button class="'+style+'" data-page="'+page+'">'+name+'</button>'
const nav='<nav><button class="logo" data-page="home"><svg viewBox="0 0 52 30"><path d="M0 27L22 2H33L11 27M18 27L36 6L52 27H41L36 20L30 27"/></svg>AFTERWAVE</button><div class="row">'+button('Tracks','tracks')+button('Records','records')+button('Settings','settings')+'</div></nav>'

const opening='./lagoon-opening.jpg'
let requested=''
let rotation:number|undefined
function backdrop(src:string){
 if(requested===src)return
 requested=src
 const image=new Image()
 image.alt=''
 image.src=src
 image.decode().then(()=>{
   if(requested!==src)return
   const previous=Array.from(sea.children)
   sea.append(image)
   if(!previous.length)return
   const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:2200
   // Leave outgoing layers opaque behind the new image, even on rapid changes.
   const fade=image.animate([{opacity:0},{opacity:1}],{duration,easing:'ease-in-out'})
   fade.onfinish=()=>previous.forEach(layer=>layer.remove())
 }).catch(()=>{if(requested===src&&src!==photos[0])backdrop(photos[0])})
}
function render(){
 const page=location.hash.slice(1)||'home'
 const [key,title,difficulty,tip]=maps[index]
 clearInterval(rotation)
 backdrop(page==='tracks'?photos[index]:opening)
 if(page==='home'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let slide=0
   const scenes=[...photos,opening]
   rotation=window.setInterval(()=>backdrop(scenes[slide++%scenes.length]),6500)
 }
 sea.className=['records','settings'].includes(page)?'dim':''
 const tiles='<div class="pick">'+maps.map(([id,name,level],i)=>
   '<button aria-pressed="'+(index===i)+'" data-index="'+i+'" class="tile '+(index===i?'active':'')+'" style="background-image:url('+photos[i]+')"><b>0'+(i+1)+' / '+level+'</b><span>'+name+'</span></button>').join('')+'</div>'
 let content=''
 if(page==='tracks'){
   content='<div><small>Track 0'+(index+1)+'　 /　 '+difficulty+'</small><h1>'+title.split(' ').join('<br>')+'</h1><p>'+tip+'</p><div class="row">'+selector()+'<a class="cta" href="?'+key+'&ride&meters='+distance+'">Ride track　→</a></div></div>'+tiles
 }else if(page==='records'){
   loadScores()
   content='<div class="panel"><small>Personal bests</small><h2>Records</h2>'+selector()+maps.map((m,i)=>'<div class="line">'+m[1]+'<span>'+scores.get(names[i]+'-'+distance)+'</span></div>').join('')+'<div class="row">'+button('Choose track','tracks','cta')+'</div></div>'
 }else if(page==='settings'){
   content='<div class="panel"><h2>Settings</h2>'+volumeControls()+'<label class="line">Personal ghost<input type="checkbox" id="ghost"></label><label class="line">Point pop-ups<input type="checkbox" id="popups"></label><div class="row">'+button('Done','home','cta')+'</div></div>'
 }else{
   content='<div><small>Solo surf　 /　 Four tracks</small><h1>Afterwave</h1><div class="row">'+button('Choose track　→','tracks','cta')+'<a class="soft" href="?practice&ride">Practice</a></div></div>'
 }
 main.innerHTML=nav+content+'<div class="bottom label">A D　 Carve　　 Shift　 Pump　　 Space　 Pop　　 J K L　 Tricks</div>'
 main.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach(el=>{
   el.checked=preference(el.id)
   el.onchange=()=>{try{localStorage.setItem('aw-'+el.id,String(el.checked))}catch{}}
 })
}
function select(i:number){
 index=(i+maps.length)%maps.length
 render()
 main.querySelector<HTMLButtonElement>('.active')!.focus()
}
export function preference(key:string){
 try{return localStorage.getItem('aw-'+key)!=='false'}catch{return true}
}
if(inMenu){
 document.title='Afterwave'
 main.hidden=sea.hidden=false
 main.onclick=e=>{
   const target=(e.target as Element).closest('button')
   if(target?.dataset.meters){
     distance=Number(target.dataset.meters)
     render()
     main.querySelector<HTMLButtonElement>('[data-meters][aria-pressed=true]')?.focus()
   }else if(target?.dataset.index!==undefined)select(Number(target.dataset.index))
   else if(target?.dataset.page)location.hash=target.dataset.page
 }
 onhashchange=render
 onkeydown=e=>{
   if(e.key==='Escape')location.hash='home'
   if(location.hash!=='#tracks')return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight')select(index+(e.key==='ArrowRight'?1:-1))
 }
 render()

}else{
 document.getElementById('hud')!.hidden=false
 import('./main')
}
