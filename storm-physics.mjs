import assert from 'node:assert/strict'
globalThis.location={search:'?storm'}
const {start,step,current,water,crest}=await import('./src/surf.ts')
const {course,hitWall,encounter}=await import('./src/obstacles.ts')
const {trackKey}=await import('./src/track.ts')
const {newScore,rules}=await import('./src/tricks.ts')
assert.equal(trackKey,'storm-breaker')
assert.equal(rules.clean,14)
assert.ok(current(20)>2 && current(75)<-2)
assert.ok(water(crest(22),22)>10)
const r=start(),c=course(),score=newScore(),launches=[]
for(let i=0;i<8000&&r.d<500;i++){
  const target=r.d<180?0:r.d<310?-4.5:6
  const air=r.air
  const error=target-r.x-r.heading*5-current(r.d)*.5
  step(r,{turn:Math.abs(error)<.6?0:Math.sign(error),jump:false,pump:false})
  encounter(c,r,score,water,1/120)
  if(!air&&r.air)launches.push(r.launchLip)
  assert.ok(!hitWall(r))
}
assert.ok(r.d>=500)
assert.ok(launches.includes(102)&&launches.includes(390))
const jump={...start(),air:true,y:18}
step(jump,{turn:1,jump:false,pump:false})
assert.equal(jump.x,0)
console.log('Storm Breaker finished, ramp launches',launches)

// Check full-speed side jumps at different points in the swell.
const {bounds,tune}=await import('./src/surf.ts')
let clearance=Infinity
for(const d of [8,32,150,182,270,310,423]){
  for(const turn of [-1,1]){
    const x=crest(d)-turn*1.5
    const rider={...start(),x,d,y:water(x,d),heading:turn*tune.turn,lean:turn,speed:tune.maxSpeed}
    step(rider,{turn,jump:true,pump:false})
    assert.ok(rider.air)
    for(let i=0;i<600&&rider.air;i++)step(rider,{turn:0,jump:false,pump:false})
    assert.ok(!rider.air)
    clearance=Math.min(clearance,rider.x-bounds.left,bounds.right-rider.x)
  }
}
console.log('Minimum side clearance at landing',clearance)
assert.ok(clearance>3)
