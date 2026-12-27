import type {Pose} from './tricks'

// Follow the nearest equivalent angle across a 360° wrap at touchdown.
export function blendAngle(from:number,to:number,fraction:number){
  const delta=to-from
  return from+(delta-Math.round(delta/(2*Math.PI))*2*Math.PI)*fraction
}

// Short fixed-tick filter eases starts and stops without changing trick timing.
export function motion(){
  const samples:Pose[]=Array.from({length:5},()=>({yaw:0,pitch:0,grab:0}))
  function push(pose:Pose){
    samples.shift()
    samples.push(pose)
  }
  function sample(alpha:number){
    const result={yaw:0,pitch:0,grab:0}
    for(let i=0;i<4;i++){
      const a=samples[i],b=samples[i+1]
      const weight=[1,3,3,1][i]/8
      for(const axis of ['yaw','pitch'] as const){
        const angle=blendAngle(a[axis],b[axis],alpha)
        result[axis]+=weight*blendAngle(samples[4][axis],angle,1)
      }
      result.grab+=weight*(a.grab+(b.grab-a.grab)*alpha)
    }
    return result
  }
  return {push,sample}
}

// Blend from the wave tangent to the jump arc as the board clears the lip.
export function airBlend(clearance:number){
  const t=Math.max(0,Math.min(1,clearance/1.15))
  return t*t*(3-2*t)
}

// Ease into the first quarter turn, matching the normal rate at 90 degrees.
export function launchPitch(pitch:number){
  const t=Math.max(0,Math.min(1,pitch/(Math.PI/2)))
  return pitch*(1-.65*(1-t)**2)
}

// Average whole orientations so changes of axis ease together. The short
// triangular window is sampled at physics frequency, independent of display Hz.
import {Euler,Quaternion} from 'three'
export function comboMotion(){
  const euler=new Euler()
  const frames=Array.from({length:8},()=>new Quaternion())
  const a=new Quaternion(),b=new Quaternion()
  let mix=0,previousMix=0
  function average(out:Quaternion,offset:number){
    out.copy(frames[offset])
    let weight=1
    for(let i=1;i<7;i++){
      const w=4-Math.abs(i-3)
      weight+=w
      out.slerp(frames[offset+i],w/weight)
    }
  }
  return {
    push(pose:Pose,combined:boolean){
      const frame=frames.shift()!
      frames.push(frame.setFromEuler(euler.set(pose.pitch,pose.yaw,0,'YXZ')))
      previousMix=mix
      mix=Math.max(0,Math.min(1,mix+(combined?1/5:-1/9)))
    },
    sample(alpha:number,pose:Pose,out:Quaternion){
      out.setFromEuler(euler.set(pose.pitch,pose.yaw,0,'YXZ'))
      const blend=previousMix+(mix-previousMix)*alpha
      if(blend>0){
        average(a,0)
        average(b,1)
        out.slerp(a.slerp(b,alpha),blend*blend*(3-2*blend))
      }
      return out
    }
  }
}
