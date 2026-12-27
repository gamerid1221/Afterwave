const params=new URLSearchParams(typeof location==='undefined'?'':location.search)
export const canyon=params.has('canyon')
export const paradise=!canyon&&params.has('tropical')
export const trackKey=canyon?'rocky-canyon':paradise?'tropical-preview':'practice'
export const shortcut={x:-2.5,lip:246,landing:2.15}

export function spur(i:number){
  return {x:.95+1.7*Math.sin(i*.39),d:254+i*3.6,y:4+2*Math.sin(i*.48)}
}
