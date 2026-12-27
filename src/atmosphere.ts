import * as T from 'three'
import {canyon,paradise} from './track'
import {crest,water} from './surf'

// Recycle particles in world space so steering never drags the scene sideways.
export function atmosphere(scene:T.Scene){
  const count=paradise?116:canyon?540:780
  const geometry=new T.BufferGeometry()
  const points=new T.BufferAttribute(new Float32Array(3*count),3)
  geometry.setAttribute('position',points)
  const spray=new T.Points(geometry,new T.ShaderMaterial({
    depthWrite:false,transparent:true,
    vertexShader:`varying float seed;varying float fade;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        seed=fract(float(gl_VertexID)*.618034);
        fade=smoothstep(1.,7.,-eye.z)*(1.-smoothstep(26.,52.,-eye.z));
        gl_PointSize=clamp((.4+seed)*${paradise?'118.':canyon?'46.':'28.'}/max(1.,-eye.z),1.,16.);
      }`,
    fragmentShader:`varying float seed;varying float fade;uniform float time;
      void main(){
        vec2 p=gl_PointCoord-.5;
        ${paradise?`
        float a=seed*36.+time*(1.+seed);
        p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
        p.y*=2.3;
        vec3 color=mix(vec3(1.,.26,.18),vec3(1.,.92,.42),step(.5,seed));
        `:canyon?`vec3 color=vec3(1.,.75,.33);`:`vec3 color=vec3(.8,1.,1.);`}
        gl_FragColor=vec4(color,fade*(1.-smoothstep(.16,.5,length(p))));
      }`,
    uniforms:{time:{value:0}}
  }))
  spray.frustumCulled=false
  scene.add(spray)
  let time=0
  return (dt:number,d:number)=>{
    time+=dt
    spray.material.uniforms.time.value=time
    for(let i=0;i<count;i++){
      const z=i*54/count+54*Math.ceil((d-i*54/count-3)/54)
      const seed=i*.618034%1
      if(canyon||paradise){
        const x=8+23*Math.sin(i*27)+2.6*Math.sin(time*.71+i)
        const y=paradise?13-(time*1.4+17*seed)%17:6+5*Math.sin(i*61+time*.38)
        points.setXYZ(i,x,y,-z+Math.cos(i+time))
      }else{
        const age=(time*1.6+seed)%1,lip=crest(z)
        points.setXYZ(i,lip-age*(1.5+Math.sin(34*i)),water(lip,z)+age*(1-age)*(3+2*Math.sin(i*11)),-z)
      }
    }
    points.needsUpdate=true
  }
}
