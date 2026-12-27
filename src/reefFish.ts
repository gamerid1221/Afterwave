import * as T from 'three'

// Rings run from the narrow tail joint to the rounded snout.
export function reefFish(){
  const fish=new T.Group()
  const profile=[
    [-.59,.083],[-.47,.131],[-.39,.195],[-.35,.223],[-.27,.265],
    [-.235,.282],[-.10,.33],[.05,.36],[.095,.36],[.21,.35],
    [.245,.34],[.36,.30],[.50,.218],[.61,.111],[.65,.026]
  ]
  const skin=new T.BufferGeometry()
  const positions:number[]=[],colors:number[]=[],indices:number[]=[]
  const sides=24
  profile.forEach(([x,r],i)=>{
    for(let j=0;j<sides;j++){
      const theta=j*Math.PI*2/sides,h=Math.sin(theta)
      positions.push(x,r*h,r*.73*Math.cos(theta))
      const stripe=i===3||i===4||i===8||i===9
      const border=i===2||i===5||i===7||i===10
      const color=new T.Color(stripe?0xfff8c9:border?0x882e26:h>.56?0xe93a1f:0xff8117)
      color.lerp(new T.Color(0xffdd77),Math.max(0,-h)*.87)
      colors.push(color.r,color.g,color.b)
      if(i){
        const a=i*sides+j,b=i*sides+(j+1)%sides
        indices.push(a-sides,a,b,b,b-sides,a-sides)
      }
    }
  })
  skin.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  skin.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  skin.setIndex(indices)
  skin.computeVertexNormals()
  fish.add(new T.Mesh(skin,new T.MeshStandardMaterial({vertexColors:true,roughness:.52})))
  const tail=new T.Group()
  tail.name='tail'
  tail.position.x=-.55
  fish.add(tail)
  function fin(parent:T.Group,points:number[],color:number){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
    geo.setIndex([0,1,2,0,2,3])
    geo.computeVertexNormals()
    parent.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,flatShading:true})))
  }
  const eye=new T.SphereGeometry(1,12,10)
  for(const side of [-1,1]){
    fin(tail,[.04,0,0,-.39,.31*side,.01,-.28,.035*side,.035,-.12,0,0],0xf44722)
    fin(tail,[.02,0,.01,-.39,.31*side,.01,-.23,.124*side,.042,-.11,0,.01],0xffb82b)
    fin(fish,[.26,-.015,.22*side,-.075,-.14,.44*side,.01,-.218,.34*side,.18,-.155,.21*side],0xffaa22)
    for(const [color,r,z] of [[0xffed91,.088,.159],[0x132741,.067,.186],[0xffffff,.021,.22]]){
      const pupil=new T.Mesh(eye,new T.MeshBasicMaterial({color}))
      pupil.scale.set(r,r,r*.65)
      pupil.position.set(.442+(r<.03?.024:0),.058+(r<.03?.027:0),side*z)
      fish.add(pupil)
    }
  }
  fin(fish,[.23,.31,0,-.11,.506,0,-.36,.34,.018,-.28,.2,0],0xf4531b)
  fin(fish,[.20,.338,0,-.11,.506,0,-.32,.369,.018,-.1,.407,.018],0xffcb3a)
  fin(fish,[0,-.32,0,-.24,-.436,0,-.3,-.26,0,-.16,-.22,0],0xe95120)
  return fish
}
