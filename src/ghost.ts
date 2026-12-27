import {Quaternion} from 'three'
import type {State} from './surf'
import type {Pose} from './tricks'

export function snapshot(s:State,pose:Pose,rotation:Quaternion,score:number,hit:boolean){
  const {x,y,d,heading,vY,speed,lean,air,charge,tilt}=s
  return {x,y,d,heading,vY,speed,lean,air,charge,tilt,pose,rotation:rotation.toArray(),score,hit}
}
export type Sample=ReturnType<typeof snapshot>
export type Run={frames:Sample[],score:number}
export function playback(run:Run,tick:number){
  const time=Math.max(0,Math.min(tick,run.frames.length-1))
  const i=Math.floor(time)
  const a=run.frames[i],b=run.frames[i+1]??a
  // A wall retry is a discontinuity, never a backwards ride through the course.
  const t=b.d<a.d?0:time-i
  const state={...a}
  for(const k of ['x','y','d','heading','vY','speed','lean','charge','tilt'] as const){
    state[k]+=t*(b[k]-a[k])
  }
  const rotation=new Quaternion().fromArray(a.rotation).slerp(new Quaternion().fromArray(b.rotation),t)
  const pose={...a.pose,grab:a.pose.grab+t*(b.pose.grab-a.pose.grab)}
  return {state,rotation,pose}
}

function openDB():Promise<IDBDatabase>{
  return new Promise((resolve,reject)=>{
    const db=indexedDB.open('afterwave',1)
    db.onupgradeneeded=()=>db.result.createObjectStore('best')
    db.onerror=db.onblocked=()=>reject(new Error('Local records unavailable'))
    db.onsuccess=()=>resolve(db.result)
  })
}
// Compare and write in one transaction so a slower tab cannot replace a higher score.
export async function record(track:string,candidate?:Run):Promise<Run|undefined>{
  const db=await openDB()
  try{
    return await new Promise<Run|undefined>((resolve,reject)=>{
      const tx=db.transaction('best',candidate?'readwrite':'readonly')
      const table=tx.objectStore('best')
      const key='v1/'+track
      const request=table.get(key)
      let best:Run|undefined
      request.onsuccess=()=>{
        best=request.result
        if(!Array.isArray(best?.frames)||!best.frames.length||!Number.isFinite(best.score))best=undefined
        if(candidate&&(!best||candidate.score>best.score)){
          best=candidate
          table.put(candidate,key)
        }
      }
      tx.oncomplete=()=>resolve(best)
      tx.onabort=()=>reject(tx.error)
    })
  }finally{db.close()}
}
export {finishDistance} from './track.ts'
