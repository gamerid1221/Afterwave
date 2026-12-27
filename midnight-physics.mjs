import assert from 'node:assert/strict'
globalThis.location={search:'?midnight'}
const {trackKey}=await import('./src/track.ts')
const {start,step,water,tune}=await import('./src/surf.ts')
const {course,encounter,hitWall,hazards}=await import('./src/obstacles.ts')
const {newScore,updateScore}=await import('./src/tricks.ts')
assert.equal(trackKey,'midnight-tide')
assert.equal(hazards.jellyfish.loss,.35)
function route(d,x,heading,grab){
 const s={...start(),d,x,heading,y:water(x,d)},c=course(),g=newScore()
 if(d>200)c.gate=1
 let flight=false
 for(let i=0;i<600;i++){
   const air=s.air
   step(s,{turn:0,jump:d<200&&i===0,pump:false})
   updateScore(g,air,s.air,{grab},tune.step)
   encounter(c,s,g,water,tune.step)
   if(s.air)flight=true
   if(flight&&!s.air)return [g.total,c.message,s.d,s.x]
 }
 throw Error('Jump failed')
}
for(const args of [[174,6,.17],[244,-4.5,0]]){
 assert.equal(route(...args,true)[0],args[0]===174?800:1150)
 assert.equal(route(...args,false)[0],0)
}
const s=start(),c=course(),g=newScore()
for(let i=0;i<9000&&s.d<500;i++){
 const error=(s.d>305?6:0)-s.x-s.heading*5
 step(s,{turn:Math.abs(error)<.5?0:Math.sign(error),jump:false,pump:false})
 assert.ok(!hitWall(s))
 encounter(c,s,g,water,tune.step)
}
assert.ok(s.d>=500)
