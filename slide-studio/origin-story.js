;(()=>{
'use strict'
// React Bits by David Haz · Aurora, Iridescence, Silk.
// Adapted from Slide Studio's local source registry for this presentation.
// MIT + Commons Clause v1.0. Full notice in react-bits.txt.
const fragments=[`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[5];
uniform int uStopCount;
uniform float uAmplitude;
uniform float uBlend;
uniform float uHeight;
uniform float uScale;
uniform float uGlow;
uniform float uBrightness;
uniform int uLayers;
uniform float uFlip;
uniform vec3 uPointer;
uniform float uReveal;
uniform float uOpacity;
uniform float uLightMode;
out vec4 outColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(uStopCount - 1);
  int i = int(min(floor(x), float(uStopCount - 2)));
  float f = x - float(i);
  f = f * f * (3.0 - 2.0 * f);
  vec3 lch = mix(uStops[i], uStops[i + 1], f);
  lch.x = mix(lch.x, min(lch.x, 0.7), uLightMode);
  return toSrgb(oklabToLinear(vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z))));
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float y = 1.0 - frag.y / uResolution.y;
  y = mix(y, 1.0 - y, uFlip);
  float u = frag.x / uResolution.x;
  float X = (frag.x - uResolution.x * 0.5) / uResolution.y;
  float t = uTime;
  float reach = uPointer.z * exp(-pow((X - uPointer.x) / 0.38, 2.0));

  vec3 glow = vec3(0.0);
  float cover = 0.0;
  for (int k = 0; k < 3; k++) {
    if (k >= uLayers) break;
    float layer = float(k);
    float seed = layer * 13.7;
    float pace = t * (1.0 - layer * 0.18);
    float warp = snoise(vec2(X * 0.45 * uScale + pace * 0.02 + seed, pace * 0.05 + seed));
    float wave = snoise(vec2(X * 0.75 * uScale + warp * 0.35 - pace * 0.03 + seed, pace * 0.07 - seed)) * 0.72
      + snoise(vec2(X * 1.6 * uScale + warp * 0.5 + pace * 0.04 - seed, pace * 0.1 + seed * 0.5)) * 0.28;
    float hem = uHeight + layer * 0.07 + wave * 0.15 * uAmplitude;
    hem += reach * 0.08 * (layer < 0.5 ? 1.0 : 0.4);
    hem = mix(-0.25, hem, uReveal);

    float soft = (0.04 + uBlend * 0.16) * (1.0 + layer * 0.9);
    float rise = hem - y;
    float low = -soft - uGlow * 0.14;
    float high = 0.26 + soft * 0.6;
    float body = pow(smootherstep(low, high, rise), 1.5 + uGlow * 0.6);
    float lobes = 0.86 + 0.14 * snoise(vec2(X * 0.9 * uScale - pace * 0.025 + seed, y * 0.3 + pace * 0.04));
    float alpha = body * lobes * (layer < 0.5 ? 1.0 : 0.32 / layer);
    alpha = clamp(alpha * (1.0 + reach * 0.25 * smootherstep(0.9, 0.0, abs(y - hem))), 0.0, 1.0);

    vec3 tint = ramp(u + 0.05 * sin(pace * 0.08 + layer * 2.3) + layer * 0.1 + max(rise, 0.0) * 0.05);
    glow = 1.0 - (1.0 - glow) * (1.0 - tint * alpha);
    cover = 1.0 - (1.0 - cover) * (1.0 - alpha);
  }

  float fade = smootherstep(0.0, 0.7, uReveal) * uOpacity;
  float strength = clamp(uBrightness, 0.0, 2.0);
  glow *= fade * min(strength, 1.0);
  cover *= fade * min(strength, 1.0);
  glow = 1.0 - pow(1.0 - glow, vec3(max(strength, 1.0)));
  float dither = (hash(frag) - 0.5) / 255.0;

  if (uLightMode > 0.5) {
    vec3 tint = cover > 0.0001 ? glow / cover : vec3(0.0);
    cover *= smootherstep(0.0, 0.25, cover);
    float alpha = cover * 0.7;
    outColor = vec4(tint * alpha + dither, clamp(alpha + dither, 0.0, 1.0));
    return;
  }
  outColor = vec4(glow + dither + (1.-cover)*vec3(.036,.018,.105),1.);
}`,
`#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform vec2 uMouse;
uniform float uAmplitude;
uniform float uScale;
uniform float uRotation;
uniform int uDetail;
uniform float uWarp;
uniform float uHue;
uniform float uSaturation;
uniform float uBrightness;
uniform float uContrast;
uniform float uGrain;
uniform float uSeed;
uniform float uFade;
uniform float uOpacity;
uniform sampler2D uField;
uniform float uStir;
uniform vec3 uPointer;
uniform float uSheen;
uniform vec4 uSwirls[6];
in vec2 vUv;
out vec4 outColor;

vec3 hueRotate(vec3 c, float angle) {
  const vec3 k = vec3(0.57735027);
  float ca = cos(angle);
  return c * ca + cross(k, c) * sin(angle) + k * dot(k, c) * (1.0 - ca);
}

float smootherstep(float edge, float x) {
  float t = clamp(x / edge, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float hash(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}

void main() {
  float mr = min(uResolution.x, uResolution.y);
  vec2 aspect = uResolution / mr;
  vec2 st = vUv - vec2(0.);

  for (int k = 0; k < 6; k++) {
    vec4 swirl = uSwirls[k];
    if (swirl.w == 0.0) continue;
    vec2 delta = (st - swirl.xy) * aspect;
    float angle = swirl.w * exp(-dot(delta, delta) / (swirl.z * swirl.z));
    float ca = cos(angle);
    float sa = sin(angle);
    st = swirl.xy + vec2(ca * delta.x - sa * delta.y, sa * delta.x + ca * delta.y) / aspect;
  }

  vec2 uv = (st * 2.0 - 1.0) * aspect;
  float c = cos(uRotation);
  float s = sin(uRotation);
  uv = mat2(c, -s, s, c) * uv / uScale;
  uv += (uMouse - vec2(0.5)) * uAmplitude;

  float d = -uTime * 0.5;
  float a = 0.0;
  for (int i = 0; i < 24; i++) {
    if (i >= uDetail) break;
    float fi = float(i);
    a += cos(fi - d - a * uv.x * uWarp);
    d += sin(uv.y * fi + a);
  }
  d += uTime * 0.5;
  vec3 col = vec3(cos(uv * vec2(d, a)) * 0.6 + 0.4, cos(a + d) * 0.5 + 0.5);
  col = cos(col * cos(vec3(d, a, 2.5)) * 0.5 + 0.5) * uColor;

  vec2 toPointer = (vUv - uPointer.xy) * aspect;
  col += col * uPointer.z * uSheen * 0.8 * exp(-dot(toPointer, toPointer) / 0.09);

  col = hueRotate(col, uHue);
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma), col, uSaturation);
  col = (col - 0.5) * uContrast + 0.5;
  col *= uBrightness;
  col += (hash(gl_FragCoord.xy + uSeed) - 0.5) * uGrain * 0.12;
  col = clamp(col, 0.0, 1.0);

  float alpha = uOpacity;
  if (uFade > 0.0) {
    vec2 px = vUv * uResolution;
    float edge = uFade * mr * 0.5;
    alpha *= smootherstep(edge, px.x) * smootherstep(edge, uResolution.x - px.x);
    alpha *= smootherstep(edge, px.y) * smootherstep(edge, uResolution.y - px.y);
  }
  outColor = vec4(col * alpha, alpha);
}`,
`#version 300 es
precision highp float;

uniform vec2 uView;
uniform float uScale;
uniform float uRotation;
uniform float uTime;
uniform float uWave;
uniform float uRipple;
uniform float uFold;
uniform vec2 uShift;
uniform vec4 uPointer;
uniform vec2 uDrag;
uniform vec4 uWaves[4];

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2 r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 rot = mat2(c, -s, s, c);
  return rot * uv;
}

vec2 bend(vec2 uv) {
  vec2 aspect = vec2(uView.x / uView.y, 1.0);
  vec2 offset = (uv - uPointer.xy) * aspect;
  float touch = uPointer.z * exp(-dot(offset, offset) / (uPointer.w * uPointer.w));
  uv -= uDrag * touch;
  for (int i = 0; i < 4; i++) {
    vec4 wave = uWaves[i];
    if (wave.w <= 0.0) continue;
    vec2 q = (uv - wave.xy) * aspect;
    float dist = length(q);
    float front = dist - wave.z;
    float ring = exp(-front * front * 60.0) * wave.w;
    uv += q / max(dist, 0.0001) / aspect * ring * 0.034 * sin(front * 34.0);
  }
  return uv;
}

float silk(vec2 vUv) {
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale + uShift;
  float tOffset = uTime;
  tex.y += 0.03 * uWave * sin(8.0 * tex.x - tOffset);
  return 0.6 + 0.4 * uFold * sin(5.0 * (tex.x + tex.y + cos(3.0 * tex.x + 5.0 * tex.y) + 0.02 * tOffset) + uRipple * sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));
}

uniform sampler2D uBloom;
uniform vec3 uColor;
uniform vec3 uSheenColor;
uniform float uNoiseIntensity;
uniform float uDepth;
uniform float uSheen;
uniform float uGlow;
uniform float uLightMode;
uniform vec3 uLight;
uniform vec2 uStep;
uniform float uPresence;
uniform float uFade;
out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 softClip(vec3 c) {
  vec3 over = max(c - 0.75, 0.0);
  return min(c, 0.75) + 0.25 * (1.0 - exp(-over * 4.0));
}

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  vec2 coord = bend(vUv);
  float pattern = silk(coord);
  float rnd = noise(gl_FragCoord.xy);
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);

  float gx = silk(coord + vec2(uStep.x, 0.0)) - pattern;
  float gy = silk(coord + vec2(0.0, uStep.y)) - pattern;
  vec3 normal = normalize(vec3(-gx * 26.0, -gy * 26.0, 1.0));
  vec3 toLight = normalize(vec3(uLight.xy, 0.85));
  float relief = 1.0 + (dot(normal, toLight) - toLight.z) * 1.8 * uDepth;
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float gloss = pow(max(dot(normal, halfway), 0.0), 48.0) * smoothstep(0.25, 0.85, n);
  float crest = pow(n, 5.0);
  float shine = (gloss * 0.85 + crest * 0.4) * uSheen * (1.0 + uLight.z * 0.6);

  float bloom = 0.0;
  if (uGlow > 0.0) {
    bloom += textureLod(uBloom, vUv, 1.0).r * 0.35;
    bloom += textureLod(uBloom, vUv, 2.0).r * 0.3;
    bloom += textureLod(uBloom, vUv, 3.0).r * 0.2;
    bloom += textureLod(uBloom, vUv, 4.0).r * 0.15;
  }

  vec3 result;
  if (uLightMode > 0.5) {
    float fold = smoothstep(0.28, 0.9, pattern);
    float specular = smoothstep(0.72, 0.98, pattern);
    vec3 shadowColor = uColor * (0.72 - 0.12 * uDepth);
    vec3 bodyColor = min(uColor * 1.18, vec3(1.0));
    vec3 lightBase = mix(shadowColor, bodyColor, fold) * mix(1.0, relief, 0.6);
    lightBase = mix(lightBase, vec3(1.0), clamp(specular * 0.92 + shine * 0.22 + bloom * uGlow * 0.2, 0.0, 1.0));
    float fineNoise = noise(gl_FragCoord.xy * 0.63 + vec2(17.0, 41.0));
    float grainSignal = (rnd + fineNoise - 1.0);
    float grainStrength = clamp(uNoiseIntensity * 0.038, 0.0, 0.16);
    result = clamp(lightBase + grainSignal * grainStrength, 0.0, 1.0);
  } else {
    float grain = rnd / 15.0 * uNoiseIntensity;
    float floorValue = mix(0.2, 0.03, uDepth);
    float curve = uDepth > 0.0 ? pow(n, 1.0 + 1.4 * uDepth) : n;
    float shade = uDepth > 0.0 ? floorValue + (1.0 - floorValue) * curve : pattern;
    vec3 tone = mix(uColor, pow(uColor, vec3(1.45)), (1.0 - n) * uDepth);
    vec3 lit = tone * shade * relief - vec3(grain);
    vec3 tint = mix(uColor, uSheenColor, 0.8);
    vec3 extra = tint * (shine + bloom * uGlow * 0.55);
    float blend = clamp((uSheen + uGlow) * 4.0, 0.0, 1.0);
    result = mix(clamp(lit, 0.0, 1.0), clamp(softClip(lit + extra), 0.0, 1.0), blend);
  }

  float edge = uFade * 0.5;
  float mask = 1.0;
  if (edge > 0.0) {
    mask = smootherstep01(vUv.x / edge) * smootherstep01((1.0 - vUv.x) / edge);
    mask *= smootherstep01(vUv.y / edge) * smootherstep01((1.0 - vUv.y) / edge);
  }
  float alpha = uPresence * mask;
  outColor = vec4(result * alpha, alpha);
}`]

const area=el('makingCredit'),canvas=el('creditScene'),g=canvas.getContext('2d')
const assetNumbers=[23,13,12]
const demo=document.createElement('canvas'),ink=demo.getContext('2d')
let previous=-1,epoch=0,locale,off=0
let drawShader,shaderError=false,prior=-1,priorStart=0
function buildEffects(){
 const plane=document.createElement('canvas')
 const gl=plane.getContext('webgl2',{antialias:false,depth:false,alpha:false,powerPreference:'low-power'})
 if(!gl)return null
 plane.addEventListener('webglcontextlost',ev=>{ev.preventDefault();shaderError=true})
 plane.addEventListener('webglcontextrestored',()=>{drawShader=undefined;shaderError=false;invalidate()})
 const vs=`#version 300 es
 out vec2 vUv;
 void main(){vUv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(vUv*2.-1.,0.,1.);}`
 // Aurora interpolates in OKLCH. Hue is measured in radians.
 const stops=new Float32Array([.48,.27,4.86,.79,.15,3.68,.62,.25,5.21,.76,.19,5.98,.45,.23,4.82])
 const programs=fragments.map(f=>linkGPU(gl,vs,f))
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
 const clocks=programs.map((p,i)=>{
   gl.useProgram(p)
   const loc=k=>gl.getUniformLocation(p,'u'+k)
   const uniforms=[{Amplitude:1.18,Blend:.32,Height:.63,Scale:1.1,Glow:.46,Brightness:1.55,Reveal:1,Opacity:1},
   {Scale:1.15,Warp:1,Saturation:1.38,Brightness:1.14,Contrast:1.17,Grain:.17,Opacity:1,Rotation:.3,Hue:-.02},
   {Scale:1,Rotation:.08,Wave:1,Ripple:.9,Fold:1.21,Sheen:.77,Depth:.83,Presence:1,NoiseIntensity:.08}][i]
   for(const [k,v]of Object.entries(uniforms))gl.uniform1f(loc(k),v)
   if(i===0){
     gl.uniform3fv(loc('Stops[0]'),stops);gl.uniform1i(loc('StopCount'),5);gl.uniform1i(loc('Layers'),3)
   }else if(i===1){
     gl.uniform1i(loc('Detail'),8);gl.uniform3f(loc('Color'),.94,.95,1.03)
   }else{
     gl.uniform3f(loc('Color'),.39,.23,.93);gl.uniform3f(loc('SheenColor'),1,.69,.99)
     gl.uniform3f(loc('Light'),-.55,.7,.38);gl.uniform2f(loc('Step'),.0018,.0032)
     gl.uniform4f(loc('Pointer'),.5,.5,0,.12)
   }
   return {time:loc('Time'),size:loc(i===2?'View':'Resolution')}
 })
 return (i,time,width)=>{
   if(plane.width!==width){plane.width=width;plane.height=Math.round(width*9/16);gl.viewport(0,0,width,plane.height)}
   gl.useProgram(programs[i])
   gl.uniform1f(clocks[i].time,(time+3)*[2.2,1.05,.77][i])
   gl.uniform2f(clocks[i].size,width,plane.height)
   gl.drawArrays(gl.TRIANGLES,0,3)
   return plane
 }
}
const art=new Image()
art.src='media/credit-lavender.jpg'
art.onload=invalidate
const player=el('sourceMovie'),clip=el('sourceClip')
let began=false,blocked=false,ended=false,pausedAtHide=false,requestNo=0
// The public movie is a muted derivative. Keep it out of the critical path.
clip.muted=clip.defaultMuted=clip.playsInline=true
clip.src='media/slide-credit.mp4'
clip.addEventListener('loadeddata',invalidate)
clip.addEventListener('ended',()=>{ended=true})
function playClip(){
 if(began||ended||blocked||document.hidden)return
 began=true
 const request=++requestNo
 clip.play().catch(()=>{if(request===requestNo){began=false;blocked=true}})
}
function stopClip(){
 requestNo++
 clip.pause()
 if(clip.readyState&&clip.currentTime)clip.currentTime=0
 began=ended=blocked=pausedAtHide=false
}
function playhead(age){
 if(reduce&&!began&&!ended&&!blocked&&clip.readyState>=2){clip.currentTime=3.28;ended=true}
 if(age>=.55&&!reduce)playClip()
 if(blocked&&!ended&&clip.readyState>=2){
   const target=Math.min(3.31,Math.max(0,age-.55))
   if(!clip.seeking&&Math.abs(target-clip.currentTime)>.035)clip.currentTime=target
 }
 return clip.readyState>=2?clip.currentTime:-1
}
player.onclick=()=>{stopClip();playClip();invalidate()}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
    pausedAtHide=began&&!ended
    if(pausedAtHide){requestNo++;clip.pause();began=false}
 }else if(pausedAtHide&&!player.hidden)playClip()
})

