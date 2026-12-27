import {finishDistance} from './track'
import {glow,type LightSpot} from './glow'
import {bounds} from './surf'
import * as T from 'three'

// Visual study only. Keep all scenery outside the playable corridor.
export function tropical(scene:T.Scene){
  document.body.style.background='radial-gradient(circle at 28% 19%, #fffbd1 0 3.6vh,#ffdd8377 4vh, transparent 24%),linear-gradient(#59b9e6,#ffbb92 19%,#ffebc3 33%,#53cace 49%)'
  scene.fog=new T.FogExp2(0xffe4ad,.014)
  const left=bounds.left-4,right=bounds.right+4
  const lights:LightSpot[]=[]
  const box=new T.BoxGeometry(),stone=new T.DodecahedronGeometry(1)
  const peak=new T.ConeGeometry(1,1,6),trunk=new T.CylinderGeometry(.7,1,1,7)
  const arch=new T.TorusGeometry(3.7,.65,5,16,Math.PI)
  const groups=new Map<T.BufferGeometry,T.Object3D[]>()
  const leaf=new T.BufferGeometry()
  leaf.setAttribute('position',new T.Float32BufferAttribute([
    0,0,0, 1.6,.35,.6, 1.6,.8,0, 0,0,0, 1.6,.8,0, 1.6,.35,-.6,
    1.6,.35,.6, 3.5,-.6,0, 1.6,.8,0, 1.6,.8,0, 3.5,-.6,0, 1.6,.35,-.6
  ],3))
  leaf.computeVertexNormals()
  function add(g:T.BufferGeometry,color:number,x:number,y:number,d:number,w:number,h:number,l:number){
    const obj=new T.Object3D()
    obj.position.set(x,y,-d)
    obj.scale.set(w,h,l)
    obj.userData.color=color
    if(!groups.has(g))groups.set(g,[])
    groups.get(g)!.push(obj)
    return obj
  }
  const sand=0xe9ab52,cream=0xffda82,teal=0x1a9483
  function palm(x:number,y:number,d:number,size:number){
    const dir=x<0?1:-1
    for(let i=0;i<5;i++){
      add(trunk,0x8b5135,x+dir*i*size*.27,y+(i+.4)*size,d,.22*size,1.2*size,.22*size).rotation.z=-dir*.26
    }
    for(let i=0;i<9;i++){
      const frond=add(leaf,[0x247747,0x76a828,0x449443][i%3],x+dir*1.24*size,y+4.8*size,d,size,size,size)
      frond.rotation.set(0,i*2.4+d,i%2?.32:-.14,'YXZ')
    }
  }
  const shaft=new T.CylinderGeometry(.76,1,1,10)
  function monument(x:number,d:number,h:number){
    const r=1.55
    add(shaft,sand,x,h*.5-1,d,r,h+2,r)
    for(const [y,w,c] of [[.35,1.13,teal],[1.34,1.02,0x448675],[h-1.46,.9,0x976e43],[h-1.16,.94,cream],[h-.62,1,sand],[h-.23,1.08,cream]]){
      add(trunk,c,x,y,d,r*w,.48,r*w)
    }
    add(box,cream,x,h+.1,d,3.4,.38,3.4)
    add(box,sand,x,h+.45,d,2.6,.42,2.6)
    add(peak,0xffce72,x,h+1.14,d,.8,1.15,.8)
    add(stone,0x7fffe3,x,h+1.94,d,.39,.57,.39)
    lights.push([x,h+1.94,-d+.48,4,0x45ffdc])
    for(let i=0;i<10;i++){
      const a=i*Math.PI*.2
      add(box,0xffdf8b,x+Math.sin(a)*1.27,h-1.48,d+1.27*Math.cos(a),.19,.19,.19).rotation.z=.78
    }
  }
  // Hanging gardens along the parapets, kept clear of the riding line.
  function garden(x:number,y:number,d:number,side:number){
    for(let j=0;j<7;j++){
      const z=d+j*.48
      add(stone,j%2?0x39713b:0x81a632,x,y,z,.65,.34+.14*Math.sin(z),.55)
      const n=2+Math.floor((1+Math.sin(z*13))*4)
      for(let k=0;k<n;k++){
        const sprig=add(leaf,k%2?0x719a2d:0x307348,x+side*.27,y-.28*k,z+.07*Math.sin(k),.17,.18,.24)
        sprig.rotation.set(0,k%2?1.06:-1.06,-1.13,'YXZ')
      }
      if(j%3===0)add(stone,0xff642d,x+side*.52,y+.13,z,.18,.18,.2)
    }
  }
  function temple(x:number,d:number){
    for(let i=0;i<5;i++){
      const z=d+i*9
      add(shaft,sand,x,2,z,1.65,6,1.54)
      add(trunk,teal,x,.55,z,1.8,1.45,1.8)
      add(trunk,0x98592c,x,4.42,z,1.65,.34,1.65)
      add(box,cream,x,5,z,3.4,.65,2.8)
      if(i<4){
        const inward=x<0?1:-1
        garden(x+inward*1.34,9.88,z+.3,inward)
        for(let k=0;k<=10;k++){
          const a=Math.PI*k/10
          const voussoir=add(box,k===5?cream:k%2?0xd89754:0xf2bc6c,
            x+inward*.43,5+3.76*Math.sin(a),z+4.5+3.76*Math.cos(a),1.19,k===5?1.32:.85,1.04)
          voussoir.rotation.x=Math.PI/2-a
        }
        for(let k=0;k<5;k++){
          add(box,0xb17744,x+inward*1.32,9.15,z+.85+1.8*k,.11,.43,.45).rotation.x=.785
        }
        add(arch,sand,x,5,z+4.5,1,1,1.5).rotation.y=Math.PI/2
        add(box,cream,x,9,z+4.5,2.6,1.3,9.1)
        add(box,0xad7147,x,9.67,z+4.5,3,.25,9.1)
      }
    }
    for(let i=0;i<4;i++)add(box,i%2?cream:sand,x,5+i*2,d,5-i*.7,10-i*1.5,5-i*.7)
    add(box,teal,x,8,d-2.54,1.6,1.6,.2).rotation.z=Math.PI/4
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6
      add(box,cream,x+1.61*Math.cos(a),8+1.61*Math.sin(a),d-2.62,k%3?.46:.88,.15,.19).rotation.z=a
    }
    add(box,cream,x,8,d-2.7,.85,.85,.14).rotation.z=.785
    for(let j=0;j<6;j++){
      add(box,0xd69648,x,1+j*.45,d-5+j*.48,4.8-j*.18,.54,1.34)
      add(box,cream,x,1.24+j*.45,d-5+j*.48,4.8-j*.18,.09,1.37)
    }
    garden(x,10,d-2.6,x<0?1:-1)
    add(box,teal,x,12.4,d,.65,2,.65)
    for(let j=0;j<4;j++)add(box,cream,x,9.8+j*1.33,d,5.3-j*.69,.27,5.3-j*.69)
  }
  for(let i=0;i<Math.ceil((finishDistance+72)/44);i++){
    const d=32+i*44
    const side=i%2?-1:1
    const x=side<0?left-12:right+12
    add(stone,0xe5bd84,x,-1,d,12,3.7,14)
    for(let j=0;j<6;j++){
      const y=3+Math.sin(i+j)*2
      add(stone,0xa66d49,x+side*j,y-2,d+j*3-5,6,6+y,6)
      add(stone,0x5c943c,x+side*j,y*2+2.6,d+j*3-5,6,2.3,6)
    }
    for(let j=0;j<4;j++)palm(x-side*(7+j%2),1.4,d+j*4-7,.95+.34*Math.sin(j+i))
    // Tiered shrines behind the shoreline and scattered basalt outcrops.
    const tx=x+side*4
    for(let tier=0;tier<4;tier++){
      const w=10-tier*1.8
      add(box,0xc29054,tx,8+tier*1.6,d,w,1.55,w)
      add(box,cream,tx,8.8+tier*1.6,d,w+.5,.25,w+.5)
    }
    for(const k of [-1,0,1]){
      const px=tx+side*k*2.8
      const h=k?3.5:6.8
      add(shaft,sand,px,13+h*.5,d,1.24,h,1.24)
      add(box,cream,px,13+h,d,2.3,.45,2.3)
      add(peak,0xb77735,px,14.65+h,d,1.38,3,1.38)
      add(stone,0x90edcd,px,16.23+h,d,.24,.43,.24)
    }
    for(let j=0;j<20;j++){
      const z=d-12+1.27*j
      const r=.63+.37*Math.cos(j*19+i)
      const px=x-side*(8+Math.sin(j*17))
      add(stone,j%3?0x996d47:0x5a5a41,px,.55,z,r*1.8,r*2,r*1.72).rotation.z=.35*Math.sin(j)
      add(stone,j%2?0x43732e:0x80a536,px,1.1+r*1.26,z,r*1.58,r,r*1.6)
      if(j%3===0)add(leaf,0x399551,px,1.6,z,.72,.67,.78).rotation.set(.13,j,-.66)
    }
    if(i%3===0)temple(left-3,d-8)
    if(i%4===2)temple(right+3,d)
    for(let j=0;j<3;j++){
      add(peak,0x9c844f,x+side*(11+j*8),0,d+15*j,24,38+11*Math.sin(i+j),19).rotation.z=.24*side
    }
  }
  palm(left-3,0,17,1.15)
  for(let j=0;j<12;j++){
    const a=j*2.4,x=left-3+Math.sin(a)*1.66,d=17+Math.cos(a)*1.33
    add(stone,0x94683d,x,.08,d,.87,.67,.75)
    add(stone,j%2?0x496f30:0x779933,x,.57,d,.78,.55,.75)
    add(leaf,0x539334,x,.55,d,.52,.55,.6).rotation.set(.25,a,.48)
    if(j%3===0)add(stone,0xff6639,x,1.03,d,.19,.21,.25)
  }
  add(stone,sand,left-4,-1.3,17,4.5,2.1,4)
  for(let i=0;i<Math.ceil((finishDistance+60)/81);i++){
    const d=33+i*81
    monument(left,d,11+3*Math.sin(i*17))
    monument(right,d+14,14+3*Math.cos(i*12))
    for(let j=0;j<7;j++){
      const x=left-5-j*1.35
      add(stone,0x95814b,x,1,d+26+j,3.4,6+j*1.55+Math.sin(j*4),4.2).rotation.z=.22+.17*Math.sin(j)
      add(stone,0x667732,x-2.4,6+j*1.24+Math.sin(j*4),d+26+j,3.7,1.2+Math.sin(j)*.44,4.2)
    }
    for(let j=0;j<13;j++){
      if(i===1||i===4)continue
      const t=j/12
      const y=11+3*Math.sin(i*17)+(3+3*Math.cos(i*12)-3*Math.sin(i*17))*t-8*t*(1-t)
      const x=left+(right-left)*t
      const length=Math.hypot(right-left,14)
      const span=add(box,0xb48b52,x,y,d+14*t,length/12+.05,.065,.065)
      span.rotation.set(0,Math.atan2(14,right-left),((2*t-1)*8+3+3*Math.cos(i*12)-3*Math.sin(i*17))/length,'YXZ')
      if(j%3===0){
        add(stone,0xffd266,x,y-.35,d+14*t,.23,.47,.23)
        lights.push([x,y-.35,-d-14*t+.29,3.3,0xffab3d])
      }
    }
  }
  scene.add(glow(lights,1.16))
  const material=new T.MeshStandardMaterial({flatShading:true,side:T.DoubleSide})
  for(const [geometry,objects] of groups){
    const mesh=new T.InstancedMesh(geometry,material,objects.length)
    objects.forEach((obj,i)=>{
      obj.updateMatrix()
      mesh.setMatrixAt(i,obj.matrix)
      mesh.setColorAt(i,new T.Color(obj.userData.color))
    })
    scene.add(mesh)
  }
}
