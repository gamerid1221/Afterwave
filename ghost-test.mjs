import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:960,height:540}})
 page.on('pageerror',console.error)
 await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
 await page.route('**/src/view.ts*',async route=>{
   const res=await route.fetch()
   const body=(await res.text()).replace('renderer.render(scene, camera);','if(window.paint)renderer.render(scene,camera);')
   await route.fulfill({response:res,body})
 })
 async function paint(){
   await page.evaluate(()=>{window.paint=true;window.tick(time+=100);window.paint=false})
 }
 async function load(){
   await page.goto('http://127.0.0.1:5173/?practice')
   await page.waitForFunction(()=>!!window.tick,null,{polling:25})
   await page.evaluate(()=>{window.time=performance.now();window.tick(time)})
 }
 const advance=n=>page.evaluate(n=>{while(n--&&document.querySelector('#summary').hidden)window.tick(time+=100)},n)
 await load()
 await page.evaluate(()=>{
   for(let i=0;i<320;i++){
     const distance=parseInt(document.querySelector('#race').textContent)
     if(distance>=325)break
     window.tick(time+=100)
   }
 })
 await page.keyboard.down('d')
 await advance(13)
 await page.keyboard.up('d')
 await advance(160)
 const summary=page.locator('#summary')
 assert.ok(await summary.isVisible())
 console.log(await summary.textContent())
 assert.match(await summary.textContent(),/personal best/i)
 await page.evaluate(()=>{for(let i=0;i<16;i++)window.tick(time+=100)})
 await paint()
 await page.waitForTimeout(1700)
 const finish=await page.screenshot({type:'jpeg',quality:93})
 await load()
 await page.keyboard.down('a')
 await advance(6)
 await page.keyboard.up('a')
 await advance(3)
 console.log(await page.locator('#race').textContent())
 assert.match(await page.locator('#race').textContent(),/Ghost/)
 await page.evaluate(async()=>{
   const {record}=await import('/src/ghost.ts')
   const best=await record('practice-500')
   for(const score of [best.score-1,best.score]){
     const kept=await record('practice-500',{score,frames:best.frames.slice(0,1)})
     if(kept.frames.length!==best.frames.length)throw Error('Record overwritten')
   }
   if(await record('other-track'))throw Error('Wrong track')
   const improved=await record('practice-500',{score:best.score+1,frames:best.frames})
   if(improved.score!==best.score+1)throw Error('Improved score not saved')
 })
 await paint()
 const ghost=await page.screenshot({type:'jpeg',quality:93})
 await page.keyboard.press('g')
 await advance(1)
 assert.doesNotMatch(await page.locator('#race').textContent(),/Ghost/)
 await page.keyboard.press('r')
 await page.keyboard.press('g')
 await advance(1)
 assert.match(await page.locator('#race').textContent(),/Ghost/)
 await page.evaluate(()=>window.time=performance.now())
 await advance(31)
 await page.keyboard.down('a')
 await advance(10)
 await page.keyboard.up('a')
 await advance(58)
 assert.match(await summary.textContent(),/Respawn/)
 await page.getByText('Respawn').click()
 await page.evaluate(()=>window.time=performance.now())
 await advance(1)
 assert.match(await page.locator('#race').textContent(),/Ghost/)
 assert.equal(await page.locator('#total').textContent(),'0')
 writeFileSync('docs/ghost.jpg',ghost)
 writeFileSync('docs/finish500.jpg',finish)
}finally{await browser.close()}