function movieTitle(){
 locale=english
 player.setAttribute('aria-label',english?'Replay slide credits for the background, font and photograph':'重播背景、字体与摄影作品的素材署名')
}
function setClip(age,small,alpha){
 const pos=playhead(age)
 if(pos<0||alpha<.002){player.hidden=true;return}
 player.hidden=false
 const zoom=reduce?1:ramp(pos,.08,1.36)
 const W=mix(795,small?816:714,zoom)
 const H=mix(795*1350/2520,small?693:484,zoom)
 const visible=mix(1350,small?643:654,zoom)
 const k=H/visible
 const x=mix(1260,1440,zoom),y=mix(675,885,zoom)
 player.style.opacity=alpha
 player.style.width=(W/960*100)+'%'
 player.style.height=(H/504*100)+'%'
 player.style.borderRadius=Math.min(21,area.clientWidth*.03)+'px'
 clip.style.width=(2520*k/W*100)+'%'
 clip.style.height=(1350*k/H*100)+'%'
 clip.style.transform='translate3d('+((W/2/k-x)/2520*100)+'%,'+((H/2/k-y)/1350*100)+'%,0)'
}

function frame(i,time,amount){
 if(amount<=0)return
 ink.save();ink.globalAlpha=amount
 const W=demo.width,H=demo.height
 if(drawShader&&!shaderError){
   ink.drawImage(drawShader(i,time,W),0,0,W,H)
 }else if(imageReady(poster)){
   const k=assetNumbers[i],w=poster.naturalWidth/5,h=poster.naturalHeight/5
   ink.drawImage(poster,k%5*w,Math.floor(k/5)*h,w,h,0,0,W,H)
 }else{
   const mat=ink.createLinearGradient(0,0,W,H);mat.addColorStop(0,'#1d0d52');mat.addColorStop(.4,'#b287fa');mat.addColorStop(1,'#361679')
   ink.fillStyle=mat;ink.fillRect(0,0,W,H)
 }
 ink.restore()
}
function tile(x,y,w,angle=0,opacity=1,caption=''){
 if(opacity<.001||w<1)return
 g.save();g.globalAlpha*=opacity;g.translate(x,y);g.rotate(angle)
 const h=w*9/16,r=w*.051
 g.shadowColor='#1a052590';g.shadowBlur=canvas.width*w/960*.09;g.shadowOffsetY=canvas.width*w/960*.041
 rectPaint(g,-w/2,-h/2,w,h,r,'#180f2b')
 g.shadowBlur=g.shadowOffsetY=0
 g.clip()
 g.drawImage(demo,-w/2,-h/2,w,h)
 if(caption){
   const d=g.createLinearGradient(0,0,0,h*.5)
   d.addColorStop(0,'#11042500');d.addColorStop(1,'#0c0011cf')
   g.fillStyle=d;g.fillRect(-w/2,0,w,h*.5)
   label(g,caption,-w*.454,h*.363,w*.046,580)
   label(g,'React Bits',w*.454,h*.363,w*.036,500,'#ffffffd9','right')
 }
 rectPaint(g,-w/2,-h/2,w,h,r,null,'#ffffff95',Math.max(2,w*.006))
 g.restore()
}
function beam(a,b,strength,age,tone){
 if(strength<=0)return
 const x1=a[0],x2=b[0],y1=a[1],y2=b[1],mx=(x1+x2)*.5
 g.save();g.globalAlpha*=strength
 g.beginPath();g.moveTo(x1,y1);g.bezierCurveTo(mx,y1,mx,y2,x2,y2)
 g.lineWidth=4;g.strokeStyle='#70209179';g.stroke()
 g.lineWidth=2.5;g.strokeStyle=tone;g.stroke()
 for(let j=0;j<3;j++){
   const t=(age*.57+j/3)%1,s=1-t
   const x=x1*s**3+3*mx*s*t+x2*t**3,y=mix(y1,y2,curve(t))
   circlePaint(g,x,y,11,'#faabff39');circlePaint(g,x,y,4,'#fff8ff')
 }
 g.restore()
}
function printWork(x,y,width,tilt=0){
 const height=width*538/816
 g.save();g.translate(x,y);g.rotate(tilt)
 g.shadowColor='#390e3985';g.shadowBlur=canvas.width*.035;g.shadowOffsetY=canvas.width*.014
 rectPaint(g,-width/2,-height/2,width,height,width*.057,'#22101f')
 g.shadowBlur=g.shadowOffsetY=0;g.clip()
 if(art.complete&&art.naturalWidth)g.drawImage(art,-width/2,-height/2,width,height)
 rectPaint(g,-width/2,-height/2,width,height,width*.057,null,'#fff7eeac',Math.max(2,width*.006))
 g.restore()
}
function recipient(x,y,r,arrival,age){
 if(arrival<=0)return
 g.save()
 g.translate(x,y);g.scale(arrival,arrival);g.globalAlpha*=arrival
 const pulse=(age*.39)%1
 const glass=g.createLinearGradient(-r,-r,r,r)
 glass.addColorStop(0,'#fff9f4ca');glass.addColorStop(.23,'#fbc7f07a');glass.addColorStop(.57,'#71365d83');glass.addColorStop(1,'#230e3760')
 g.shadowColor='#57165899';g.shadowBlur=r*.75
 circlePaint(g,0,0,r,glass);g.lineWidth=1.9;g.strokeStyle='#fff0ffdd';g.stroke()
 g.shadowBlur=0
 circlePaint(g,0,-r*.23,r*.249,'#fffffff5')
 g.beginPath();g.ellipse(0,r*.47,r*.46,r*.36,0,Math.PI,Math.PI*2)
 g.quadraticCurveTo(0,r*.62,-r*.46,r*.47);g.fillStyle='white';g.fill()
 g.globalAlpha*=.73*(1-pulse)
 g.beginPath();g.arc(0,0,r*(1.03+.55*pulse),0,Math.PI*2);g.lineWidth=1.55;g.strokeStyle='white';g.stroke()
 g.restore()
}
function share(age,time,small){
 const open=ramp(age,.16,1.23),width=mix(small?568:512,small?383:365,open)
 const cx=480,cy=249+(reduce?0:Math.sin(age*1.3)*4)
 const members=[]
 for(const dir of [-1,1]){
  const lag=dir<0?0:.175
  const first=ramp(age,.18+lag,1.04+lag)
  const centre=[cx+dir*280*first,cy+(reduce?0:dir*9*Math.sin(time*.83))]
  beam([cx,cy],centre,first,age+lag,'#fff5e6')
  for(const side of [-1,1]){
    const delay=lag+(side>0?.35:0),p=ramp(age,.63+delay,1.65+delay)
    const end=[mix(centre[0],cx+dir*400,p),mix(centre[1],cy+side*131+(reduce?0:6*Math.sin(time+side+dir)),p)]
    beam(centre,end,p,age+1-delay,'#fff6ff')
    members.push([...end,side===dir?38:33,p,age+1-delay])
  }
  members.push([...centre,50,first,age+lag])
 }
 for(const args of members)recipient(...args)
 printWork(cx,cy,width)
}

