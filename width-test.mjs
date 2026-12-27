import assert from 'node:assert/strict'
globalThis.location={search:'?'+process.argv[2]}
const {start,water,crest,step}=await import('./src/surf.ts')
console.log(process.argv[2])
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
