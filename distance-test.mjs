import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
if(!process.argv[2]){
  for(const map of ['tropical','canyon','storm','midnight']){
    for(const meters of [300,500,1000]){
      execFileSync(process.execPath,['--experimental-strip-types',process.argv[1],map,String(meters)],{stdio:'inherit'})
    }
  }
}else{
 const [, ,map,meters]=process.argv
 globalThis.location={search:'?'+map+'&meters='+meters}
 const {finishDistance}=await import('./src/ghost.ts')
 assert.equal(finishDistance,Number(meters))
 const {start,step,current,water}=await import('./src/surf.ts')
 const {course,hitWall,encounter}=await import('./src/obstacles.ts')
 const {newScore}=await import('./src/tricks.ts')
 const r=start(),c=course(),g=newScore()
 for(let i=0;i<20000&&r.d<finishDistance;i++){
   const target=r.d<180?0:r.d<310?(map==='storm'?-4.5:6):r.d<490?6:r.d<740?10:0
   const error=target-r.x-r.heading*5-current(r.d)*.5
   step(r,{turn:Math.abs(error)<.6?0:Math.sign(error),jump:false,pump:false})
   assert.ok(!hitWall(r),map+' at '+r.d+' x='+r.x)
   encounter(c,r,g,water,1/120)
 }
 assert.ok(r.d>=finishDistance)
 console.log(map,meters,'finished')
}
