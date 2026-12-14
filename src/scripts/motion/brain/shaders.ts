// GLSL ES 3.00 uit Forgeline-Brain.html, met één zichtbaar lichtpad.
export const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 tangent;
// x = ribbel, y = lengte langs de curve, z = materiaal, w = omgevingsschaduw
layout(location=3) in vec4 data;
uniform mat3 turn;
uniform vec2 scale;
uniform float lift;
out vec3 P,N,T;
out vec4 D;
void main(){
 P=turn*((pos-vec3(500,420,0))*vec3(1,-1,1));
 N=turn*(normal*vec3(1,-1,1));
 T=turn*(tangent*vec3(1,-1,1));
 D=data;
 gl_Position=vec4((P.xy+vec2(0,lift))*scale,-P.z/900.,1);
}`;

export const fragment = `#version 300 es
precision highp float;
in vec3 P,N,T;
in vec4 D;
out vec4 color;
uniform vec3 spark;
uniform vec2 mouse;
uniform float travel,power;
float sat(float v){return clamp(v,0.,1.);}
float gloss(vec3 n,vec3 h,float p){return pow(sat(dot(n,normalize(h))),p);}
void main(){
 vec3 n=normalize(N),t=normalize(T);
 float ao=D.w, kind=D.z;
 vec3 key=normalize(vec3(-.72+mouse.x*.68,1.+mouse.y*.6,.54));
 vec3 halfK=normalize(key+vec3(0,0,1.));
 vec3 rel=spark-P;
 float radius=length(rel);
 vec3 hot=vec3(1.,.31,.035);
 vec3 col;
 if(kind<.5){
   // Laat de fijnste ribbels wegvallen als ze kleiner worden dan een pixel.
   float w=length(vec2(dFdx(D.x),dFdy(D.x)));
   float phase=D.x*6.2831853+.55*sin(D.y*.026+D.x*.19)+.35*sin(D.x*1.51)+.14*sin(D.y*.031-D.x*2.7);
   float fade=1.-smoothstep(.28,.65,w);
   vec3 b=normalize(cross(t,n));
   vec3 rib=normalize(n+b*.52*sin(phase));
   float valley=.5+.5*cos(phase);
   float groove=mix(.59,.12+.88*valley,fade);
   float shine=gloss(n,halfK,25.)+.46*gloss(n,vec3(.85,.45,.57),34.);
   float soft=gloss(n,halfK,11.)+.57*gloss(n,vec3(1.,.52,.46),16.);
   float spec=mix(soft*.32+shine*.45,shine*(.54+.46*cos(phase-.85)),fade);
   float strip=gloss(n,vec3(-.72,.88,.57),8.)*smoothstep(-160.,390.,P.y-.42*P.x);
   float edge=gloss(n,vec3(-.85,.56,.14),10.)+.65*gloss(n,vec3(.42,.93,.12),16.);
   float rim=pow(1.-abs(n.z),3.)*sat(n.y+.55);
   float light=(.043+.15*sat(dot(n,key))+.09*soft+.84*edge+.34*rim+.48*strip)*groove+
      spec*(.59+.41*groove)*.83;
   light+=.245*gloss(n,vec3(-.8,-.4,.62),28.)*groove;
   light+=.31*gloss(n,vec3(-.84,.22,.52),19.)*groove+.17*gloss(n,vec3(.55,-.83,.24),13.)*groove;
   light*=.92+.08*cos(D.x*1.86+sin(D.y*.012));
   col=vec3(.029)+vec3(.98,.995,1.025)*light*ao;
   col+=hot*exp(-radius*.014)*power*(.09+.84*sat(dot(rib,normalize(rel))))*groove;
 }else{
   float spec=gloss(n,halfK,36.)+.75*gloss(n,vec3(.86,.43,.65),42.);
   float edge=pow(1.-abs(n.z),3.);
   float mid=sat(dot(n,key)+.12);
   float steel=.065+.21*mid+.32*edge+.18*gloss(n,halfK,6.);
   col=vec3(steel*.79+spec*.88)+hot*.55*exp(-radius*.018)*power;
   if(kind>3.5 || abs(kind-2.)<.1){
     float heat=kind>3.5 ? exp(-radius*.021) : exp(-abs(D.y-travel)*.018);
     col=vec3(1.,.47,.026)*(.27+.74*mid+.23*edge)+vec3(1.,.87,.52)*spec*.85;
     col+=vec3(1.,.65,.31)*heat*power;
   }
 }
 color=vec4(col,1.);
}`;

// Tweede tekenstap voor het licht rond de vonk op de oranje lijn.
export const glowVertex = `#version 300 es
precision highp float;
uniform vec3 spark;
uniform vec2 scale;
uniform float lift;
out vec2 uv;
void main(){
 uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4((spark.xy+vec2(0,lift)+uv*90.)*scale,-(spark.z+20.)/900.,1.);
}`;

export const glowFragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform float power;
void main(){
 float r=length(uv);
 float a=power*(.32*exp(-r*4.8)+.57*exp(-r*13.)+.95*exp(-r*49.));
 color=vec4(vec3(1.,.38+.54*exp(-r*22.),.05+.71*exp(-r*22.))*a,a);
}`;
