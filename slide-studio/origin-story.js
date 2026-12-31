;(()=>{
'use strict'
// React Bits · Drift Wall · David Haz. The app's installed registry version
// f6ca0448, adapted to the story clock. MIT + Commons Clause, see react-bits.txt.
const area=el('makingCredit'),canvas=el('creditScene'),g=canvas.getContext('2d')
let previous=-1,epoch=0,locale,off=0,prior=-1,priorStart=0
const skyWall=document.createElement('div'),plane=document.createElement('div')
skyWall.id='driftWall';plane.id='driftPlane';skyWall.hidden=true
skyWall.setAttribute('aria-hidden','true')
skyWall.append(plane);area.prepend(skyWall)
const ids=[1015,1025,1039,1043,1044,1050,1062,1069,1074,1080,1084,106,110,133,164]
const columns=[]
skyWall.inert=true
function mountDrift(){
 if(columns.length)return
 for(let c=0;c<5;c++){
   const node=document.createElement('div')
   node.style.left=(c*218+9)+'px'
   const tiles=[]
   for(let j=-4;j<5;j++){
     const photo=new Image()
     const src='media/drift/'+ids[c+5*((j%3+3)%3)]+'.jpg'
     photo.style.top=(j*150-66)+'px'
     photo.alt='';photo.draggable=false;photo.decoding='async'
     photo.style.visibility='hidden'
     photo.onload=()=>{photo.style.visibility='';if(reduce)invalidate()}
     photo.onerror=()=>{photo.onerror=null;photo.src=src+'?retry=1'}
     photo.src=src
     tiles.push(photo);node.append(photo)
   }
   const factor=1+.45*(((c*.6180339887+.35)%1)*2-1)
   columns.push({node,tiles,speed:42*factor*(c%2?-1:1),offset:450*((c*.37)%1)})
   plane.append(node)
 }
}
// Fetch while the preceding story title is on screen. No animation runs while hidden.
mountDrift()

function drift(age,opacity){
 mountDrift()
 skyWall.hidden=false
 skyWall.style.opacity=opacity

 const w=area.clientWidth
 const scale=w/1090*(innerWidth/innerHeight<.8?1.32:1.12)
 const beat=age/2.04
 const active=[2,1,3,2,0,4][Math.floor(beat)%6]
 const highlight=reduce?0:Math.pow(Math.sin(Math.PI*(beat%1)),2)
 plane.style.transform='translate(-50%,-50%) scale('+scale+') rotateX(16deg) rotateY(-14deg) translateZ(-120px)'
 for(let c=0;c<5;c++){
   const col=columns[c]
   const moving=reduce?0:age
   const travel=moving-.28*(1-Math.exp(-moving/.28))
   const offset=((col.offset+col.speed*travel+225)%450+450)%450-225
   col.node.style.transform='translate3d(0,'+(-offset)+'px,0)'
   for(let i=0;i<col.tiles.length;i++){
     const tile=col.tiles[i]
     const y=(i-4)*150-offset
     const rise=c===active?highlight*Math.exp(-.00012*y*y):0
     const alpha=.84+.16*rise
     tile.style.opacity=alpha
     tile.style.transform='translateZ('+(64*rise)+'px)'
   }
 }
}

// One continuous transform for the entire live five-column wall. The pose
// is a center, width and opacity in the 960x504 scene, all in the same space.
const stamps=document.createElement('canvas'),tagInk=stamps.getContext('2d')
stamps.id='storyStamps';stamps.setAttribute('aria-hidden','true');area.append(stamps)
let wallPose=null,wallFrom=null,wallEpoch=0
function beginWall(track,prior,stamp){
 if(prior<0||!wallPose){
   wallEpoch=stamp
   wallPose=track===0?[480,252,960,0]:track===1?[480,252,960,0]:track===2?[480,249,443,0]:[455,258,258,0]
 }
 wallFrom=wallPose.slice()
}
function moveWall(track,age,now,small,ratio){
 const target=[[480,252,960,1],[480,249,small?453:432,1],[695,247,479,1],[455,258,258,0]][track]
 const d=track===3?.6:track===0?.9:1.03
 const t=reduce?1:clamp(age/d),q=t*t*t*(10+t*(6*t-15))
 wallPose=target.map((n,j)=>mix(wallFrom[j],n,j===3&&track===3?ramp(t,.56,1):q))
 const [x,y,size,alpha]=wallPose
 if(alpha<=.001){skyWall.hidden=true;return}
 const time=reduce?0:Math.max(0,(now-wallEpoch)/1000)
 drift(time,alpha)
 skyWall.style.transform='translate3d('+(x-480)*ratio+'px,'+(y-252)*ratio+'px,0) scale('+(size/960)+')'
}

const player=el('sourceMovie'),clip=el('sourceClip')
let began=false,blocked=false,ended=false,pausedAtHide=false,requestNo=0
// The public movie is a muted derivative. Keep it out of the critical path.
clip.muted=clip.defaultMuted=clip.playsInline=true
function cueMovie(){
 if(!clip.getAttribute('src'))clip.src='media/slide-credit.mp4'
}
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
 studioEffects.credit(pos)
 if(pos<0||alpha<.002){player.hidden=true;return}
 player.hidden=false
 const zoom=reduce?1:ramp(pos,.08,1.36)
 const W=mix(903,small?903:816,zoom)
 const H=mix(903*1350/2520,small?753:536,zoom)
 const visible=mix(1350,small?699:728,zoom)
 const k=H/visible
 const x=mix(1260,1440,zoom),y=mix(675,885,zoom)
 player.style.opacity=alpha
 player.style.width=(W/960*100)+'%'
 player.style.height=(H/504*100)+'%'

 clip.style.width=(2520*k/W*100)+'%'
 clip.style.height=(1350*k/H*100)+'%'
 clip.style.transform='translate3d('+((W/2/k-x)/2520*100)+'%,'+((H/2/k-y)/1350*100)+'%,0)'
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
 const x=wallPose[0]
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
 drawBindings(tagInk,x,age,parent)
}
function drawBindings(g,x,age,parent){
 const types=english?['Author','Source','License']:['署名','来源','许可']
 for(let i=0;i<3;i++){
  const k=ramp(age,1.08+.5*i,1.97+.5*i)
  if(!k)continue
  const px=mix(350,x,k),py=247+(i-1)*67
  g.save();g.translate(px,py);g.globalAlpha*=k*parent
  rectPaint(g,-104,-27,208,54,27,'#221036b5','#ffffff52',1.4)
  g.beginPath();g.moveTo(-76,0);g.lineTo(-69,7);g.lineTo(-56,-8);g.lineWidth=3.5;g.strokeStyle='#ffcbf5';g.stroke()
  label(g,types[i],15,0,27,575,'#fff','center')
  g.restore()
 }
}

function activeTrack(idx){return idx===0||idx===1?0:idx===2?1:idx===3?2:idx===4||idx===5?3:-1}
function hide(){
 area.hidden=true;player.hidden=true;stopClip();wallPose=null;previous=prior=-1;off=0
}
window.drawOriginStory=(now,idx)=>{
 const track=activeTrack(idx)
 if(track>=1)cueMovie()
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

   previous=track;off=0;epoch=now;beginWall(track,prior,epoch);stopClip()
 }
 if(area.hidden)area.hidden=false
 const width=area.clientWidth
 const d=typeof movieClock==='function'?devicePixelRatio:Math.min(2.25,devicePixelRatio,Math.sqrt(1350000/(width*width*.525)))
 const renderWidth=Math.max(16,Math.round(width*d))
 if(canvas.width!==renderWidth){
    canvas.width=renderWidth;canvas.height=Math.round(renderWidth*.525)

 }
 const small=innerWidth/innerHeight<.8
 const time=reduce?4:now*.001,age=reduce?4:Math.max(0,(now-epoch)*.001)
 moveWall(track,age,now,small,width/960)
 stamps.hidden=track!==2&&(prior!==2||age>=.48)
 if(!stamps.hidden){
   if(stamps.width!==canvas.width){stamps.width=canvas.width;stamps.height=canvas.height}
   tagInk.setTransform(stamps.width/960,0,0,stamps.height/504,0,0)
   tagInk.clearRect(0,0,960,504)
 }
 g.setTransform(canvas.width/960,0,0,canvas.height/504,0,0)
 g.clearRect(0,0,960,504)
 const step=reduce?1:ramp(age,0,.48)
 const present=(id,local,alpha)=>{
   if(id<0||alpha<.001)return
   if(id===0)return
   g.save();g.globalAlpha=alpha
   if(id===1)share(local,time,small)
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
