import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
const shots=new Map()
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1280,height:720}})
page.on('pageerror',console.error)
await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
await page.route('**/src/view.ts*',async route=>{
 const res=await route.fetch()
 const body=(await res.text()).replace('renderer.render(scene, camera);',`
 if(window.portrait){
   camera.position.set(s.x+1.35,s.y+2.23,-s.d-2.57)
   camera.lookAt(s.x,s.y+.83,-s.d)
 }
 renderer.render(scene,camera);`)
 await route.fulfill({response:res,body})
})
await page.goto('http://127.0.0.1:5173/?tropical')
await page.waitForFunction(()=>!!window.tick,null,{polling:25})
await page.evaluate(()=>{window.time=performance.now();window.tick(time)})
for(const [name,frames,keys] of [['rider',3,[]],['riderFront',1,[]],['turning',13,['d']],['holding',3,['Space','l','d']],['release',4,[]],['touchdown',9,[]],['pump',6,['Shift']]]){
await page.evaluate(name=>window.portrait=name==='riderFront',name)
for(const key of keys)await page.keyboard.down(key)
await page.evaluate(n=>{while(n--)window.tick(time+=100)},frames)
for(const key of keys)await page.keyboard.up(key)
console.log(name,await page.locator('body').innerText())
shots.set(name,await page.screenshot({type:'jpeg',quality:92}))
}
}finally{await browser.close()}
for(const [name,shot] of shots)writeFileSync('docs/'+name+'.jpg',shot)
