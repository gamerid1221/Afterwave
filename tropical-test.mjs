import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
const shots=new Map()
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1280,height:720}})
page.on('pageerror',console.error)
await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
await page.goto('http://127.0.0.1:5173/?tropical')
await page.waitForFunction(()=>!!window.tick,null,{polling:25})
await page.evaluate(()=>{window.time=performance.now();window.tick(time)})
for(const [name,frames,keys] of [['tropical',3,[]],['island',12,[]],['reef',10,[]],['temple',15,[]],['templeWall',10,[]],['tropicalAir',18,[]]]){
for(const key of keys)await page.keyboard.down(key)
await page.evaluate(n=>{while(n--)window.tick(time+=100)},frames)
for(const key of keys)await page.keyboard.up(key)
console.log(name,await page.locator('body').innerText())
shots.set(name,await page.screenshot({type:'jpeg',quality:92}))
}
}finally{await browser.close()}
for(const [name,shot] of shots)writeFileSync('docs/'+name+'.jpg',shot)
