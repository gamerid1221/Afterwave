import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
const shots=new Map()
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1280,height:720}})
page.on('pageerror',console.error)
await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
await page.goto('http://127.0.0.1:5173/?practice')
await page.waitForFunction(()=>!!window.tick,null,{polling:25})
await page.evaluate(()=>{window.time=performance.now();window.tick(time)})
for(const [name,frames,keys] of [['barrel',1,[]],['ride',5,['a']],['turn',4,['Shift','d']],['climb',16,['d']],['pop',2,['d','Space','j']],['full',1,['a','j']],['jump',3,['a','j']],['reach',2,['l']],['grab',1,['l']],['landing',10,[]],['reset',1,['r']],['approach',13,['d']],['flip',4,['d','Space','k']],['rotate',2,['k']],['finish',12,[]],['restart',1,['r']],['line',13,['d']],['angle',2,['d','Space','j']],['skid',15,[]],['corrected',5,['a']],['again',1,['r']],['runup',13,['d']],['partial',2,['d','Space','k']],['tilted',15,[]],['leveled',5,['d']],['setup',1,['r']],['comboLine',13,['d']],['combined',5,['d','Space','j','k','l']],['combinedTurn',5,['j','k']],['combinedLanding',12,[]],['restartCourse',1,['r']],['wallApproach',41,[]],['ramp',7,[]],['deck',7,[]],['launch',6,[]],['aboveWall',5,[]],['crossing',3,[]],['wallLanding',16,[]]]){
for(const key of keys)await page.keyboard.down(key)
await page.evaluate(n=>{while(n--)window.tick(time+=100)},frames)
for(const key of keys)await page.keyboard.up(key)
console.log(name,await page.locator('body').innerText())
shots.set(name,await page.screenshot({type:'jpeg',quality:92}))
}
}finally{await browser.close()}
for(const [name,shot] of shots)writeFileSync('docs/'+name+'.jpg',shot)
