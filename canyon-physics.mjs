import assert from 'node:assert/strict'
globalThis.location={search:'?canyon'}
const {start,step,water,bounds}=await import('./src/surf.ts')
const {course,encounter,checkBarrier}=await import('./src/obstacles.ts')
const {newScore}=await import('./src/tricks.ts')
const {shortcut,trackKey}=await import('./src/track.ts')
assert.equal(trackKey,'rocky-canyon')
function bend(x){
 const r=start(),c=course(),score=newScore()
 Object.assign(r,{d:225,x,y:water(x,225)})
 let landing=0
 for(let frame=0;frame<1800;frame++){
  const air=r.air
  step(r,{turn:0,jump:false,pump:false})
  encounter(c,r,score,water,1/120)
  if(air&&!r.air)landing=r.d
  assert.ok(r.x>=bounds.left&&r.x<=bounds.right)
  if(r.d>310)return {time:frame/120,landing,hit:c.spurHit}
 }
 throw Error('Bend did not finish')
}
const fast=bend(shortcut.x),main=bend(6)
assert.ok(fast.landing>280&&fast.landing<300&&!fast.hit)
assert.ok(fast.time<main.time&&!main.hit)
assert.ok(bend(1).hit)
console.log({fast,main})
const r=start(),c=course(),g=newScore()
let turning=0
for(let tick=0;tick<6000&&r.d<500;tick++){
 const turn=r.d>320&&turning++<100?1:0
 step(r,{turn,jump:false,pump:false})
 assert.equal(checkBarrier(r,c),false,'Wall at '+r.d+' x='+r.x)
 encounter(c,r,g,water,1/120)
}
assert.ok(r.d>=500)
