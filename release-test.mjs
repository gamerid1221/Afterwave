import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const live=process.argv.includes('--live')
const base=live?'https://gamerid1221.github.io/Afterwave/':'http://127.0.0.1:4193/Afterwave/'
const server=live?null:await preview({base:'/Afterwave/',preview:{host:'127.0.0.1',port:4193,strictPort:true}})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:960,height:540}})
 const errors=[],seen=new Set()
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{
   if(r.status()>=400)errors.push(r.url()+' '+r.status())
   else seen.add(r.url())
 })
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,150))})
 await page.goto(base,{timeout:60000})
 await page.locator('#sea img').first().waitFor({timeout:15000})
 await page.getByText('Choose track',{exact:false}).click()
 await page.locator('[data-meters="300"]').click()
 await page.getByText('Ride track',{exact:false}).click()
 await page.waitForSelector('canvas',{timeout:45000})
 await page.waitForFunction(()=>document.querySelector('progress').value>2,null,{timeout:50000})
 await page.keyboard.down('d')
 await page.waitForFunction(()=>document.querySelector('progress').value>10)
 await page.keyboard.up('d')
 await page.keyboard.press('Escape')
 await page.locator('#summary .volume').first().waitFor()
 await page.waitForLoadState('networkidle')
 for(const file of ['lagoon-opening.jpg','board-reference.jpg','audio/tropical.wav','audio/spray.wav'])assert.ok(seen.has(base+file),file)
 assert.deepEqual(errors,[])
 console.log(base,'menu, 300 m selection, assets, countdown, movement and pause passed')
}finally{
 await browser.close()
 server?.httpServer.close()
}
