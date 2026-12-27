import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:670}})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.addInitScript(()=>{
   window.waterSounds=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...args){
     if(this.buffer)window.waterSounds.push([this.buffer.duration,this.loop])
     return start.apply(this,args)
   }
   window.requestAnimationFrame=cb=>window.tick=cb
   const connect=AudioNode.prototype.connect
   AudioNode.prototype.connect=function(target,...args){
     if(target===this.context.destination){
       window.meter=this.context.createAnalyser()
       connect.call(this,window.meter)
     }
     return connect.call(this,target,...args)
   }
 })
 const level=async()=>{
   await page.waitForTimeout(500)
   return page.evaluate(()=>{
     const wave=new Float32Array(meter.fftSize)
     meter.getFloatTimeDomainData(wave)
     return Math.max(...wave.map(Math.abs))
   })
 }
 const slider=name=>page.locator('[data-volume="'+name+'"]')
 const change=(name,value)=>slider(name).fill(String(value))
 await page.goto('http://127.0.0.1:5173/')
 await page.getByRole('button',{name:'Settings'}).click()
 await page.waitForFunction(()=>window.meter?.context.state==='running',null,{polling:50})
 await page.screenshot({path:'docs/volume.jpg'})
 await change('music',0)
 const surf=await level()
 await change('effects',0)
 const muted=await level()
 await change('music',70)
 const music=await level()
 await change('master',0)
 const silent=await level()
 console.log({surf,muted,music,silent})
 assert.ok(surf>.0001&&music>.001&&muted<.00001&&silent<.00001)
 await change('master',59)
 await change('effects',46)
 await page.goto('http://127.0.0.1:5173/?tropical&ride')
 await page.waitForFunction(()=>!!window.tick,null,{polling:25})
 await page.locator('#pause').click()
 for(const [name,value] of [['music','70'],['master','59'],['effects','46']]){
   assert.equal(await slider(name).inputValue(),value)
 }
 assert.ok(await level()>.001)
 await change('music',0)
 await page.waitForFunction(()=>window.waterSounds.some(([d,loop])=>loop&&Math.abs(d-7)<.01),null,{polling:50})
 await page.route('**/src/view.ts*',route=>route.fulfill({contentType:'application/javascript',body:'export function draw(){}'}))
 await page.reload()
 await page.waitForFunction(()=>!!window.tick,null,{polling:25})
 await page.keyboard.down('d')
 await page.waitForFunction(()=>window.waterSounds.some(([d])=>Math.abs(d-7)<.01),null,{polling:50})
 await page.waitForTimeout(300)
 await page.evaluate(()=>{window.t=performance.now();for(let i=0;i<43;i++)window.tick(t+=100)})
 await page.keyboard.down('Space')
 await page.evaluate(()=>{for(let i=0;i<23;i++)window.tick(t+=100)})
 await page.keyboard.up('Space')
 await page.keyboard.up('d')
 await page.locator('#pause').click()
 assert.ok(await level()>.001)
 const sources=await page.evaluate(()=>window.waterSounds)
 assert.ok(sources.some(([d,loop])=>!loop&&Math.abs(d-7)<.01))
 assert.ok(sources.some(([d])=>Math.abs(d-2.3)<.01))
 await change('master',0)
 assert.ok(await level()<.00001)
 await page.getByText('Back to menu').click()
 await page.getByRole('button',{name:'Settings'}).click()
 assert.equal(await slider('master').inputValue(),'0')
 assert.equal(await slider('music').inputValue(),'0')
 assert.deepEqual(errors,[])
 console.log('Volume settings persisted in both directions')
}finally{await browser.close()}
