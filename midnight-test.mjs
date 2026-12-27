import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
const shots=new Map()
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:960,height:540}})
page.on('console',m=>{if(m.type()==='error')console.error(m.text())});page.on('pageerror',console.error)
await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
await page.goto('http://127.0.0.1:5173/?midnight')
await page.waitForFunction(()=>!!window.tick,null,{polling:25})
await page.evaluate(()=>{window.time=performance.now();window.tick(time)})
for(const [name,frames,keys] of [["midnight",3,[]],["jelly",10,[]],["tunnel",10,[]],["cave",47,[]]]){
for(const key of keys)await page.keyboard.down(key)
for(let i=0;i<frames;i+=5)await page.evaluate(n=>{while(n--)window.tick(time+=100)},Math.min(5,frames-i))
for(const key of keys)await page.keyboard.up(key)
console.log(name,await page.locator('body').innerText())
shots.set(name,await page.screenshot({type:'jpeg',quality:92}))
}
}finally{await browser.close()}
for(const [name,shot] of shots)writeFileSync('docs/'+name+'.jpg',shot)
