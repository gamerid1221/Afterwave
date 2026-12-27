import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await page.addInitScript(()=>{
   window.tick=null
   window.requestAnimationFrame=cb=>window.tick=cb
   window.playing=[]
   window.pulses=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...args){
     playing.push(this)
     return start.apply(this,args)
   }
   const tone=OscillatorNode.prototype.start
   OscillatorNode.prototype.start=function(...args){
     pulses.push(this)
     return tone.apply(this,args)
   }
 })
 await page.route('**/src/view.ts*',async route=>{
   const res=await route.fetch()
   const body=(await res.text()).replace('renderer.render(scene, camera);','')
   await route.fulfill({response:res,body})
 })
 for(const [map,ambient] of Object.entries({menu:'surf',tropical:'palms',canyon:'falls',midnight:'aurora',storm:'rain'})){
   await page.goto('http://127.0.0.1:5173/'+(map==='menu'?'':'?'+map))
   if(map!=='menu')await page.waitForFunction(()=>!!window.tick,null,{polling:50})
   await page.keyboard.press('Enter')
   await page.waitForFunction(menu=>playing.filter(n=>n.loop).length>=(menu?2:5)&&playing.some(n=>n.buffer.duration===32),map==='menu',{polling:50,timeout:8000})
   const urls=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name.split('/').pop()))
   for(const key of [map,ambient])assert.ok(urls.includes(key+'.wav'),key)
   if(map==='menu')continue
   await page.waitForTimeout(300)
   await page.evaluate(()=>{
     window.t=performance.now()
     for(let i=0;i<24;i++)window.tick(window.t+=100)
   })
   await page.waitForTimeout(400)
   const stats=await page.evaluate(()=>({
     rate:playing.find(n=>n.loop&&n.buffer.duration===7).playbackRate.value,
     thunder:playing.some(n=>n.buffer.duration===4.5),pulses:pulses.length
   }))
   console.log(map,stats)
   assert.ok(stats.rate>1.25)
   assert.equal(stats.thunder,map==='storm')
   if(map==='midnight')assert.ok(stats.pulses>=3)
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
