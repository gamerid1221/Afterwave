import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:650}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
 // Simulate fixed frames and render the frames around the finish on software WebGL.
 await page.route('**/src/view.ts*',async route=>{
   const res=await route.fetch()
   const body=(await res.text()).replace('renderer.render(scene, camera);','window.rider=s;window.distance=s.d;window.flying=s.air;if(window.paint)renderer.render(scene,camera);')
   await route.fulfill({response:res,body})
 })
 for(const length of [300,500,1000]){
   await page.goto('http://127.0.0.1:5173/?tropical&meters='+length)
   await page.waitForFunction(()=>!!window.tick,null,{polling:50})
   const crossing=await page.evaluate(length=>{
     window.time=performance.now()
     const panel=document.querySelector('#summary')
     for(let i=0;i<900&&!panel.textContent;i++){
       const d=window.distance||0
       const x=d<305?0:d<490?6:d<740?10:0
       const s=window.rider
       if(s){
         const error=x-s.x-s.heading*5
         for(const [code,dir] of [['KeyD',1],['KeyA',-1]]){
           window.dispatchEvent(new KeyboardEvent(dir*error>.6?'keydown':'keyup',{code}))
         }
       }
       window.tick(window.time+=100)
     }
     return [window.distance,panel.hidden,panel.textContent,window.flying]
   },length)
   console.log(length,crossing)
   assert.ok(crossing[0]>=length&&crossing[1]&&crossing[2].includes('Retry'))
   const advance=n=>page.evaluate(n=>{
     while(n--){window.paint=n===0;window.tick(window.time+=100)}
     return window.distance
   },n)
   assert.ok(await advance(6)>crossing[0])
   assert.ok(await page.locator('#summary').isHidden())
   const next=await advance(7)
   await page.waitForTimeout(1800)
   assert.ok(await page.locator('#summary').isVisible())
   assert.ok(await advance(18)>next)
   assert.equal(await page.textContent('#summary'),crossing[2])
   await page.screenshot({path:'docs/finish-'+length+'.jpg'})
   const end=await page.evaluate(async length=>{
     const {record}=await import('/src/ghost.ts')
     return (await record('tropical-preview-'+length)).frames.at(-1).d
   },length)
   assert.ok(end>=length&&end<length+1)
   await page.getByRole('button',{name:'Retry'}).click()
   assert.equal(await page.locator('#summary').isVisible(),false)
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
