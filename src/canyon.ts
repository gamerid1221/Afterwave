import {finishDistance,waterfallDistances,bridges} from './track'
import {glow,type LightSpot} from './glow'
import * as T from 'three'
import {water,bounds} from './surf'
import {shortcut,spur} from './track'

// Sandstone ledges are stacked around the open channel, with cut-stone
// voussoirs forming the river crossings. No decorative mesh blocks a route.
export function rockyCanyon(scene:T.Scene){
  scene.fog=new T.FogExp2(0xffbd85,.018)
  document.title='Afterwave • Rocky Canyon'
  const lights:LightSpot[]=[]
  const box=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(1)
  const column=new T.CylinderGeometry(.92,1,1,8)
  const batches=new Map<T.BufferGeometry,T.Object3D[]>()
  function add(g:T.BufferGeometry,color:number,x:number,y:number,d:number,w:number,h:number,l:number){
    const a=new T.Object3D()
    a.position.set(x,y,-d)
    a.scale.set(w,h,l)
    a.userData.color=color
    if(!batches.has(g))batches.set(g,[])
    batches.get(g)!.push(a)
    return a
  }
  const rust=[0x944734,0xc15832,0xd87841,0xee9953,0xb85232,0xebac66]
  const cream=0xffce81,red=0x9e422c,blue=0x0c5969
  for(const side of [-1,1]){
    for(let i=0;i<Math.ceil((finishDistance+98)/13);i++){
      const d=i*13-9
      const wave=Math.sin(i*1.74+side)
      const x=(side<0?bounds.left-3:bounds.right+3)+side*(9.7+1.7*wave)
      const high=15+6*Math.sin(i*.74+side*2)+6*Math.cos(i*.52)
      const wall=add(column,rust[(i+1)%6],x,high*.5-3,d,7,high+7,10)
      wall.rotation.y=i*1.24
      let y=-3
      for(let k=0;k<10;k++){
        const h=1.5+1.2*(1+Math.sin(i*21+k*3.6))
        const w=6.6+.68*Math.sin(k*2+i)+.39*wave
        if(y>high)break
        const ledge=add(column,rust[(i*3+k)%6],x,y+h*.5,d,w,h+.23,9.8)
        ledge.rotation.y=wall.rotation.y
        add(column,0x773c35,x,y,d,w+.14,.23,9.92).rotation.y=wall.rotation.y
        if(k%3===0)add(column,0xffbb6e,x,y+.35,d,w+.16,.16,9.95).rotation.y=wall.rotation.y
        y+=h
      }
      for(let j=0;j<5;j++){
        const z=d+2.6*j-5
        add(rock,rust[(i+j)%6],x-side*5,.35,z,1.6,1.6+.7*Math.sin(j+i),2.3)
        add(rock,j%2?0x446c46:0x759341,x-side*4.7,y,z,1.7,.8,2.1)
      }
      const tx=x+side*11
      const ht=36+14*Math.cos(i*5)
      add(column,0xad5036,tx,ht/2,d,9,ht,11)
      add(column,0xffaa62,tx,ht,d,9.7,2,11.8)
      if(i%3===0){
        for(let k=0;k<4;k++)add(box,k%2?cream:red,x,y+.72*k,d,5-k,.8,5-k)
        add(column,cream,x,y+5,d,1.2,5,1.2)
        add(column,blue,x,y+7,d,1.38,.49,1.38)
        add(rock,0xffbd41,x,y+8,d,.6,1.1,.6)
      }
    }
  }
  for(const d of bridges){
    const mid=(bounds.left+bounds.right)/2
    const radius=(bounds.right-bounds.left)/2+5
    for(let j=0;j<=42;j++){
      const a=j*Math.PI/42
      const x=mid+radius*Math.cos(a),y=4+14*Math.sin(a)
      const angle=Math.atan2(radius*Math.sin(a),14*Math.cos(a))
      const size=Math.hypot(radius*Math.sin(a),14*Math.cos(a))*Math.PI/42
      add(box,j%2?cream:0xe29654,x,y,d,2.2,size+.03,4).rotation.z=angle
      add(box,red,x+1.24*Math.cos(angle),y+1.24*Math.sin(angle),d,.36,size+.2,4.45).rotation.z=angle
      if(j%3===0)add(box,red,x,(y+21)/2,d,1.3,19-y,2.8)
    }
    add(box,cream,mid,20,d,68,1.5,4.6)
    add(box,blue,mid,19.4,d,68,.3,4.8)
    for(let i=-7;i<=7;i++){
      add(box,red,mid+4*i,21.45,d,1.2,1.65,1.2)
      add(box,cream,mid+4*i,22.36,d,1.55,.27,1.55)
      lights.push([mid+4*i,20,-d+2.65,3.5,0xff9c28])
      add(box,blue,mid+4*i,20,d-2.4,.65,.65,.18).rotation.z=.785
    }
  }
  // A spur of rock splits the bypass from the main channel.
  for(let i=0;i<9;i++){
    const {x,d,y}=spur(i)
    add(column,red,x,y*.5,d,1.65,y+1,2.6)
    add(column,0xf3a361,x,y,d,1.83,.65,2.7)
  }
  for(const side of [-1,1]){
    const x=shortcut.x+side*shortcut.landing
    for(const d of [238,288,296]){
      const y=water(x,d)
      add(column,0xffbc3d,x,y+1.7,d,.09,3.6,.09)
      add(box,blue,x,y+3,d,.13,.8,1.2)
      add(box,cream,x,y+3,d-.65,.16,.48,.48).rotation.z=.785
    }
  }
  const mat=new T.MeshStandardMaterial({flatShading:true})
  for(const [g,objects] of batches){
    const mesh=new T.InstancedMesh(g,mat,objects.length)
    objects.forEach((a,i)=>{
      a.updateMatrix()
      mesh.setMatrixAt(i,a.matrix)
      mesh.setColorAt(i,new T.Color(a.userData.color))
    })
    scene.add(mesh)
  }
  const time={value:0}
  const cascade=new T.ShaderMaterial({
    uniforms:{time},side:T.DoubleSide,transparent:true,
    vertexShader:`varying vec2 v;
      void main(){
        v=uv;
        vec3 p=position;
        p.z+=.9*(1.-v.y*v.y)+.08*sin(v.x*26.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`varying vec2 v;uniform float time;
      void main(){
        float x=v.x+.012*sin(21.*v.y+time*4.);
        float streak=sin(78.*x)+.6*sin(133.*x+3.)+.3*sin(251.*x);
        float flow=sin(16.*v.y+time*8.+streak*3.);
        float foam=clamp(.44+.24*streak+.18*flow+pow(1.-v.y,5.),0.,1.);
        float edge=smoothstep(.0,.13,min(v.x,1.-v.x));
        gl_FragColor=vec4(mix(vec3(.29,.77,.79),vec3(.97,1.,1.),foam),edge*.88);
      }`
  })
  const falls:number[][]=[]
  for(const [i,d] of waterfallDistances.entries()){
    const side=i%2?1:-1,x=side<0?bounds.left-2:bounds.right+2
    const height=12+3*Math.sin(i*5)
    const sheet=new T.Mesh(new T.PlaneGeometry(7,height,20,16),cascade)
    sheet.rotation.y=-side*1.24
    sheet.position.set(x,height/2,-d)
    scene.add(sheet)
    const shelf=new T.Mesh(new T.BoxGeometry(8.4,.55,6),mat)
    shelf.position.set(x+side*4.1,height-.28,-d)
    scene.add(shelf)
    falls.push([x,d])
    lights.push([x-side*1.3,1.6,-d+2,8,0x8feeff])
    const rainbow=new T.Mesh(new T.PlaneGeometry(13,7),new T.ShaderMaterial({
      transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
      vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;void main(){
        float r=length(vec2((v.x-.5)*1.86,v.y+.19));
        vec3 spectrum=.5+.5*cos((r-.78)*31.+vec3(-2.,0.,2.));
        gl_FragColor=vec4(spectrum,.52*exp(-pow(abs(r-.78)*14.,2.))*smoothstep(0.,.24,v.y));
      }`
    }))
    rainbow.position.set(x-side*2,3.5,-d+2)
    scene.add(rainbow)
  }
  scene.add(glow(lights,.54))
  const mist=new T.InstancedMesh(rock,new T.MeshBasicMaterial({color:0xddfffb,transparent:true,opacity:.46}),80)
  mist.frustumCulled=false
  scene.add(mist)
  const puff=new T.Object3D()
  return (dt:number,d:number)=>{
    time.value+=dt
    const fall=falls.find(([,z])=>z>d-8)
    mist.visible=!!fall
    if(!fall)return
    for(let i=0;i<80;i++){
      const age=(time.value*.87+i*.618)%1
      const x=fall[0]+Math.sin(i*47)*1.5
      const z=fall[1]+Math.cos(i*34)*3.3
      puff.position.set(x,water(x,z)+age*1.4,-z)
      puff.scale.setScalar(.13+.49*(1-age))
      puff.updateMatrix()
      mist.setMatrixAt(i,puff.matrix)
    }
    mist.instanceMatrix.needsUpdate=true
  }
}
