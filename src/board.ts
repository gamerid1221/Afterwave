import * as T from 'three'

// Paired rail landmarks in the supplied 1000 x 562 reference view.
// Both faces use the photographed artwork; the unseen rail is modeled in teal.
const sections=[
 [590,58,592,59,0.01],[545,77,613,105,.18],[497,115,624,158,.31],
 [460,162,621,218,.39],[433,218,607,278,.43],[416,275,588,330,.435],
 [407,329,562,381,.40],[407,383,531,423,.34],[414,430,498,455,.254],
 [425,449,477,465,.18]
]
const image=new T.TextureLoader().load('./board-reference.jpg')
image.colorSpace=T.SRGBColorSpace
image.anisotropy=8
const skin=new T.MeshStandardMaterial({map:image,roughness:.54,side:T.DoubleSide})
const trim=new T.MeshStandardMaterial({color:0x126169,roughness:.35,side:T.DoubleSide})
const gold=new T.MeshStandardMaterial({color:0xf1ac43,metalness:.28,roughness:.4})

function shell(){
 const pos:number[]=[],uv:number[]=[],faces:number[]=[],rails:number[]=[]
 const n=16,stride=n+1,offset=stride*sections.length
 for(const sign of [1,-1]){
   sections.forEach(([lx,ly,rx,ry,width],i)=>{
     const t=i/(sections.length-1)
     for(let j=0;j<=n;j++){
       const f=j/n,u=f*2-1
       const rocker=.135*(1-t)**6+.038*t**6
       pos.push(width*u,rocker+sign*(.078-.033*u*u),2.72*t-1.4)
       uv.push((lx+(rx-lx)*f)/1000,1-(ly+(ry-ly)*f)/562)
       const a=i*stride+j+(sign<0?offset:0)
       if(i&&j){
         const b=a-stride
         if(sign>0)faces.push(b-1,a-1,a,b-1,a,b)
         else faces.push(b-1,a,a-1,b-1,b,a)
       }
     }
   })
 }
 function join(a:number,b:number){rails.push(a,b,b+offset,a,b+offset,a+offset)}
 for(let i=1;i<sections.length;i++){
   const k=i*stride
   join(k-stride,k)
   join(k+n,k+n-stride)
 }
 for(let j=1;j<=n;j++){join(j,j-1);join(offset-stride+j-1,offset-stride+j)}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex([...faces,...rails])
 g.addGroup(0,faces.length,0)
 g.addGroup(faces.length,rails.length,1)
 g.computeVertexNormals()
 return g
}
const shape=shell()
export function customBoard(parent:T.Group){
 parent.add(new T.Mesh(shape,[skin,trim]))
 for(const side of [-1,1]){
   const fin=new T.Mesh(new T.ConeGeometry(.078,.19,5),gold)
   fin.position.set(.105*side,-.09,1.15)
   fin.rotation.x=2.7
   parent.add(fin)
 }
}
