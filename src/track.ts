const params=new URLSearchParams(typeof location==='undefined'?'':location.search)
export const distances=[300,500,1000]
const requestedDistance=Number(params.get('meters'))
export const finishDistance=distances.includes(requestedDistance)?requestedDistance:500
export const midnight=params.has('midnight')
export const storm=!midnight&&params.has('storm')
export const canyon=!midnight&&!storm&&params.has('canyon')
export const paradise=!midnight&&!storm&&!canyon&&params.has('tropical')
export const inMenu=!midnight&&!storm&&!paradise&&!canyon&&!params.has('practice')
export const lightningRate=1.35
function repeat(locations:number[]){
  return locations.concat(locations.map(d=>d+500)).filter(d=>d<finishDistance+80)
}
export const waterfallDistances=repeat([26,79,150,204,275,317,372,448,491])
export const bridges=repeat([52,175,218,340,462])
export const trackKey=midnight?'midnight-tide':storm?'storm-breaker':canyon?'rocky-canyon':paradise?'tropical-preview':'practice'
export const shortcut={x:-2.5,lip:246,landing:2.15}

export function spur(i:number){
  return {x:.95+1.7*Math.sin(i*.39),d:254+i*3.6,y:4+2*Math.sin(i*.48)}
}

export const tideGates=[
  {x:8,d:186,y:9,r:3.25,points:650},
  {x:-4.5,d:263,y:7,r:3.25,points:1000}
]