const sparks=(()=>{
 let seed=6513
 const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const points=[]
 for(let i=0;i<2680;i++){
   const x=rnd()*2-1,y=rnd()*2-1
   const mark=(Math.abs(Math.abs(x)-.82+.96*Math.abs(y))<.105&&Math.abs(y)<.48)||Math.abs(x+y*.33)<.096&&Math.abs(y)<.66
   points.push([x,y,mark,rnd(),rnd(),rnd()])
 }
 return points
})()
function bind(time,age){
 const parent=g.globalAlpha,enter=ramp(age,.05,1.1)
 const x=mix(480,695,enter),size=mix(innerWidth/innerHeight<.8?383:365,426,enter)
 g.save();g.globalAlpha*=enter
 const hubX=175,hubY=247
 const cloud=g.createRadialGradient(hubX,hubY,28,hubX,hubY,180)
 cloud.addColorStop(0,'#3e095aca');cloud.addColorStop(.52,'#5311778e');cloud.addColorStop(1,'#70065800')
 g.fillStyle=cloud;g.fillRect(0,54,360,380)
 for(let j=-1;j<=1;j++){
   const active=ramp(age,.44+(j+1)*.46,1.5+(j+1)*.46)
   beam([212,247+j*22],[x-120,247+j*68],active*.72,time+j*.19+1,'#f6cbff')
 }
 const cluster=ramp(age,0,1.28)
 for(const [u,v,mark,h,k,q]of sparks){
   const fog=1-cluster
   const dx=hubX+u*118+(q-.5)*228*fog+Math.cos(time*1.34+h*12)*(mark?1:8)
   const dy=hubY+v*118+(k-.5)*230*fog+Math.sin(time*1.83+h*8)*(mark?1:7)
   if(!mark&&h<.57)continue
   g.globalAlpha=parent*enter*(mark?.72+.28*Math.sin(time*1.4+h*7):.21+.19*Math.sin(time*1.3+h*11))
   circlePaint(g,dx,dy,mark?1.36+q*1.72:.5+q*1.05,v<-.24?'#eccdff':v>.12?'#ff91e1':h<.5?'#ffd9fb':'#d8a0ff')
 }
 g.globalAlpha=parent*enter
 g.shadowColor='#4e0a68';g.shadowBlur=13
 label(g,'Slide Studio SDK',175,388,30,620,'#fff','center')
 g.restore()
 printWork(x,247,size)
 const types=english?['Author','Source','License']:['署名','来源','许可']
 for(let i=0;i<3;i++){
  const k=ramp(age,1.08+.5*i,1.97+.5*i)
  if(!k)continue
  const px=mix(350,x,k),py=247+(i-1)*67
  g.save();g.translate(px,py);g.globalAlpha*=k
  rectPaint(g,-104,-27,208,54,27,'#221036b5','#ffffff52',1.4)
  g.beginPath();g.moveTo(-76,0);g.lineTo(-69,7);g.lineTo(-56,-8);g.lineWidth=3.5;g.strokeStyle='#ffcbf5';g.stroke()
  label(g,types[i],15,0,27,575,'#fff','center')
  g.restore()
 }
}

