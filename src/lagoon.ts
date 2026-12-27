import {canyon} from './track'
import * as T from 'three'
import {water} from './surf'

const textureNoise=`
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),
             mix(hash(a+vec2(0,1)),hash(a+vec2(1)),b.x),b.y);
}
`

export function lagoon(scene:T.Scene){
 const trail=Array.from({length:20},()=>new T.Vector2(0,0))
 let previous=-100
 const uniforms={clock:{value:0},rider:{value:new T.Vector3()},trail:{value:trail},offset:{value:0}}
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms,depthWrite:false,depthTest:false,
   vertexShader:`varying vec3 skyRay;
   void main(){
     vec3 eye=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
     // Rotate camera rays into world space without translating the horizon.
     skyRay=eye*mat3(viewMatrix);
     gl_Position=vec4(position.xy,1.,1.);
   }`,
   fragmentShader:`varying vec3 skyRay;
   uniform float clock;
   ${textureNoise}
   void main(){
    // Project the painted panorama onto a fixed plane facing the course.
    vec2 p=skyRay.xy/max(.12,-skyRay.z)*.92+vec2(0.,.655);
    vec2 sun=p-vec2(-.19,.853);
    float r=length(sun);
    vec3 col=mix(vec3(1.,.919,.782),vec3(.38,.70,.875),smoothstep(.64,1.04,p.y));
    float wisps=noise(vec2(p.x*6.,(p.y-.18*p.x+.055*sin(p.x*5.))*90.));
    col=mix(col,vec3(1.,.988,.93),.64*smoothstep(.64,.88,wisps));
    col+=vec3(.56,.32,.135)*exp(-r*6.);
    col=mix(col,vec3(1.,1.,.89),1.-smoothstep(.049,.051,r));
    // Sunlit banks of cloud behind the ridge.
    float cloud=.737+.036*sin(13.*p.x)+.043*noise(p*vec2(17.,8.))+.016*noise(47.*p);
    col=mix(col,vec3(1.,.982,.91),.82*(1.-smoothstep(cloud-.009,cloud,p.y)));
    float farPeak=.72+.14*abs(sin(p.x*9.+.68))+.038*noise(vec2(32.*p.x,7.))-.10*abs(p.x);
    if(p.y<farPeak)col=mix(col,vec3(.74,.74,.78),.42*smoothstep(.65,.88,p.y));
    float x=p.x-.055;
    float ridge=.69+.18*max(0.,1.-abs(x)*3.55)+.012*noise(p*49.);
    float peak=.898-abs(x)*1.08;
    float cut=.85-abs(x)*1.08;
    if(p.y<max(ridge,peak)&&!(p.y<cut&&p.y>.817)){
      vec3 rock=mix(vec3(.64,.47,.28),vec3(1.,.84,.55),step(x+.008*sin(43.*p.y),0.));
      float crag=noise(vec2(120.*(x-.63*sign(x)*p.y),32.*p.y));
      rock+=.11*(crag-.52)+.05*step(.61,crag);
      rock+=.09*step(.57,noise(vec2((x+p.y*.43)*85.,p.y*8.)));
      col=mix(rock,vec3(1.,.895,.725),1.-smoothstep(.642,.91,p.y));
    }
    float hills=.68+.073*sin(p.x*11.-1.8)+.038*sin(p.x*19.)+.023*noise(p*24.);
    if(p.y<hills)col=mix(vec3(1.,.894,.72),vec3(.69,.57,.33),smoothstep(.59,.84,p.y));
    float band=noise(vec2(p.x*21.,p.y*81.));
    float veil=abs(p.y-.746-.012*sin(p.x*18.)-.011*band);
    col=mix(col,vec3(1.,.97,.89),.45*(1.-smoothstep(.001,.014,veil))*smoothstep(.33,.62,band));
    // A loose flock banks over the ridge. Only the birds use animation time.
    if(p.y>.80 && p.y<1.06){
      float phase=.16*clock+.48;
      vec2 flock=vec2(.55*sin(phase),.905+.033*sin(phase*2.));
      for(int i=0;i<7;i++){
        float f=float(i);
        float beat=clock*(9.2+.22*f)+f*2.4;
        float glide=smoothstep(-.55,.55,sin(clock*1.7+f));
        float flap=mix(.12,sin(beat),glide);
        float span=.015+.004*sin(f*7.);
        vec2 pos=flock+vec2((f-3.)*.042+.006*sin(phase*4.+f),
          -.014*abs(f-3.)+.011*sin(clock*1.15+f*3.)-.0016*flap);
        vec2 b=p-pos;
        float wing=abs(b.x)/span;
        float curve=span*(.30*sin(3.25*wing)+.50*wing*flap+.19*cos(phase)*b.x/span);
        float edge=max(abs(b.y-curve)-span*(.119-.092*wing),abs(b.x)-span);
        col=mix(col,vec3(.20,.27,.31),1.-smoothstep(-.0006,.0011,edge));
      }
    }
    gl_FragColor=vec4(col,1.);
   }`
 }))
 sky.frustumCulled=false
 sky.renderOrder=-100
 scene.add(sky)
 const material=new T.ShaderMaterial({
   uniforms,defines:canyon?{CANYON:1}:{},side:T.DoubleSide,
   vertexShader:`varying vec3 world;
   void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
   fragmentShader:`varying vec3 world;
   uniform float clock;
   uniform vec3 rider;
   uniform vec2 trail[20];
   uniform float offset;
   ${textureNoise}
   void main(){
    vec2 p=world.xz;
    vec3 ray=world-cameraPosition;
    float dist=length(ray);
    float ridge=world.x-8.+1.6*sin(world.z*.048);
    vec2 q=p*vec2(.43,1.14);
    float swell=noise(q*.55+clock*.21);
    float ripple=noise(q*2.4+vec2(2.*swell,clock*.79));
    float grain=noise(q*8.+vec2(clock,-clock));
    float stripe=swell*.54+ripple*.32+grain*.14;
    float foam=abs(ridge+.42*sin(p.y*1.7)+.44*swell);
    float light=clamp(world.y*.125+.12+stripe*.15+.095+.16*sin(world.x*.49+world.z*.13),0.,1.);
    vec3 col=mix(vec3(.005,.34,.335),vec3(.025,.84,.69),light);
    #ifdef CANYON
    float transfer=exp(-pow(abs((world.z+301.)/34.),2.));
    foam=min(foam,abs(world.x+2.5+.4*ripple)+8.*(1.-transfer));
    col=mix(vec3(.018,.21,.31),vec3(.10,.78,.77),light);
    col*=.84+.16*smoothstep(-.6,.25,sin(world.z*.107+.19*world.x));
    #endif
    col=mix(col,vec3(.51,.96,.83),.105*smoothstep(.52,.9,stripe));
    float reflection=exp(-abs(ray.x+dist*.29)*5./dist);
    col+=vec3(.05,.04,.022)*reflection*(.5+swell);
    float edge=1.-smoothstep(.46,2.3,foam-1.65*(stripe-.46)-.6*grain);
    col=mix(col,vec3(.98,1.,.925),edge*(.63+.37*grain));
    float spray=smoothstep(.52,.8,grain*.6+ripple*.4)*exp(-pow(abs(foam-2.65-.4*sin(p.y)),2.)*1.7);
    col=mix(col,vec3(.98,1.,.89),spray*.47);
    float surf=exp(-pow(abs(foam-2.38+.57*(swell-.5)),2.)*2.2);
    if(surf>.008){
      float cells=noise(p*vec2(8.,11.)+ripple+clock*.36);
      float flecks=noise(p*27.+cells*1.55-clock*.64);
      float lace=smoothstep(.35,.71,.45*cells+.32*flecks+.23*grain);
      col=mix(col,vec3(.925,1.,.982),surf*(.12+.83*lace));
    }
    float pier=mod(-world.z-33.-.33*(world.x+9.)+40.5,81.)-40.5;
    float shadow=(1.-smoothstep(.85,1.8,abs(pier+.26*ripple)))*smoothstep(-10.,-8.,world.x)*(1.-smoothstep(-4.,.6,world.x));
    col*=1.-shadow*.43;
    vec2 wake=p-rider.xz;
    float shade=1.-smoothstep(.1,1.,length((wake-vec2(.32,.16))*vec2(1.42,.67)));
    col*=1.-.42*shade*(1.-smoothstep(.5,2.,abs(rider.y-world.y)));
    // Sample the actual carve history. Two aerated ribbons spread away
    // from the rails, leaving a broken, fading trail of bubbles.
    float age=(wake.y-offset)/.55;
    if(age>0. && age<18. && abs(wake.x)<9.){
      int j=int(floor(age));
      vec2 path=mix(trail[j],trail[j+1],fract(age));
      float crossWake=abs(p.x-path.x);
      float churn=noise(p*vec2(6.,3.)+vec2(.43*clock,-clock));
      float bubbles=noise(p*vec2(27.,16.)+churn*3.);
      float lace=noise(p*vec2(12.,7.)-clock*.53);
      float width=.18+age*.083+.32*(churn-.5);
      float filaments=abs(crossWake-width+.12*(lace-.5));
      float body=1.-smoothstep(.025,.28+age*.029,filaments);
      float scatter=smoothstep(.35,.68,bubbles*.55+lace*.45);
      float froth=body*(.28+scatter)+.38*scatter*(1.-smoothstep(.1,width+.18,crossWake));
      float opacity=path.y*smoothstep(0.,1.75,age)*(1.-smoothstep(4.,18.,age));
      col=mix(col,vec3(.39,.97,.89),body*opacity*.45);
      col=mix(col,vec3(.97,1.,.993),clamp(froth*opacity,0.,1.));
    }
    float mist=smoothstep(19.,110.,dist);
    col=mix(col,vec3(1.,.908,.76),mist*.96);
    gl_FragColor=vec4(col,1.);
   }`
 })
 const droplets=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xf0fff9}),420)
 droplets.frustumCulled=false
 scene.add(droplets)
 const dot=new T.Object3D()
 function update(x:number,y:number,d:number,h:number,air:boolean,dt:number){
   uniforms.clock.value+=dt
   uniforms.rider.value.set(x,y,-d)
   const step=.55
   const bucket=Math.floor(d/step)
   if(bucket<previous||bucket-previous>=trail.length){
     trail.forEach(v=>v.set(x,0))
     previous=bucket
   }
   const priorX=trail[0].x,first=previous
   while(previous<bucket){
     trail.unshift(trail.pop()!)
     previous++
     trail[0].set(priorX+(x-priorX)*(previous-first)/(bucket-first),air?0:1)
   }
   trail[0].set(x,air?0:1)
   uniforms.offset.value=d-bucket*step
   droplets.visible=!air
   if(air)return
   for(let i=0;i<420;i++){
     const age=(d*.42+i*.618034)%1
     const side=i%2?-1:1
     const wx=x-Math.sin(h)*age*1.6+side*(.17+age*(.82+.65*Math.sin(i*54)))*(1-side*h*.64)
     const z=d-.4-age*3.8
     dot.position.set(wx,water(wx,z)+.07+age*(1-age)*(2.3+2.25*Math.cos(i*39)),-z)
     const r=(.006+.012*(1+Math.sin(i*71)))*(1-age*.68)
     dot.scale.set(r,r*(1.35+.55*Math.cos(i)),r*1.2)
     dot.updateMatrix()
     droplets.setMatrixAt(i,dot.matrix)
   }
   droplets.instanceMatrix.needsUpdate=true
 }
 return {material,update}
}
