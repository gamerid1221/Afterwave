import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}})
 page.on('pageerror',console.error)
 await page.goto('http://127.0.0.1:5173/docs/phase7.html')
 async function shot(name){
   await page.waitForTimeout(180)
   await page.screenshot({path:'docs/ui-'+name+'.jpg',quality:91})
 }
 await shot('home')
 await page.getByText('Choose track',{exact:false}).click()
 await page.waitForSelector('.pick')
 await shot('focus')
 for(const id of ['tropical','canyon','storm','midnight']){
   assert.equal(await page.locator('.cta').getAttribute('href'),'/?'+id)
   await page.keyboard.press('ArrowRight')
 }
 await page.getByText('Compare tracks',{exact:false}).click()
 await page.waitForSelector('.grid')
 await shot('grid')
 await page.locator('[data-index="3"]').click()
 for(const name of ['hud','pause','settings','records','results']){
   await page.evaluate(n=>location.hash=n,name)
   await shot(name)
 }
}finally{await browser.close()}
