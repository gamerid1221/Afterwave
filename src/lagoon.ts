import {sound} from './audio'
import {midnight,storm,canyon,lightningRate} from './track'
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
   uniforms,defines:midnight?{NIGHT:1}:storm?{STORM:1}:canyon?{CANYON:1}:{},depthWrite:false,depthTest:false,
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
    #ifdef NIGHT
    float moon=length(p-vec2(-.215,.807));
    vec3 col=mix(vec3(.24,.12,.47),vec3(.012,.01,.094),smoothstep(.62,.96,p.y));
    float veil=noise(p*vec2(8.,21.)+noise(p*7.));
    col+=vec3(.06,.19,.36)*veil*veil;
    // Each sheet has a defined lower hem and long, wind-sheared rays above.
    for(int j=0;j<3;j++){
      float layer=float(j);
      float t=clock*.12+layer*2.17;
      float x=p.x+.04*sin(p.x*15.+t)+.022*sin(29.*p.x-t);
      float h=p.y-(.744+.048*layer+.044*sin(7.*x+t)+.019*sin(18.*x-t));
      float rayX=(p.x+.23*h+.019*sin(p.x*16.-t)+.015*t);
      float filaments=.39+.42*noise(vec2(rayX*97.,t))+.19*noise(vec2(rayX*330.,t));
      float intensity=smoothstep(-.021,.005,h)*exp(-max(h,0.)*16.);
      intensity+=.19*exp(-abs(h)*95.);
      vec3 hue=mix(vec3(.05,.98,.71),vec3(.36,.09,.88),smoothstep(.0,.115,h+.042*sin(6.*x+t)));
      col+=hue*filaments*intensity*(.64+.29*sin(t+9.*p.x));
    }
    vec2 stars=p*135.;
    col+=smoothstep(.962,1.,hash(floor(stars)))*(1.-smoothstep(.01,.15,length(fract(stars)-.5)));
    col+=vec3(.46,.83,1.)*(exp(-moon*19.)+.87*(1.-smoothstep(.048,.049,moon)));
    if(p.y<.663+.075*noise(p*23.))col=vec3(.09,.06,.23);
    #elif defined(STORM)
    vec2 uv=p*vec2(4.,10.);
    float clouds=.56*noise(uv)+.26*noise(uv*2.3)+.13*noise(uv*5.)+.05*noise(uv*15.);
    vec3 col=mix(vec3(.54,.72,.8),vec3(.055,.07,.18),smoothstep(.59,.91,p.y+.29*(clouds-.47)));
    col+=vec3(.31,.26,.22)*exp(-6.*length((p-vec2(-.24,.69))*vec2(1.,2.)));
    float bolt=p.x+.28+.33*(p.y-.75)+.056*(noise(vec2(p.y*45.))-.5)+.012*noise(vec2(p.y*173.));
    float fork=bolt-.62*(.797-p.y)+.009*sin(p.y*150.);
    float flash=pow(max(0.,cos(clock*${lightningRate})),24.);
    col+=flash*vec3(.35,.54,.85)*(exp(-abs(fork)*480.)*(1.-smoothstep(.79,.80,p.y))*smoothstep(.71,.76,p.y)+.28*exp(-length(p-vec2(-.29,.82))*7.));
    col+=flash*vec3(.57,.76,1.)*(exp(-abs(bolt)*550.)+.19*exp(-abs(bolt)*18.))*smoothstep(.64,.71,p.y)*(1.-smoothstep(.85,.92,p.y));
    #else
    #ifdef CANYON
    vec2 sun=p-vec2(-.115,.846);
    #else
    vec2 sun=p-vec2(-.19,.853);
    #endif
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
    #ifdef CANYON
    col=mix(col*vec3(1.,.79,.68),vec3(.44,.32,.51),smoothstep(.84,1.13,p.y)*.86);
    col+=vec3(1.,.62,.23)*(.63*exp(-r*9.)+1.-smoothstep(.058,.06,r));
    #else
    float angle=atan(sun.y,sun.x);
    float beams=noise(vec2(angle*11.,clock*.08));
    col+=vec3(.23,.16,.065)*beams*exp(-r*3.);
    #endif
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
    #endif
    gl_FragColor=vec4(col,1.);
   }`
 }))
 sky.frustumCulled=false
 sky.renderOrder=-100
 scene.add(sky)
 const material=new T.ShaderMaterial({
   uniforms,defines:midnight?{NIGHT:1}:storm?{STORM:1}:canyon?{CANYON:1}:{},side:T.DoubleSide,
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
    #ifdef STORM
    ridge+=.68*sin(world.z*.17)+.22*sin(world.z*.39);
    #endif
    vec2 q=p*vec2(.43,1.14);
    float swell=noise(q*.55+clock*.21);
    float ripple=noise(q*2.4+vec2(2.*swell,clock*.79));
    float grain=noise(q*8.+vec2(clock,-clock));
    float stripe=swell*.54+ripple*.32+grain*.14;
    float foam=abs(ridge+.42*sin(p.y*1.7)+.44*swell);
    float light=clamp(world.y*.125+.12+stripe*.15+.095+.16*sin(world.x*.49+world.z*.13),0.,1.);
    vec3 col=mix(vec3(.005,.34,.335),vec3(.025,.84,.69),light);
    #ifdef STORM
    // Break in patches, with foam spilling down the face toward the trough.
    float breaking=smoothstep(.29,.78,noise(vec2(p.y*.14,clock*.31))+.12*sin(-p.y*.066));
    vec2 flow=vec2(ridge*1.4+clock*1.9,p.y*.76-clock*.31);
    float wash=noise(flow+2.*swell)*.66+noise(flow*3.+ripple)*.34;
    foam=abs(ridge+.21*sin(p.y*1.7)+.35*(grain-.5));
    foam*=mix(2.35,1.12,breaking);
    if(ridge<0.)foam=max(0.,foam-breaking*wash*1.7);
    vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
    float sky=pow(1.-clamp(dot(normal,-ray/dist),0.,1.),3.);
    float translucent=smoothstep(-6.,-.4,ridge)*(1.-smoothstep(0.,5.,ridge));
    col=mix(vec3(.018,.09,.17),vec3(.035,.57,.56),.68*translucent+.21*stripe+.11*wash);
    col+=vec3(.26,.37,.42)*sky*(.55+.45*wash);
    col+=vec3(.035,.084,.095)*normal.y;
    // Raindrops spread into rings and fade before reaching the next cell.
    if(dist<34.){
      vec2 cell=p*1.25;
      float seed=hash(floor(cell));
      float age=fract(clock*1.84+seed*37.);
      float ring=length(fract(cell)-.5+.21*vec2(sin(37.*seed),cos(19.*seed)));
      float drop=1.-smoothstep(.013,.046,abs(ring-.34*age));
      col+=vec3(.18,.42,.51)*drop*(1.-age)*step(.48,seed)*(1.-smoothstep(12.,34.,dist));
    }
    col+=vec3(.11,.18,.24)*pow(max(0.,cos(clock*${lightningRate})),24.)*sky;
    #endif
    #ifdef NIGHT
    float pulse=.5+.5*sin(.45*p.y+clock*1.7+stripe*4.);
    col=mix(vec3(.012,.019,.12),vec3(.016,.42,.61),light*light);
    col+=vec3(.04,.54,.56)*smoothstep(.61,.87,stripe)*(.4+.6*pulse);
    col+=vec3(.15,.045,.27)*pulse*(1.-light);
    #endif
    #ifdef CANYON
    float transfer=exp(-pow(abs((world.z+301.)/34.),2.));
    foam=min(foam,abs(world.x+2.5+.4*ripple)+8.*(1.-transfer));
    col=mix(vec3(.018,.21,.31),vec3(.10,.78,.77),light);
    float bend=-mod(-world.z,500.)+.28*world.x;
    float arch=min(min(abs(bend+52.),abs(bend+175.)),min(abs(bend+218.),min(abs(bend+340.),abs(bend+462.))));
    col*=mix(vec3(.44,.55,.72),vec3(1.),smoothstep(1.,4.,arch+.33*swell));
    float amber=pow(.5+.5*sin(.46*world.x+.11*world.z+stripe*2.),5.);
    col+=vec3(.44,.18,.045)*amber*(.22+.78*stripe);
    #endif
    #if !defined(NIGHT) && !defined(CANYON) && !defined(STORM)
    // Moving patterns of refracted light in the shallows.
    vec2 reef=p*.93+vec2(clock*.13,-clock*.2);
    reef+=.46*sin(reef.yx*1.9+clock*.48);
    float caustic=abs(sin(reef.x*2.+swell)+cos(reef.y*2.4+ripple*.5));
    col+=vec3(.18,.21,.085)*exp(-caustic*7.)*(1.-smoothstep(1.,4.,world.y))*(1.-smoothstep(12.,36.,dist));
    #endif
    col=mix(col,vec3(.51,.96,.83),.105*smoothstep(.52,.9,stripe));
    float reflection=exp(-abs(ray.x+dist*.29)*5./dist);
    col+=vec3(.05,.04,.022)*reflection*(.5+swell);
    float edge=1.-smoothstep(.46,2.3,foam-1.65*(stripe-.46)-.6*grain);
    #ifdef STORM
    edge*=.18+.65*smoothstep(.36,.72,.54*wash+.31*ripple+.15*grain);
    col+=vec3(.018,.1,.085)*translucent*wash;
    #endif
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
    #ifdef STORM
    float pier=mod(-world.z-33.-.33*(world.x+9.)+40.5,81.)-40.5;
    float shadow=(1.-smoothstep(.85,1.8,abs(pier+.26*ripple)))*smoothstep(-10.,-8.,world.x)*(1.-smoothstep(-4.,.6,world.x));
    col*=1.-shadow*.43;
    #endif
    #if !defined(STORM) && !defined(CANYON) && !defined(NIGHT)
    float pier=mod(-world.z-33.-.33*(world.x+19.)+40.5,81.)-40.5;
    float shadow=(1.-smoothstep(.85,1.8,abs(pier+.26*ripple)))*smoothstep(-20.,-18.,world.x)*(1.-smoothstep(-14.,-9.4,world.x));
    col*=1.-shadow*.43;
    #endif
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
    #ifdef NIGHT
    col*=vec3(.38,.94,1.);
    float shore=exp(-abs(world.x+18.)*.19)+exp(-abs(world.x-34.)*.19);
    float shimmer=noise(vec2(p.x*1.9,p.y*.36+clock*.42)+swell);
    col+=vec3(.26,.08,.81)*shore*(.36+shimmer);
    float plankton=smoothstep(.83,.96,noise(p*13.+swell+clock*.23));
    col+=vec3(.2,1.,1.)*plankton*(.22+.78*pulse);
    float foamLight=exp(-abs(ridge)*.43);
    col+=vec3(.01,.29,.44)*foamLight*(.65+.35*pulse);
    float wakeGlow=exp(-.72*abs(wake.x))*smoothstep(-.5,1.,wake.y)*(1.-smoothstep(1.,8.,wake.y));
    col+=vec3(.06,.43,.74)*wakeGlow*(.33+stripe);
    col+=vec3(.01,.31,.34)*exp(-.56*length(wake));
    #endif
    float mist=smoothstep(19.,110.,dist);
    #ifdef NIGHT
    col=mix(col,vec3(.09,.06,.23),mist);
    #elif defined(STORM)
    col=mix(col,vec3(.54,.72,.8),mist);
    #elif defined(CANYON)
    col=mix(col,vec3(1.,.73,.51),mist);
    #else
    col=mix(col,vec3(1.,.908,.76),mist*.96);
    #endif
    gl_FragColor=vec4(col,1.);
   }`
 })
 const droplets=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xf0fff9}),420)
 droplets.frustumCulled=false
 scene.add(droplets)
 const dot=new T.Object3D()
 function update(x:number,y:number,d:number,h:number,air:boolean,dt:number){
   uniforms.clock.value+=dt
   sound?.environment(x,d,uniforms.clock.value)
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