function activeTrack(idx){return idx===0||idx===1?0:idx===2?1:idx===3?2:idx===4||idx===5?3:-1}
function hide(){
 area.hidden=true;player.hidden=true;stopClip();previous=prior=-1;off=0
}
window.drawOriginStory=(now,idx)=>{
 const track=activeTrack(idx)
 if(track<0){
   if(previous<0)return
   if(!off)off=now
   const a=1-ramp(now-off,0,360)
   area.style.opacity=a
   if(a===0||reduce)hide()
   return
 }
 if(english!==locale)movieTitle()
 if(previous!==track||off){
   prior=off||previous===3?-1:previous;priorStart=epoch
   previous=track;off=0;epoch=now;stopClip()
 }
 if(area.hidden)area.hidden=false
 const width=area.clientWidth
 const d=typeof movieClock==='function'?devicePixelRatio:Math.min(2.25,devicePixelRatio,Math.sqrt(1350000/(width*width*.525)))
 const renderWidth=Math.max(16,Math.round(width*d))
 if(canvas.width!==renderWidth){
    canvas.width=renderWidth;canvas.height=Math.round(renderWidth*.525)
    demo.width=Math.ceil(renderWidth*.86/16)*16;demo.height=demo.width*9/16
 }
 const small=innerWidth/innerHeight<.8
 const time=reduce?4:now*.001,age=reduce?4:Math.max(0,(now-epoch)*.001)
 if((track===0||prior===0)&&drawShader===undefined&&!shaderError){
  try{drawShader=buildEffects()}catch(error){shaderError=true;console.warn(error.message)}
 }
 g.setTransform(canvas.width/960,0,0,canvas.height/504,0,0)
 g.clearRect(0,0,960,504)
 const step=reduce?1:ramp(age,0,.48)
 const present=(id,local,alpha)=>{
   if(id<0||alpha<.001)return
   const duration=typeof movieClock==='function'?2.08:2.95
   const cycle=local/duration
   const index=id===0?Math.floor(cycle)%3:2
   const blend=id===0&&!reduce?ramp(cycle%1,.717,1):0
   if(id===0)frame(index,time,1)
   if(blend)frame((index+1)%3,time,blend)
   g.save();g.globalAlpha=alpha
   if(id===0){
     const tag=works[assetNumbers[blend<.5?index:(index+1)%3]][0]
     tile(480,248+(reduce?0:Math.sin(local*1.5)*6),small?752:592,0,1,tag)
   }else if(id===1)share(local,time,small)
   else if(id===2)bind(time,local)
   else setClip(local,small,alpha)
   g.restore()
 }
 player.hidden=track!==3||step<.001
 area.style.opacity='1'
 if(step<1)present(prior,Math.max(0,(now-priorStart)*.001),1-step)
 present(track,age,step)
}
})()
