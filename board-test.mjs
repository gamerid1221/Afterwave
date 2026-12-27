import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
const shots=new Map()
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1280,height:720}})
page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
page.on('pageerror',console.error)
await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
await page.route('**/src/view.ts*',async route=>{
 const res=await route.fetch()
 const body=(await res.text()).replace('renderer.render(scene, camera);',`
 if(window.portrait){
   const board=scene.children.find(obj=>obj.isGroup&&obj.children[0]?.children[0]?.children[0]?.material?.length===2)
   const deck=board.children[0].children[0]
   deck.children.slice(3).forEach(obj=>obj.visible=false)
   board.position.y+=1.6
   document.querySelectorAll('body > :not(canvas)').forEach(el=>el.style.display='none')
   camera.position.copy(deck.localToWorld(new T.Vector3(1.1,2.42,.22)))
   camera.lookAt(deck.localToWorld(new T.Vector3(0,0,0)))
 }
 renderer.render(scene,camera);`)
 await route.fulfill({response:res,body})
})
await page.goto('http://127.0.0.1:5173/?tropical')
await page.waitForFunction(()=>!!window.tick,null,{polling:25})
await page.evaluate(()=>{window.time=performance.now();window.tick(time)})
for(const [name,frames,keys] of [['coast',6,[]],['left',5,['a']],['right',7,['d']],['board',1,[]]]){
await page.evaluate(name=>window.portrait=name==='board',name)
for(const key of keys)await page.keyboard.down(key)
await page.evaluate(n=>{while(n--)window.tick(time+=100)},frames)
for(const key of keys)await page.keyboard.up(key)
console.log(name,await page.locator('body').innerText())
shots.set(name,await page.screenshot({type:'jpeg',quality:92}))
}
}finally{await browser.close()}
for(const [name,shot] of shots)writeFileSync('docs/'+name+'.jpg',shot)
