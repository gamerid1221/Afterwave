import {chromium} from 'playwright'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1440,height:810}})
page.on('pageerror',console.error)
page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
await page.addInitScript(()=>{window.requestAnimationFrame=cb=>window.tick=cb})
for(const map of ['tropical','canyon','storm','midnight']){
 await page.goto('http://127.0.0.1:5173/?'+map)
 await page.waitForFunction(()=>!!window.tick,null,{polling:30})
 await page.evaluate(()=>{let t=performance.now();window.tick(t);window.tick(t+100)})
 await page.addStyleTag({content:'body > *:not(canvas){display:none!important}'})
 await page.screenshot({path:'docs/'+map+'-clean.jpg'})
}
}finally{await browser.close()}
