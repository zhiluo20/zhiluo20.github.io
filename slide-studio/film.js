'use strict'
history.scrollRestoration='manual'
const $=s=>document.querySelector(s), el=s=>document.getElementById(s)
const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t
const curve=v=>v*v*(3-2*v), ramp=(v,a,b)=>curve(clamp((v-a)/(b-a)))
function frames(t,keys){
 let a=keys[0]
 for(const b of keys.slice(1)){
  if(t<=b[0])return a.slice(1).map((n,i)=>mix(n,b[i+1],ramp(t,a[0],b[0])))
  a=b
 }
 return a.slice(1)
}
function show(obj,f){
 const value=String(clamp(f))
 if(obj.style.opacity!==value)obj.style.opacity=value
 if(obj.tagName==='SECTION'||obj.id==='intro'||obj.id==='ambient'){
  if((value==='0')!==obj.hasAttribute('data-sleep'))obj.toggleAttribute('data-sleep',value==='0')
 }
 if(obj.tagName==='SECTION'){
  const events=f>.7?'auto':'none'
  if(obj.style.pointerEvents!==events)obj.style.pointerEvents=events
  if(obj.inert!==(f<.7))obj.inert=f<.7
 }
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const intro=el('intro'),win=el('window'),bg=el('sunset'),glow=bg.getContext('2d',{alpha:false}),sky=new Image()
sky.src='media/afterglow.webp'
const chapters=[[0,'开场'],[2,'余晖'],[19,'AI 生成示例'],[37.47,'交互图表'],[53.76,'创意中心'],[70.28,'素材来源'],[80.28,'作者与许可'],[91.3,'SDK'],[102.6,'MCP'],[114.6,'下载'],[122.95,'创作故事'],[134.55,'项目与合作']]
const bookmarks=[0,3.9,23.25,41.5,57.87,75.75,85.86,93.78,108.45,118,125.15,138.8]
let demoStop=Infinity
const end=138.8,play=el('play'),home=el('home')
const headerActions=[home,el('get')]
const heroExit=1.07,editorReady=2.4
let t=0,goal=0,auto=false,previous=performance.now(),started=previous,first=true,lastChapter=-1,active,wasPlaying=false,seekTime=0
// The marquee loops in real time. Mapping its hold separately keeps the
// full tour running, without making manual scrolling cover that duration.
const chartIn=40.31,chartOut=49.75,span=2.81
const saved=chartOut-chartIn-span
const positionOf=at=>at<=chartIn?at:at>=chartOut?at-saved:chartIn+span*(at-chartIn)/(chartOut-chartIn)
const timeOf=pos=>pos<=chartIn?pos:pos>=chartIn+span?pos+saved:chartIn+(pos-chartIn)*(chartOut-chartIn)/span
const baseFraction=at=>positionOf(at)/positionOf(end)
const baseFromScroll=f=>{const value=timeOf(f*positionOf(end));return value}
let reading=null
function fraction(at){
 if(!reading)return baseFraction(at)
 const {prelude,top,bottom,last,ih}=reading
 if(at<=end-19.15)return baseFraction(at)/baseFraction(end-19.15)*prelude/last
 if(at<end-13.65)return (prelude+ih*(at-end+19.15)/5.5)/last
 if(at<end-7.15)return (top+(bottom-top)*(at-end+13.65)/6.5)/last
 return (bottom+ih*clamp((at-end+7.15)/7.15))/last
}
function fromScroll(f){
 if(!reading)return baseFromScroll(f)
 const {prelude,top,bottom,last,ih}=reading
 const y=f*last
 if(y<=prelude)return baseFromScroll(y/prelude*baseFraction(end-19.15))
 if(y<top)return end-19.15+5.5*(y-prelude)/ih
 if(y<bottom)return end-13.65+6.5*(y-top)/(bottom-top)
 return end-7.15+7.15*(y-bottom)/ih
}

const duration=()=>document.documentElement.scrollHeight-innerHeight
let heightOnScroll=innerHeight
function retainFrame(){
 sizeStory()
 heightOnScroll=innerHeight
 const progress=auto?t:goal
 scrollTo(0,duration()*fraction(progress))
 invalidate()
}
function jump(n){
 auto=false
 editPoint=null;demoStop=Infinity
 goal=t=n;scrollTo(0,fraction(n)*duration())
 if(n===0){started=performance.now();first=true}
 else first=false
 invalidate();if(!document.hidden)render(performance.now())
}
const works=[["Lightfall", "David Haz", "https://reactbits.dev/backgrounds/lightfall"], ["Depth Carousel", "David Haz", "https://reactbits.dev/components/depth-carousel"], ["Dark Veil", "David Haz", "https://reactbits.dev/backgrounds/dark-veil"], ["Grid Motion", "David Haz", "https://reactbits.dev/backgrounds/grid-motion"], ["Strands", "David Haz", "https://reactbits.dev/animations/strands"], ["Gradient Blinds", "David Haz", "https://reactbits.dev/backgrounds/gradient-blinds"], ["Dome Gallery", "David Haz", "https://reactbits.dev/components/dome-gallery"], ["Floating Lines", "David Haz", "https://reactbits.dev/backgrounds/floating-lines"], ["Circular Gallery", "David Haz", "https://reactbits.dev/components/circular-gallery"], ["Light Tunnel", "David Haz", "https://reactbits.dev/backgrounds/light-tunnel"], ["Infinite Menu", "David Haz", "https://reactbits.dev/components/infinite-menu"], ["Hyperspeed", "David Haz", "https://reactbits.dev/backgrounds/hyperspeed"], ["Silk", "David Haz", "https://reactbits.dev/backgrounds/silk"], ["Iridescence", "David Haz", "https://reactbits.dev/backgrounds/iridescence"], ["Card Swap", "David Haz", "https://reactbits.dev/components/card-swap"], ["Liquid Ether", "David Haz", "https://reactbits.dev/backgrounds/liquid-ether"], ["Accordion Gallery", "David Haz", "https://reactbits.dev/components/accordion-gallery"], ["Orb", "David Haz", "https://reactbits.dev/backgrounds/orb"], ["Bounce Cards", "David Haz", "https://reactbits.dev/components/bounce-cards"], ["Ghost Fibers", "David Haz", "https://reactbits.dev/backgrounds/ghost-fibers"], ["Masonry", "David Haz", "https://reactbits.dev/components/masonry"], ["Color Bends", "David Haz", "https://reactbits.dev/backgrounds/color-bends"], ["Flex Carousel", "David Haz", "https://reactbits.dev/components/flex-carousel"], ["Aurora", "David Haz", "https://reactbits.dev/backgrounds/aurora"], ["Stack", "David Haz", "https://reactbits.dev/components/stack"]]
let picked=12, weave, lastSection="", lastAtlas=-1, lastLayout='', weaveFailed=false
const poster=new Image()
poster.src='media/wall.jpg'
const grid=el('tiles'),feature=el('feature'),detail=el('detailArt')
const cards=works.map(([title,creator,url],index)=>{
 const b=document.createElement('button'),photo=document.createElement('canvas'),desc=document.createElement('span')
 photo.width=512;photo.height=288;photo.ariaHidden='true'
 b.setAttribute('aria-label',title+' · '+creator+' · 查看来源')
 desc.textContent=title
 b.append(photo,desc);grid.appendChild(b)
 b.addEventListener('click',()=>{pick(index);jump(index===12?83.36:85.9)})
 let context
 return {b,photo,paint:false,get ctx(){return context??=photo.getContext('2d',{alpha:false})}}
})
function pick(i){
 picked=i
 const [name,author,url]=works[i]
 el('artTitle').textContent=name
 el('artAuthor').textContent=author
 el('source').href=url
 el('source').setAttribute('aria-label','在 React Bits 查看 '+name+' 的原作')
 lastAtlas=-1
}
function toWall(){
 pick(12)
 jump(68.28)
}
el('explore').onclick=()=>{stop();goal=68.28;scrollTo({top:fraction(goal)*duration(),behavior:reduce?'instant':'smooth'})}
el('allArt').onclick=toWall
const origins=el('origins'),groups=Array.from(origins.querySelectorAll('.sourceGroup'))
const motionFrames=Array.from(el('motionStack').children).map(canvas=>canvas.getContext('2d',{alpha:false}))
const photoStack=Array.from(el('photoStack').children)
const photoInfo=[{"src": "media/album-0.jpg", "author": "Zoshua Colah", "url": "https://unsplash.com/photos/skyscrapers-and-buildings-make-up-a-city-skyline-Zr1iXHWenfg", "license": "https://unsplash.com/license", "alt": "纽约的城市天际线"}, {"src": "media/album-1.jpg", "author": "Dmitrii Maksimiuk", "url": "https://unsplash.com/photos/ancient-petras-treasury-building-carved-into-red-sandstone-cliffs-6yFP4mTiRNg", "license": "https://unsplash.com/license", "alt": "佩特拉的砂岩立面"}, {"src": "media/album-2.jpg", "author": "Anthony DELANOIX", "url": "https://unsplash.com/photos/flatiron-building-new-york-EnaKGQNeC5w", "license": "https://unsplash.com/license", "alt": "纽约熨斗大厦"}]
const stackOrder=[6,8,16]
let photoIndex=0,motionIndex=0,prevSection=''
function positionStack(items,index){
 items.forEach((item,i)=>{
  const place=(items.length+i-index)%items.length
  item.dataset.place=place
  item.setAttribute('aria-hidden',String(place!==0))
 })
}
function choosePhoto(i){
 photoIndex=i%photoInfo.length
 const photo=photoInfo[photoIndex]
 positionStack(photoStack,photoIndex)
 el('photoLink').href=photo.url
 el('photoLink').querySelector('b').textContent=photo.author
 el('photoStack').setAttribute('aria-label',photo.alt+'，翻看下一张照片')
}
function chooseMotion(i){
 motionIndex=i%stackOrder.length
 const [name,author,url]=works[stackOrder[motionIndex]]
 positionStack(Array.from(el('motionStack').children),motionIndex)
 el('motionLink').href=url
 el('motionLink').setAttribute('aria-label',author+' · '+name+' 原作')
 el('motionStack').setAttribute('aria-label',name+'，切换相册动效')
}
el('photoStack').onclick=el('cyclePhoto').onclick=()=>{stop();choosePhoto(photoIndex+1)}
el('motionStack').onclick=el('cycleMotion').onclick=()=>{stop();chooseMotion(motionIndex+1)}
el('dayNight').addEventListener('change',()=>{stop();origins.classList.toggle('night',el('dayNight').checked)})
el('seeCreator').onclick=()=>{pick(12);jump(86)}
chooseMotion(0);choosePhoto(0)
for(const group of groups){
 const box=group.querySelector('.floatBox')
 group.addEventListener('pointermove',event=>{
  if(reduce || event.pointerType==='touch')return
  const r=group.getBoundingClientRect()
  box.style.transform='rotateY('+((event.clientX-r.x)/r.width-.5)*21+'deg) rotateX('+(.5-(event.clientY-r.y)/r.height)*14+'deg)'
 })
 group.addEventListener('pointerleave',()=>{box.style.transform=''})
}
function showOrigins(alpha){
 show(origins,alpha)
 if(!alpha||reduce)return
 const at=t.toFixed(3)
 if(at===prevSection)return
 prevSection=at
 const lift=ramp(t,70,72.4),leave=ramp(t,79.3,81.8)
 const title=origins.querySelector('h2')
 title.style.transform='translateY('+((1-lift)*26-leave*28)+'px)'
 groups.forEach((group,i)=>{
  const up=ramp(t,69.9+i*.32,72.8+i*.32)
  const d=1-up
  group.style.opacity=up
  group.style.transform='translate3d('+((i-1)*d*9)+'vw,'+(d*(12+5*i)-leave*(7+4*i))+'vh,0) rotate('+(i-1)*d*9+'deg)'
 })
}

// The scroll position is the initial keyframe track. A hand adjustment adds
// one keyframe at the current position so scrolling can resume without a snap.
const warmth=el('warmth'), colorReadout=el('colorReadout'), woven=el('sdk')
const downloadWeave=woven.querySelector('.sample')
downloadWeave.addEventListener('click',stop)
const coldAt=93.95, warmAt=100.15
let editPoint=null, draggingColor=false, previousWarmth=-1
function updateColor(value){
 const n=Math.max(0,Math.min(100,Math.round(value)))
 if(n===previousWarmth && Number(warmth.value)===n)return
 previousWarmth=n
 warmth.value=String(n)
 colorReadout.textContent=n+'%'
 warmth.setAttribute('aria-valuetext','光色冷暖 '+n+'%')
 woven.style.setProperty('--tone',n/100)
 downloadWeave.href=n===57?'media/LuminousWeave.sldasset':'media/tones/'+n+'.sldasset'
 downloadWeave.download='流光织幕 · 冷暖 '+n+'.sldasset'
 downloadWeave.title='下载当前光色 · '+n+'%'
}
function editColor(){
 stop()
 editPoint={at:t,value:Number(warmth.value)}
 updateColor(editPoint.value)
 invalidate()
}
warmth.addEventListener('pointerdown',()=>{
 stop()
 draggingColor=true
 goal=t
 scrollTo(0,fraction(t)*duration())
})
for(const event of ['pointerup','pointercancel','blur'])warmth.addEventListener(event,()=>{draggingColor=false})
warmth.addEventListener('lostpointercapture',()=>{draggingColor=false})
warmth.addEventListener('input',editColor)
el('resetColor').onclick=()=>{
 warmth.value=String(Math.round(weaveAsset.settings.warmth*100))
 editColor()
}
function colorAt(at){
 if(draggingColor)return
 if(!editPoint){updateColor(100*ramp(at,coldAt,warmAt));return}
 const {at:p,value}=editPoint
 if(Math.abs(at-p)<.01){updateColor(value);return}
 const left=Math.min(coldAt,p-.95),right=Math.max(warmAt,p+.95)
 if(at<=left||at>=right)editPoint=null
 updateColor(at<p?value*ramp(at,left,p):mix(value,100,ramp(at,p,right)))
}

// The 3×3, 4×4 and 5×5 gallery and the chart rails share one set of bounds.
// Each cell is identified by its index in the existing 5×5 artwork atlas.
const dockStart=31.75,dockEnd=35.12,meltStart=35.45,meltEnd=38.27
function wallGeometry(iw,ih,step4=0,step5=0){
 const isSmall=iw/ih<.89,count=3+step4+step5
 const scale=reduce?1:1+.135*(1-step4)
 const gutter=iw<781?Math.min(ih*.18,86):Math.min(ih*.14,Math.max(64,ih*.09))
 const area=Math.max(ih*.58,ih-2*gutter)
 const totalW=iw*scale,totalH=Math.min(area,Math.max(iw*.56,ih*(isSmall?.60:.78)))*scale
 const cw=totalW/count,ch=totalH/count,gap=Math.max(4,Math.min(14,iw*.0065))
 const left=(iw-totalW)*.5,top=(ih-totalH)*.5,off=1-step5
 const space=isSmall?0:Math.min(22,ih*.026)*(1-step4)
 function rect(x,y){
  const width=cw-gap,height=ch-gap+(y===2?2*space:-space)
  const cx=left+(x-off+.5)*cw,cy=top+(y-off+.5)*ch
  return {cx,cy,x:cx-width/2,y:cy-ch/2+gap/2+(y===2?-space:y===3?space:0),width,height}
 }
 return {cw,ch,gap,left,top,off,rect}
}
function materialAt(sec,x,y){
 const offset=(Math.abs(x-2)*.18+Math.abs(y-2)*.23)+(x+y-4)*.075
 return ramp(sec,meltStart+offset,meltEnd-.6+offset)
}
function placeTile(box,card,touch,mid,fade,sec,i){
 const {b,photo}=card
 const x=i%5,y=Math.floor(i/5),entry=sec<meltEnd
 const unfold=entry?materialAt(sec,x,y):1
 const locked=entry?ramp(sec,dockStart+.45,dockEnd):1
 const stamp=locked*(1-unfold)
 const onscreen=fade>0&&locked>0&&box.x+box.width>0&&box.y+box.height>0&&box.x<innerWidth&&box.y<innerHeight
 card.paint=onscreen&&unfold>0
 if(!onscreen){if(!b.hidden)b.hidden=true;return}
 if(b.hidden)b.hidden=false
 b.style.setProperty('--stamp',stamp)
 b.style.width=box.width+'px';b.style.height=box.height+'px'
 const travel=-touch*.27
 const dx=box.x+(box.cx-mid.cx)*travel,dy=box.y+(box.cy-mid.cy)*travel
 const scale=(1-.29*touch)*(.88+.12*locked)
 b.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')'
 b.style.opacity=fade*locked
 b.inert=fade<.72||unfold<1||entry
 if(entry&&unfold<1){
   // The glass pass draws the same artwork inside the liquid edge. When
   // WebGL is unavailable, let the actual artwork expand in its own tile.
   const cut=glassPlots?.composites&&unfold<.998?50:50*(1-unfold)
   photo.style.clipPath='inset('+cut+'% round '+(28*(1-unfold))+'%)'
 }else if(photo.style.clipPath)photo.style.clipPath=''
}

function exhibits(now,iw,ih){
 const sec=t-featureAt
 const surface=el('gallery')
 surface.style.setProperty('--beforeArt',1-ramp(sec,meltStart,meltEnd))

 const showWall=Number(sec>=dockStart)*(1-ramp(t,70.32,72.68))
 const showSources=ramp(t,69.92,72.43)*(1-ramp(t,79.72,82.08))
 const showCredit=ramp(t,80.15,82.35)*(1-ramp(t,89.78,92.14))
 const showSDK=ramp(t,91.04,93.66)*(1-ramp(t,100.9,103.05))
 showOrigins(showSources)
 if(!showSDK){editPoint=null;draggingColor=false}
 const isSmall=iw/ih<.89
 show(surface,showWall)
 if(sec<meltEnd){surface.inert=true;surface.style.pointerEvents='none'}
 show(el('credits'),showCredit)
 show(el('sdk'),showSDK)
 if(!showWall&&!showSources&&!showCredit&&!showSDK){
  if(t<19.0&&picked!==12)pick(12)
  return
 }
 if(showWall||showSources||showCredit){
  const step4=ramp(t,59.1,62.38),step5=ramp(t,64.1,67.58)
  const count=3+step4+step5
  const density=t<60.82?3:t<65.84?4:5
  const {cw,ch,gap,left,top,off,rect}=wallGeometry(iw,ih,step4,step5)
  const mid=rect(2,2)
  const touch=reduce?0:ramp(t,69.74,72.45)
  const label=ramp(sec,37.73,38.94)*(1-ramp(sec,40.75,42.5))
  if(showWall){
   show(el('artcopy'),label);el('artcopy').inert=label<.65
   show($('.curator'),ramp(t,59.7,61.42)*(1-ramp(t,69.14,70.35)))
   const labelCount=density*density+' 件素材'
   if(el('wallCount').textContent!==labelCount)el('wallCount').textContent=labelCount
   const key=[t.toFixed(3),iw,ih,picked].join(':')
   if(key!==lastLayout){
    lastLayout=key
    cards.forEach(({b},i)=>{
     const x=i%5,y=Math.floor(i/5)
     const visible=x===0||y===0?step5:x===4||y===4?step4:1
     const fade=visible*(1-touch*(i===picked?1:.94))
     placeTile(rect(x,y),cards[i],touch,mid,fade,sec,i)
    })
   }
  }
  const shownCells=showWall?cards.reduce((n,c,i)=>c.paint?n|(1<<i):n,0):0
  const drawDetail=showCredit>0
  const source=poster
  const section=shownCells+':'+Number(!!showSources)+':'+(drawDetail?picked:-1)
  if(section!==lastSection){lastAtlas=-1;lastSection=section}
  if(poster.naturalWidth&&lastAtlas<0){
   const d=poster.naturalWidth,h=poster.naturalHeight
   function paint(ctx,i){
    ctx.drawImage(source,i%5*d/5+1,Math.floor(i/5)*h/5+1,d/5-2,h/5-2,0,0,ctx.canvas.width,ctx.canvas.height)
   }
   if(showWall)cards.forEach((card,i)=>{if(card.paint)paint(card.ctx,i)})
   if(showSources)motionFrames.forEach((ctx,i)=>paint(ctx,stackOrder[i]))
   if(drawDetail)paint(detail.getContext('2d',{alpha:false}),picked)
   lastAtlas=0
  }
  if(showCredit){
   const focus=reduce?1:ramp(t,80.02,82.65)
   const targetW=isSmall?Math.min(iw*.91,ih*.65):Math.min(iw*(iw<760?.495:.524),ih*1.08)
   const targetX=isSmall?iw*.50:iw*(iw<760?.305:.325),targetY=isSmall?ih*.31:ih*.5
   const homeX=left+(picked%5-off+.5)*cw,homeY=top+(Math.floor(picked/5)-off+.5)*ch
   const wt=mix(cw-gap,targetW,focus)
   feature.style.width=wt+'px';feature.style.height=mix(ch-gap,targetW*9/16,focus)+'px'
   feature.style.left=mix(homeX,targetX,focus)+'px';feature.style.top=mix(homeY,targetY,focus)+'px'
   const copy=ramp(t,81.15,82.52)
   show(el('byline'),copy)
   el('byline').style.transform='translateY('+((1-copy)*18)+'px)'
  }
 }
 if(showSDK>0){
  if(!weave&&!weaveFailed){
    try{weave=makeWeave(el('weave'));if(!weave)weaveFailed=true}
    catch(e){weaveFailed=true;console.warn(e.message)}
    el('sdk').classList.toggle('limited',weaveFailed)
  }
  colorAt(t)
  if(weave)weave(now,reduce)
  el('weave').style.transform='none'
 }
}

function stop(){if(auto)invalidate();demoStop=Infinity;auto=false}
function toggle(){if(auto){stop();return}if(t>=end-.1)jump(0);auto=true;invalidate()}
play.onclick=toggle;home.onclick=el('again').onclick=()=>jump(0)
function scrollClosing(at){
 stop()
 if(reduce){jump(at);return}
 goal=at
 scrollTo({top:fraction(at)*duration(),behavior:'smooth'})
}
el('get').onclick=()=>t>storyStop?jump(storyStart-1.65):t>119.65?scrollClosing(118):jump(118)
// One uninterrupted river, with one short passage visible at a time.
// Position, typography and daylight use the same reversible scroll clock.
const story=el('studioStory'),storyPaint=el('storyRiver').getContext('2d')
const storyStart=end-19.15,storyStop=end-13.65,storyFinish=end-7.15
const linesOfStory=Array.from(el('verses').children)
const readingTimes=[0]
for(const line of linesOfStory){
 const count=Array.from(line.textContent).length
 readingTimes.push(readingTimes.at(-1)+Math.max(4.3,1.55+count/7.1))
}
const readTime=readingTimes.at(-1)
function storyBeat(index){
 return storyStop+6.5*(readingTimes[index]+readingTimes[index+1])/(2*readTime)
}
el('moreStudio').onclick=()=>scrollClosing(storyStop)
el('visitCommunity').onclick=()=>scrollClosing(end)
let lastStoryPaint=-1,paintedSun=-1
function sizeStory(){
 const ih=innerHeight,prelude=Math.round(21.97*ih*baseFraction(storyStart))
 const top=prelude+ih
 const bottom=top+Math.round(ih*readTime*.077),last=bottom+ih
 reading={prelude,top,bottom,last,ih,rate:6.5/readTime}
 document.body.style.height=(last+ih)+'px'
 for(const [tag,id] of [['creators','creatorTitle'],['free','freeTitle'],['question','coreQuestion']])anchors[tag]=storyBeat(linesOfStory.indexOf(el(id)))
 anchors.storynight=storyBeat(linesOfStory.length-1)
 anchors.storyline=storyBeat(1)
 anchors.report=storyBeat(linesOfStory.findIndex(line=>line.textContent.startsWith('如果能直接把报告')))
 anchors.storyturn=storyStop+6.5*readingTimes[4]/readTime
}
// At rest a sentence always resolves to full contrast, even if a wheel gesture
// ended on a cue. Keep just two lines active when direction changes quickly.
let front=-1,outgoing=-1,entered=0,opacityAtTurn=0,direction=1,passageDuration=850
function linesAt(clock,lift,exit,now){
 let i=0
 while(i<linesOfStory.length-1&&clock>=readingTimes[i+1])i++
 if(front!==i){
  const before=front
  const last=k=>k<0?0:Number(linesOfStory[k].style.opacity)||0
  const keep=last(outgoing)>last(front)?outgoing:front
  for(const k of [front,outgoing])if(k>=0&&k!==keep)linesOfStory[k].style.opacity=0
  direction=i>front?1:-1
  front=i
  outgoing=keep===i?-1:keep
  opacityAtTurn=last(outgoing)
  passageDuration=auto?1080:680
  entered=before<0||reduce||keep===i?now-passageDuration:now
 }
 const q=clamp((now-entered)/passageDuration)
 const intro=ramp(lift,.44,.96),outro=ramp(exit,.02,.52)
 const opacity=intro*(1-outro)
 const setLine=(k,a,y)=>{
  const node=linesOfStory[k]
  node.style.opacity=String(a*opacity)
  node.style.transform='translate3d(-50%,calc(-50% + '+(reduce?0:y)+'px),0)'
 }
 const dist=Math.min(27,innerHeight*.036)
 if(outgoing>=0){
  const go=ramp(q,0,.46)
  setLine(outgoing,opacityAtTurn*(1-go),-direction*dist*go)
  if(go===1)outgoing=-1
 }
 const enter=ramp(q,.41,1)
 setLine(front,enter,dist*(direction*(1-enter)+(1-intro)-outro))
 const link=el('visitCommunity')
 const amount=ramp(clock,readTime-8.7,readTime-5.6)*(1-outro)
 show(link,amount);link.inert=amount<.65
}
function scrollStory(now,lift){
 const exit=clamp((t-storyFinish)/7.15)
 const live=lift>0&&exit<1,progress=clamp((t-storyStop)/6.5)
 const moon=ramp(exit,0,1)
 show(story,live?ramp(lift,0,.92):0)
 story.inert=lift<.62||exit>.45
 if(live){
  linesAt(progress*readTime,lift,exit,now)
  // Stretch the last amber light across the author and attribution chapters.
  const sun=frames(progress,[[0,.06],[.32,.93],[.63,1.91],[.84,2.98],[1,3.98]])[0]
  if((!reduce&&now-lastStoryPaint>40)||Math.abs(paintedSun-sun)>.004||lastStoryPaint<0){
   if(riverAt(sun,now))storyPaint.drawImage(resultArt.canvas,0,0)
   lastStoryPaint=now;paintedSun=sun
  }
  story.style.setProperty('--dusk',moon)
 }
 const community=el('community')
 show(community,ramp(exit,.02,.98))
 community.style.transform='translate3d(0,'+(reduce?0:14*(1-moon))+'%,0)'
 community.inert=exit<.65
}

el('scroll').onclick=()=>scrollClosing(3.9)
addEventListener('scroll',()=>{if(innerHeight!==heightOnScroll){retainFrame();return}if(!auto){goal=fromScroll(clamp(scrollY/duration()));if(goal>1.45)first=false;invalidate()}},{passive:true})
for(const type of ['wheel','touchstart','pointerdown'])addEventListener(type,e=>{if(type==='wheel'||!e.target.closest('button,a,input'))stop()},{passive:true})
addEventListener('keydown',e=>{
 if(e.target.closest('button,a,input'))return
 if(e.code==='Space'){e.preventDefault();toggle();return}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
  e.preventDefault();jump(bookmarks[Math.max(0,Math.min(chapters.length-1,lastChapter+(e.code==='ArrowRight'?1:-1)))]);return
 }
 if(['ArrowDown','ArrowUp','Home','End','PageDown','PageUp','Escape'].includes(e.code))stop()
})

function texture(time){
 if(!sky.naturalWidth||(time>=texture.last&&time-texture.last<1/30))return
 texture.last=time
 const phase=(time*.26*48/(Math.PI*2)+2)%48
 for(let i=0;i<2;i++){
  const n=(Math.floor(phase)+i)%48
  glow.globalAlpha=i?phase%1:1
  glow.drawImage(sky,(n%8)*256+1,Math.floor(n/8)*256+1,254,254,0,0,bg.width,bg.height)
 }
}
const titleRatio=.126
function makeSurface(w,h){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas.getContext('2d',{alpha:false})}
// The light field is always behind the unmodified macOS PNG.
const markSource=el('openMark'),ambient=el('ambient'),heroName=el('heroName')
function createHalo(canvas){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
 if(!gl)return null
 const program=gl.createProgram()
 const compile=(kind,code)=>{
   const shader=gl.createShader(kind)
   gl.shaderSource(shader,code);gl.compileShader(shader)
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
   gl.attachShader(program,shader)
 }
 compile(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}')
 compile(gl.FRAGMENT_SHADER,`precision highp float;
uniform vec2 viewport;
uniform float clock,sourceY,diameter,arrival,bloom,release;
float hash(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float softNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float haze(vec2 p){
 mat2 spin=mat2(.8,.6,-.6,.8);
 float q=softNoise(p)*.55;
 p=spin*p*2.06+.37;
 q+=softNoise(p)*.27;
 p=spin*p*2.13+3.47;
 return q+softNoise(p)*.13+softNoise(spin*p*2.03)*.05;
}
float bell(vec2 v){return exp(-dot(v,v));}
float gauss(vec2 q,vec2 centre,vec2 spread){return bell((q-centre)/spread);}
void main(){
 vec2 p=(vec2(gl_FragCoord.x,viewport.y-gl_FragCoord.y)-vec2(viewport.x*.5,sourceY))/diameter;
 float sec=clock;
 float drift=sin(sec*.82);
 vec2 wind=vec2(sec*.117,sec*.082);
 vec2 v=p*1.33;
 float f=haze(v+wind+vec2(1.03,2.84));
 float g=haze(mat2(.61,.79,-.79,.61)*v*1.13-wind*.87+4.6);
 vec2 curl=vec2(f-.5,g-.5);
 vec2 q=p+curl*.39;
 float brightness=.95+.085*cos(sec*1.32)+.07*sin(sec*.75);
 float len=length(p);
 float ignition=1.-smoothstep(.45,1.,arrival);
 float reach=mix(.008,.68,pow(arrival,2.1));
 float pilot=exp(-len*len/(reach*reach));
 float glint=gauss(p,vec2(0),vec2(reach*3.6,.014+reach*.31));
 vec3 c=ignition*(vec3(1.,.83,.74)*pilot*4.+vec3(.94,.58,.68)*glint*.95+vec3(.62,.23,.72)*exp(-len/(reach*2.35))*.97);
 // Near field. A soft rectangular emitter follows the macOS icon perimeter.
 vec2 b=abs(p)-vec2(.239);
 float edge=length(max(b,0.))+min(max(b.x,b.y),0.)-.201;
 float u=max(0.,edge);
 float tint=smoothstep(-.19,.27,p.y+.09*p.x+.06*drift+.08*curl.y);
 vec3 cool=vec3(.39,.50,1.),warm=vec3(1.,.38,.16);
 vec3 side=mix(cool,warm,tint);
 float close=exp(-u/.052)*.59+exp(-u/.19)*.25;
 vec3 rim=mix(side,vec3(1.,.93,1.),.46)*close;
 // Broad fields, carried gently by inhomogeneous air. No angular masks.
 float spread=.72+.28*release+.045*drift;
 float atmosphere=gauss(q,vec2(.05*drift,-.035),vec2(1.64,1.16)*spread);
 vec3 silk=vec3(.42,.21,.59)*atmosphere*.57;
 float blue=gauss(q,vec2(-.31+.18*sin(sec*.43),-.34),vec2(.81,.62)*spread);
 float rose=gauss(q,vec2(.38+.095*drift,.065),vec2(.94,.54)*spread);
 float amber=gauss(q,vec2(.04+.10*cos(.68*sec),.38),vec2(.62,.45));
 vec3 volume=silk+vec3(.29,.49,1.)*blue*.78+vec3(1.,.29,.56)*rose*.59+vec3(1.,.41,.17)*amber*.81;
 float air=.68+.55*f+.32*g;
 float glow=1.+.055*sin(.94*sec+p.x*2.)+.065*cos(1.4*sec+p.y*2.);
 float vapour=haze(v*2.25+wind*1.5+curl*1.12);
 float veil=smoothstep(.15,.83,vapour)*atmosphere;
 c+=bloom*(rim*glow+brightness*(volume*air+veil*vec3(.16,.10,.14)))*(.7+.30*release);
 c+=bloom*vec3(.98,.71,.65)*gauss(p,vec2(.05,.02),vec2(.63,.46))*.43;
 c=1.-exp(-c);
 c+=(hash(gl_FragCoord.xy)-.5)*.009*smoothstep(.01,.14,c.b);
 gl_FragColor=vec4(c,1.);
}
`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const id=gl.getAttribLocation(program,'pos')
 gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,2,gl.FLOAT,false,0,0)
 const locations=Object.fromEntries(['viewport','clock','sourceY','diameter','arrival','bloom','release'].map(n=>[n,gl.getUniformLocation(program,n)]))
 return (tw,th,y,d,clock,arrival,bloom,release)=>{
  const resolution=Math.min(devicePixelRatio,996/tw,778/th)
  const w=Math.round(tw*resolution),h=Math.round(th*resolution)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
  gl.uniform2f(locations.viewport,w,h)
  gl.uniform1f(locations.clock,clock);gl.uniform1f(locations.sourceY,y*h/th)
  gl.uniform1f(locations.diameter,d*h/th);gl.uniform1f(locations.arrival,arrival)
  gl.uniform1f(locations.bloom,bloom);gl.uniform1f(locations.release,release)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
let halo=null,limitedHalo=false,lastHalo=-1000,haloFrame=''
ambient.addEventListener('webglcontextlost',e=>{e.preventDefault();limitedHalo=true;halo=null;intro.classList.add('softHalo')})
ambient.addEventListener('webglcontextrestored',()=>{limitedHalo=false;intro.classList.remove('softHalo');invalidate()})
function openingArt(now,L,tw,th){
 const stay=1-ramp(t,.08,heroExit)
 if(stay===0){show(markSource,0);show(ambient,0);show(heroName,0);return}
 const clock=reduce?4:(now-started)*.001
 const arrival=ramp(L,.02,1.92)
 const reveal=ramp(L,1.07,2.23)
 const lift=ramp(L,1.05,2.78)
 const breathe=ramp(L,1.67,3.8)
 const release=.42+.58*breathe
 const power=ramp(L,.84,1.78)*(1+.43*Math.exp(-Math.pow((L-2.49)/.68,2)))
 const narrow=tw/th<.8
 const dpr=devicePixelRatio||1
 const align=value=>Math.round(value*dpr)/dpr
 const target=Math.min(narrow?tw*.446:tw*.246,th*.301,308)
 const d=align(target*(.70+.30*reveal))
 const y=align(th*(.50+lift*(narrow?.076:.073)-.046*ramp(t,.05,1.25)))
 // No compositing or geometric adjustments inside the mark at any time.
 markSource.style.width=markSource.style.height=d+'px'
 markSource.style.left=align((tw-d)/2)+'px';markSource.style.top=align(y-d/2)+'px'
 show(markSource,stay*reveal)
 const nameIn=ramp(L,2.17,3.64)
 heroName.style.top=align(y+d*.443+Math.min(.032*th,.13*d)+(1-nameIn)*8)+'px'
 show(heroName,nameIn*stay)
 if(!halo&&!limitedHalo){
   try{halo=createHalo(ambient)}catch(e){console.warn(e.message)}
   if(!halo){limitedHalo=true;intro.classList.add('softHalo')}
 }
 const key=[d,y,tw,th,stay,arrival,reveal].join('/')
 if(key===haloFrame&&(reduce||now-lastHalo<1000/32))return
 haloFrame=key;lastHalo=now
 show(ambient,stay*ramp(L,.02,.53))
 if(halo)halo(tw,th,y,d,clock,arrival,power,release)
 else{
   ambient.style.setProperty('--cy',y+'px')
   ambient.style.setProperty('--d',d+'px')
 }
}

// Four phases of the supplied Afterglow material, using its own time uniforms.
// Both lookup textures are immutable. Bake a periodic wave field and four
// progressively sharper shorelines once per context, not once per pixel.
function landscapeMaps(gl,program){
 let state=712345
 function random(){state=(1664525*state+1013904223)>>>0;return state/4294967296}
 function upload(slot,name,w,h,pixels,tile){
  gl.activeTexture(gl.TEXTURE0+slot)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
  for(const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,wrap,tile?gl.REPEAT:gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,tile?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  if(tile)gl.generateMipmap(gl.TEXTURE_2D)
  gl.uniform1i(gl.getUniformLocation(program,name),slot)
 }
 const size=256,stride=size*size
 const signal=Float32Array.from({length:size},(_,i)=>Math.sin(i*2*Math.PI/size))
 const slopes=new Float32Array(3*stride)
 for(let k=0;k<48;k++){
  const a=random()*Math.PI,r=8+random()*22,phase=Math.floor(random()*size)
  const u=Math.round(r*Math.cos(a)),v=Math.round(r*Math.sin(a))
  const amplitude=.97/(4+Math.abs(r-17)*.29)
  for(let y=0,i=0;y<size;y++){
   for(let x=0;x<size;x++,i++){
    const index=(x*u+y*v+phase)&255
    const tangent=signal[(index+64)&255]*amplitude
    slopes[i]+=tangent*u/r
    slopes[i+stride]+=tangent*v/r
    slopes[i+2*stride]+=signal[index]*amplitude
   }
  }
 }
 const tex=new Uint8ClampedArray(stride*4)
 for(let i=0;i<stride;i++){
  tex[i*4]=128+slopes[i]*54
  tex[i*4+1]=128+slopes[stride+i]*54
  tex[i*4+2]=128+slopes[2*stride+i]*38
  tex[i*4+3]=random()*255
 }
 upload(0,'u_surface',size,size,new Uint8Array(tex.buffer),true)
 const ridges=new Uint8ClampedArray(2048*4)
 for(let layer=0;layer<4;layer++){
  const shape=new Float32Array(2048)
  for(let octave=0;octave<5+layer;octave++){
   const frequency=(6.2+layer*1.85)*Math.pow(2.07,octave)
   const points=Float32Array.from({length:Math.ceil(frequency)+2},()=>random()-.5)
   const amplitude=(.44+layer*.025)*Math.pow(.54,octave)
   for(let k=0;k<2048;k++){
    const u=k*frequency/2048,index=Math.floor(u),f=curve(u-index)
    shape[k]+=mix(points[index],points[index+1],f)*amplitude
   }
  }
  for(let i=0;i<2048;i++){
   const x=(i-1024)/1024
   const side=x<0?-1:1
   const foot=[.035,.10,.17,.28][layer]+side*[.01,-.032,.042,-.015][layer]
   const run=Math.max(0,Math.abs(x)-foot)
   const sweep=.92+.13*Math.sin(x*20+layer*3)+.045*Math.cos(x*57+layer)
   const height=Math.min(.217,Math.pow(run,.85)*[.158,.133,.105,.09][layer]*(sweep+shape[i]))
   ridges[i*4+layer]=height*255/.22
  }
 }
 upload(1,'u_shore',2048,1,new Uint8Array(ridges.buffer),false)
 gl.activeTexture(gl.TEXTURE0)
}

const afterglowFragment="precision highp float;\nuniform vec2 u_resolution;uniform float u_time,u_act,u_duration,u_wind;\nfloat hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nfloat n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}\nfloat fb(vec2 p){float v=0.,a=.51;for(int i=0;i<7;i++){v+=a*n(p);p=mat2(1.81,1.03,-1.03,1.81)*p+3.7;a*=.49;}return v;}\nuniform sampler2D u_surface;\nuniform sampler2D u_shore;\nfloat square(float v){return v*v;}\nvec3 surface(vec2 p,float t){\n // Perspective compresses waves with distance. The mip levels remove\n // sub-pixel ripples at the horizon instead of allowing them to shimmer.\n vec2 q=vec2(p.x*.192,.211)/(.121-p.y);\n q.y+=.011*p.x;\n vec3 low=texture2D(u_surface,q+vec2(.0034,-.0095)*t).rgb-.5;\n vec3 mid=texture2D(u_surface,q*vec2(2.37,3.47)+.016*low.zx+vec2(-.0062,-.019)*t).rgb-.5;\n vec3 cap=texture2D(u_surface,q*vec2(6.28,8.37)+.009*mid.xy+vec2(.015,-.032)*t).rgb-.5;\n vec3 foam=texture2D(u_surface,q*vec2(13.1,16.8)+.013*cap.yx+vec2(-.019,-.05)*t).rgb-.5;\n return low*1.04+mid*.77+cap*.54+foam*.25;\n}\nvec3 banks(vec3 col,vec2 p,float night,float t,vec3 wave,float px){\n float d=max(0.,-p.y);\n float bank=abs(p.x);\n float ripple=(wave.y+.3*wave.z)*(.007+.37*d);\n float rx=p.x+(.006+.25*d)*wave.x;\n vec4 hills=texture2D(u_shore,vec2(.5+.5*rx,.5))*.22;\n float tint=exp(-bank*3.1);\n vec3 air=mix(vec3(1.,.57,.61)+vec3(.05,.16,.035)*tint,vec3(.38,.155,.33)+vec3(.34,.1,.022)*tint,night);\n for(int j=0;j<4;j++){\n  float i=float(j);\n  float hill=j==0?hills.r:j==1?hills.g:j==2?hills.b:hills.a;\n  float shore=j==0?.0008:j==1?.0032:j==2?.007:j==3?.013:0.;\n  float edge=j==0?.007:j==1?.00365:j==2?.0018:.00062;\n  float behind=1.-smoothstep(.04,.58,bank);\n  float aa=px*.69+edge*(1.+.55*behind);\n  float z=(p.y< -shore)?(-p.y-shore)*1.18+ripple:p.y+shore;\n  float cover=(1.-smoothstep(hill-aa,hill+aa,z))*smoothstep(.0003,aa*1.37,hill);\n  float haze=clamp(.58-.158*i+.12*behind+.1*exp(-max(z,0.)*48.),0.,.84);\n  vec3 rock=mix(vec3(.225,.106,.291),vec3(.069,.039,.139),i/3.);\n  rock=mix(rock,vec3(.041,.032,.108),night);\n  vec3 ridge=mix(rock,air,haze);\n  if(p.y< -shore){\n    float reflectivity=exp(-d*7.2)*(.82+.21*wave.z);\n    ridge=mix(col,ridge*vec3(.89,.79,1.),reflectivity);\n  }\n  col=mix(col,ridge,cover);\n }\n return col;\n}\nvoid main(){\n vec2 p=(gl_FragCoord.xy-u_resolution*vec2(.5,.39))/u_resolution.y;\n float px=1./u_resolution.y;\n float t=u_time*u_wind;\n float s=u_act-1.+smoothstep(0.,u_duration,u_time);\n float h=.152-.052*min(s,1.)-.074*clamp(s-1.,0.,1.)-.095*clamp(s-2.,0.,1.);\n float night=smoothstep(1.36,3.95,s),sun=1.-smoothstep(2.55,3.,s);\n float d=max(0.,-p.y);\n vec3 w=vec3(0.);\n float z=abs(p.y),x=p.x;\n if(p.y<0.){\n  w=surface(p,t);\n  z=abs(d*(.94+.59*w.y)+.039*w.z);\n  x+=w.x*(.024+d*.19);\n }\n float l=length(vec2(x,z-h)),g=exp(-x*x*3.6-z*4.);\n vec3 sky=mix(vec3(.99,.45,.55),vec3(.22,.17,.44),smoothstep(0.,.6,z));\n sky+=vec3(.11,.12,.1)*exp(-square((z-.19)*6.))+vec3(.24,.32,.02)*g;\n sky=mix(sky,mix(vec3(.45,.21,.45),vec3(.035,.045,.16),smoothstep(0.,.49,z))+g*vec3(.39,.15,.01),night);\n vec2 q=vec2(x*3.-.023*t,log(z+.08)*4.2+.3*x);\n float f=fb(q+fb(q*.64+2.3+t*.009)*1.64);\n float cloud=smoothstep(.38,.73,f)*smoothstep(.015,.19,z);\n sky=mix(sky,mix(vec3(1.,.58,.64),vec3(.31,.19,.46),smoothstep(.49,.75,f)+z*.29)*(1.-night*.78),cloud*.84);\n if(p.y>=0.){\n  sky+=vec3(1.,.49,.17)*(.46*exp(-l*8.)+.46*exp(-abs(l-.052)*46.))*sun;\n  sky=mix(sky,vec3(1.,.98,.79),sun*(1.-smoothstep(.051,.053,l)));\n  vec2 b=p*99.;float star=hash(floor(b));\n  sky+=night*step(.986,star)*smoothstep(.11,.39,z)*exp(-length(fract(b)-.5)*22.)*(.7+.3*sin(t+star*888.));\n }else{\n  // View-dependent sky reflection, deeper colour in the troughs.\n  float facing=clamp(d*(1.+.35*w.y)+w.z*.047,.0,.7);\n  float fresnel=.036+.964*pow(1.-facing,4.2);\n  vec3 base=mix(vec3(.081,.055,.174),vec3(.031,.028,.083),night);\n  sky=mix(base,sky*vec3(.92,.848,.969),.21+fresnel*.79);\n  sky+=vec3(.065,.048,.077)*(w.z+.35*w.x)*(1.-night*.68);\n  sky+=vec3(.032,.033,.054)*smoothstep(.12,.51,w.y)*(1.-night*.46);\n  // A broken reflection of the solar disc. Different wave slopes pick up\n  // the sun at different distances and split its reflection into glints.\n  float across=p.x+w.x*(.067+.32*d)+w.z*(.018+.06*d);\n  float pitch=(d-max(h,0.))*.42+.31*w.y+.098*w.z;\n  float spot=length(vec2(across,pitch));\n  float glitter=1.-smoothstep(.018,.056+px*1.8,spot);\n  float warm=exp(-square(across/(.075+.13*d))-.97*d);\n  float path=exp(-abs(p.x)*9.-2.4*d);\n  sky+=sun*vec3(1.,.47,.115)*(path*.31+warm*.31+exp(-spot*16.)*.25);\n  sky=mix(sky,vec3(1.05,1.01,.80),glitter*sun);\n }\n if(p.y<.25&&p.y>-.29)sky=banks(sky,p,night,t,w,px);\n if(p.y<.055){\n  float amount=smoothstep(.17,.57,abs(p.x))*(.055+night);\n  float offset=p.x+w.x*(.005+d*.22)+w.z*d*.06;\n  float u=offset*119.;\n  float seed=hash(vec2(floor(u),7.));\n  float dy=p.y+.007+.005*seed;\n  float glow=exp(-abs(fract(u)-.5)*7.);\n  float flicker=smoothstep(.03,.31,w.y+.4*w.z);\n  float hit=2.5*exp(-abs(dy)*490.)+step(dy,0.)*exp(dy*13.)*(.34+2.25*flicker);\n  sky+=vec3(1.,.6,.26)*amount*step(.65,seed)*glow*hit;\n }\n sky*=1.-.22*dot(p,p);\n sky+=(hash(gl_FragCoord.xy)-.5)*.018;\n gl_FragColor=vec4(sky,1.);\n}\n"
const resultArt=el('artwork').getContext('2d',{alpha:false})
let resultGL=null,resultUnavailable=false,previousResult='',resultPaint=-1000
function makeSunset(){
 const plane=document.createElement('canvas')
 plane.width=16;plane.height=9
 const gl=plane.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
 if(!gl)return null
 const program=gl.createProgram()
 for(const [kind,code] of [[gl.VERTEX_SHADER,'attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}'],[gl.FRAGMENT_SHADER,afterglowFragment]]){
   const shader=gl.createShader(kind)
   gl.shaderSource(shader,code);gl.compileShader(shader)
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
   gl.attachShader(program,shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const pos=gl.getAttribLocation(program,'p')
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 const u=Object.fromEntries(['u_time','u_wind','u_duration','u_resolution','u_act'].map(n=>[n,gl.getUniformLocation(program,n)]))
 landscapeMaps(gl,program)
 gl.uniform1f(u.u_wind,1)
 plane.addEventListener('webglcontextlost',event=>{event.preventDefault();resultGL=null;resultUnavailable=true})
 plane.addEventListener('webglcontextrestored',()=>{resultUnavailable=false;previousResult=-1;invalidate()})
 return (phase,time,duration)=>{
   const target=Math.max(innerHeight,innerWidth*9/16)*Math.min(devicePixelRatio,2)
   const rows=Math.min(100,Math.max(54,Math.ceil(target/9)))
   if(plane.height!==9*rows){
    plane.width=16*rows;plane.height=9*rows
    gl.viewport(0,0,plane.width,plane.height)
    gl.uniform2f(u.u_resolution,plane.width,plane.height)
   }
   gl.uniform1f(u.u_act,phase+1);gl.uniform1f(u.u_time,Math.max(0,time));gl.uniform1f(u.u_duration,duration)
   gl.drawArrays(gl.TRIANGLES,0,3)
   resultArt.drawImage(plane,0,0,1600,900)
 }
}
function resultTitle(g,phase,strength=1){
 if(strength<=0)return
 g.save()
 g.globalAlpha=strength
 g.fillStyle='#fff9ed'
 g.shadowColor='rgba(29,7,54,.38)';g.shadowBlur=12;g.shadowOffsetY=2
 g.textBaseline='middle'
 function line(copy,x,y,size,tracking,face,weight=500){
   g.font=weight+' '+size+'px '+face
   g.letterSpacing=tracking+'px'
   g.fillText(copy,x,y)
 }
 const song='"Songti SC","STSong","Noto Serif SC",serif'
 g.textAlign='center'
 if(phase===0){
  line('余晖',818,151,143,35,song)
  line('河畔灯光节',807.5,268,29,15,song)
 }else if(phase<3){
  line(phase===1?'夕阳下沉，金色倒影随波摇曳':'落日缓缓沉入江心',800,194,46.7,8.33,song)
 }else{
  line('今夜，光在水面等你',800,300,60,10.8,song)
 }
 g.restore()
}
function resultAt(time){
 const cuts=[1.62,9.26,12.55,15.88,19.9]
 const n=clamp((time-1.62)/18.28)
 const i=time<cuts[1]?0:time<cuts[2]?1:time<cuts[3]?2:3
 const f=clamp((time-cuts[i])/(cuts[i+1]-cuts[i]))
 const entering=i===0?1:ramp(f,0,.095)
 const leaving=i===3?1:1-ramp(f,.912,1)
 return [i,f*10,10,entering*leaving]
}
function paintFilm(now,seconds){
 if(!resultGL&&!resultUnavailable){
   try{resultGL=makeSunset()}catch(e){resultUnavailable=true}
 }
 if(!resultGL)return
 const [phase,when,duration,ink]=resultAt(t)
 if(t===previousResult&&(reduce||now-resultPaint<1000/26))return
 resultPaint=now;previousResult=t
 const water=reduce?4:seconds*.86
 resultGL(phase+ramp(when,0,duration)-ramp(water,0,10),water,10)
 resultTitle(resultArt,phase,ink)
}
const harness=el('mcp'),harnessButtons=Array.from(harness.querySelectorAll('[data-agent]'))
let pinnedAgent=null,shownAgent=''
function chooseAgent(id){
 if(shownAgent===id)return
 shownAgent=id
 harness.dataset.route=id
 harnessButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.agent===id)))
 el('mcpExample').textContent=id==='codex'?'用 Codex 把一份大纲做成可编辑的演示文稿。':'在支持 MCP 的客户端里，用 DeepSeek 把数据做成图表。'
}
for(const b of harnessButtons)b.onclick=()=>{stop();pinnedAgent=b.dataset.agent;chooseAgent(pinnedAgent)}
function renderMCP(at){
 const appear=ramp(at,163.92,166.11),depart=ramp(at,175.12,177.34)
 show(harness,appear*(1-depart))
 if(!appear||depart===1){pinnedAgent=null;return}
 if(!reduce)harness.firstElementChild.style.transform='translateY('+((1-appear)*4-depart*4)+'vh)'
 chooseAgent(pinnedAgent||(at<170.80?'codex':'deepseek'))
}

// Gallery figures are live procedural drawings over sample data. Kinds and
// localized titles are checked against StudioChartKind when building the site.
const chartNames={"column": "柱形图", "bar": "条形图", "line": "折线图", "area": "面积图", "pie": "饼图", "doughnut": "圆环图", "scatter": "散点图", "bubble": "气泡图", "combo": "组合图", "radar": "雷达图", "stock": "股价图", "surface": "曲面图", "treemap": "矩形树图", "sunburst": "旭日图", "histogram": "直方图", "pareto": "帕累托图", "box": "箱形图", "waterfall": "瀑布图", "funnel": "漏斗图", "map": "填充地图", "radialGauge": "环形进度", "rose": "玫瑰图", "ridge": "发光峰峦", "voxel3D": "3D 体素峰", "auraQuadrant": "光晕象限", "stream": "河流光波"}
const plotKinds=['radialGauge','voxel3D','stream','column','doughnut','surface','ridge','rose',
 'line','pie','radar','bubble','combo','waterfall','treemap',
 'funnel','histogram','sunburst','stock','scatter','auraQuadrant','box',
 'bar','area','map','pareto']
const chartMap=[["斐济",[[180,-16.067,180,-16.555,179.364,-16.801,178.725,-17.012,178.597,-16.639,179.097,-16.434,179.414,-16.379,180,-16.067],[178.126,-17.505,178.374,-17.34,178.718,-17.628,178.553,-18.151,177.933,-18.288,177.381,-18.164,177.285,-17.725,177.671,-17.381,178.126,-17.505],[-179.793,-16.021,-179.917,-16.502,-180,-16.555,-180,-16.067,-179.793,-16.021]]],["TZ",[[33.904,-0.95,34.073,-1.06,37.699,-3.097,37.767,-3.677,39.202,-4.677,38.741,-5.909,38.8,-6.476,39.44,-6.84,39.47,-7.1,39.195,-7.704,39.252,-8.008,39.187,-8.486,39.536,-9.112,39.95,-10.098,40.317,-10.317,40.317,-10.317,39.521,-10.897,38.428,-11.285,37.828,-11.269,37.471,-11.569,36.775,-11.595,36.514,-11.721,35.312,-11.439,34.56,-11.52,34.28,-10.16,33.941,-9.694,33.74,-9.417,32.759,-9.231,32.192,-8.93,31.556,-8.762,31.158,-8.595,30.74,-8.34,30.74,-8.34,30.2,-7.08,29.62,-6.52,29.42,-5.94,29.52,-5.42,29.34,-4.5,29.754,-4.452,30.116,-4.09,30.506,-3.569,30.752,-3.359,30.743,-3.034,30.528,-2.808,30.47,-2.414,30.47,-2.414,30.758,-2.287,30.816,-1.699,30.419,-1.135,30.77,-1.015,31.866,-1.027,33.904,-0.95]]],["ESH",[[-8.666,27.656,-8.665,27.589,-8.684,27.396,-8.687,25.881,-11.969,25.933,-11.937,23.375,-12.874,23.285,-13.119,22.771,-12.929,21.327,-16.845,21.333,-17.063,21.0,-17.02,21.422,-17.003,21.421,-14.751,21.501,-14.631,21.861,-14.221,22.31,-13.891,23.691,-12.501,24.77,-12.031,26.031,-11.718,26.104,-11.393,26.883,-10.551,26.991,-10.189,26.861,-9.735,26.861,-9.413,27.088,-8.795,27.121,-8.818,27.656,-8.666,27.656]]],["加拿大",[[-122.84,49,-122.974,49.003,-124.91,49.985,-125.625,50.417,-127.436,50.831,-127.993,51.716,-138.85,52.33,-129.13,52.755,-129.305,53.562,-130.515,54.288,-130.536,54.803,-130.536,54.803,-129.98,55.285,-130.008,55.916,-131.708,56.552,-132.73,57.693,-133.356,58.41,-134.271,58.861,-134.945,59.271,-135.476,59.788,-136.48,59.464,-137.452,58.905,-138.341,59.562,-139.039,60,-140.013,60.277,-140.998,60.306,-140.993,66.0,-140.986,69.712,-140.986,69.712,-139.121,69.471,-137.546,68.99,-136.504,68.898,-135.626,69.315,-134.415,69.627,-132.929,69.505,-131.431,69.945,-129.795,70.194,-129.108,69.779,-128.362,70.013,-128.138,70.484,-127.447,70.377,-125.756,69.481,-124.425,70.158,-124.29,69.4,-123.061,69.564,-122.683,69.856,-121.472,69.798,-119.943,69.378,-117.603,69.011,-116.226,68.842,-115.247,68.906,-113.898,68.399,-115.305,67.903,-113.497,67.688,-110.798,67.806,-109.946,67.981,-108.88,67.381,-107.792,67.887,-108.813,68.312,-108.167,68.654,-106.95,68.7,-106.15,68.8,-105.343,68.561,-104.338,68.018,-103.221,68.098,-101.454,67.647,-99.902,67.806,-98.443,67.782,-98.559,68.404,-97.669,68.579,-96.12,68.239,-96.126,67.293,-95.489,68.091,-94.685,68.064,-94.233,69.069,-95.304,69.686,-96.471,70.09,-96.391,71.195,-95.209,71.921,-93.89,71.76,-92.878,71.319,-91.52,70.191,-92.407,69.7,-90.547,69.498,-90.552,68.475,-89.215,69.259,-88.02,68.615,-88.317,67.873,-87.35,67.199,-86.306,67.921,-85.577,68.785,-85.522,69.882,-84.101,69.805,-82.623,69.658,-81.28,69.162,-81.22,68.666,-81.964,68.133,-81.259,67.597,-81.387,67.111,-83.345,66.412,-84.735,66.257,-85.769,66.558,-86.068,66.056,-87.031,65.213,-87.323,64.776,-88.483,64.099,-89.914,64.033,-90.704,63.61,-90.77,62.96,-91.933,62.835,-93.157,62.025,-94.242,60.899,-94.629,60.11,-94.685,58.949,-93.215,58.782,-92.765,57.846,-92.297,57.087,-90.898,57.285,-89.04,56.852,-88.04,56.472,-87.324,55.999,-86.071,55.724,-85.012,55.303,-83.361,55.245,-82.273,55.148,-82.436,54.282,-82.125,53.277,-81.401,52.158,-79.913,51.208,-79.143,51.534,-78.602,52.562,-79.124,54.141,-79.83,54.668,-78.229,55.136,-77.096,55.837,-76.541,56.534,-76.623,57.203,-77.302,58.052,-78.517,58.805,-77.337,59.853,-77.773,60.758,-78.107,62.32,-77.411,62.551,-75.696,62.278,-74.668,62.181,-73.84,62.444,-72.909,62.105,-71.677,61.525,-71.374,61.137,-69.59,61.061,-69.62,60.221,-69.288,58.957,-68.375,58.801,-67.65,58.212,-66.202,58.767,-65.245,59.871,-64.584,60.336,-63.805,59.443,-62.502,58.167,-61.397,56.967,-61.799,56.339,-60.469,55.775,-59.57,55.204,-57.975,54.945,-57.333,54.627,-56.937,53.78,-56.158,53.647,-55.756,53.27,-55.683,52.147,-56.409,51.771,-57.127,51.42,-58.775,51.064,-60.033,50.243,-61.724,50.08,-63.863,50.291,-65.363,50.298,-66.399,50.229,-67.236,49.512,-68.511,49.068,-69.954,47.745,-71.105,46.822,-70.255,46.986,-68.65,48.3,-66.552,49.133,-65.056,49.233,-64.171,48.742,-65.115,48.071,-64.799,46.993,-64.472,46.238,-63.173,45.739,-61.521,45.884,-60.518,47.008,-60.449,46.283,-59.803,45.92,-61.04,45.265,-63.255,44.67,-64.247,44.266,-65.364,43.545,-66.123,43.619,-66.162,44.465,-64.425,45.292,-66.026,45.259,-67.137,45.138,-67.791,45.703,-67.79,47.066,-68.234,47.355,-68.905,47.185,-69.237,47.448,-70.0,46.693,-70.305,45.915,-70.66,45.46,-71.085,45.305,-71.405,45.255,-71.505,45.008,-73.348,45.007,-74.867,45.0,-75.318,44.816,-76.375,44.096,-76.5,44.018,-76.82,43.629,-77.738,43.629,-78.72,43.625,-79.172,43.466,-79.01,43.27,-78.92,42.965,-78.939,42.864,-80.247,42.366,-81.278,42.209,-82.439,41.675,-82.69,41.675,-83.03,41.833,-83.142,41.976,-83.12,42.08,-82.9,42.43,-82.43,42.98,-82.138,43.571,-82.338,44.44,-82.551,45.348,-83.593,45.817,-83.47,45.995,-83.616,46.117,-83.891,46.117,-84.092,46.275,-84.142,46.512,-84.337,46.409,-84.605,46.44,-84.544,46.539,-84.779,46.637,-84.876,46.9,-85.652,47.22,-86.462,47.553,-87.44,47.94,-88.378,48.303,-89.273,48.02,-89.6,48.01,-90.83,48.27,-91.64,48.14,-92.61,48.45,-93.631,48.609,-94.329,48.671,-94.64,48.84,-94.818,49.389,-95.156,49.384,-95.159,49,-97.229,49.001,-100.65,49,-104.048,49.0,-107.05,49,-110.05,49,-113,49,-116.048,49,-117.031,49,-120,49,-122.84,49],[-83.994,62.453,-83.25,62.914,-81.877,62.905,-81.898,62.711,-83.069,62.159,-83.775,62.182,-83.994,62.453],[-79.776,72.803,-80.876,73.333,-80.834,73.693,-80.353,73.76,-78.064,73.652,-76.34,73.103,-76.251,72.826,-77.314,72.856,-78.392,72.877,-79.486,72.742,-79.776,72.803],[-80.315,62.086,-79.929,62.386,-79.52,62.364,-79.266,62.159,-79.658,61.633,-80.1,61.718,-80.362,62.016,-80.315,62.086],[-93.613,74.98,-94.157,74.592,-95.609,74.667,-96.821,74.928,-96.289,75.378,-94.851,75.647,-93.978,75.296,-93.613,74.98],[-93.84,77.52,-94.296,77.491,-96.17,77.555,-96.436,77.835,-94.423,77.82,-93.721,77.634,-93.84,77.52],[-96.754,78.766,-95.559,78.418,-95.83,78.057,-97.31,77.851,-98.124,78.083,-98.553,78.458,-98.632,78.872,-97.337,78.832,-96.754,78.766],[-88.15,74.392,-89.765,74.516,-92.422,74.838,-92.768,75.387,-92.89,75.883,-93.894,76.319,-95.962,76.441,-97.121,76.751,-96.745,77.161,-94.684,77.098,-93.574,76.776,-91.605,76.779,-90.742,76.45,-90.97,76.074,-89.822,75.848,-89.187,75.61,-87.838,75.566,-86.379,75.482,-84.79,75.699,-82.753,75.784,-81.129,75.714,-80.058,75.337,-79.834,74.923,-80.458,74.657,-81.949,74.442,-83.229,74.564,-86.097,74.41,-88.15,74.392],[-111.264,78.153,-109.854,77.996,-110.187,77.697,-112.051,77.409,-113.534,77.732,-112.725,78.051,-111.264,78.153],[-110.964,78.804,-109.663,78.602,-110.881,78.407,-112.542,78.408,-112.526,78.551,-111.5,78.85,-110.964,78.804],[-55.6,51.317,-56.134,50.687,-56.796,49.812,-56.143,50.15,-55.471,49.936,-55.822,49.587,-54.935,49.313,-54.474,49.557,-53.477,49.249,-53.786,48.517,-53.086,48.688,-52.959,48.157,-52.648,47.536,-53.069,46.655,-53.521,46.618,-54.179,46.807,-53.962,47.625,-54.24,47.752,-55.401,46.885,-55.997,46.92,-55.291,47.39,-56.251,47.633,-57.325,47.573,-59.266,47.603,-59.419,47.899,-58.797,48.252,-59.232,48.523,-58.392,49.126,-57.359,50.718,-56.739,51.287,-55.871,51.632,-55.407,51.588,-55.6,51.317],[-83.883,65.11,-82.788,64.767,-81.642,64.455,-81.553,63.98,-80.817,64.057,-80.103,63.726,-80.991,63.411,-82.547,63.652,-83.109,64.102,-84.1,63.57,-85.523,63.052,-85.867,63.637,-87.222,63.541,-86.353,64.036,-86.225,64.823,-85.884,65.739,-85.161,65.657,-84.976,65.218,-84.464,65.372,-83.883,65.11],[-78.771,72.352,-77.825,72.75,-75.606,72.244,-74.229,71.767,-74.099,71.331,-72.242,71.557,-71.2,70.92,-68.786,70.525,-67.915,70.122,-66.969,69.186,-68.805,68.72,-66.45,68.067,-64.862,67.848,-63.425,66.928,-61.852,66.862,-62.163,66.16,-63.918,64.999,-65.149,65.426,-66.721,66.388,-68.015,66.263,-68.141,65.69,-67.09,65.108,-65.732,64.648,-65.32,64.383,-64.669,63.393,-65.014,62.674,-66.275,62.945,-68.783,63.746,-67.37,62.884,-66.328,62.28,-66.166,61.931,-68.877,62.33,-71.023,62.911,-72.235,63.398,-71.886,63.68,-73.378,64.194,-74.834,64.679,-74.819,64.389,-77.71,64.23,-78.556,64.573,-77.897,65.309,-76.018,65.327,-73.96,65.455,-74.294,65.812,-73.945,66.311,-72.651,67.285,-72.926,67.727,-73.312,68.069,-74.843,68.555,-76.869,68.895,-76.229,69.148,-77.287,69.77,-78.169,69.826,-78.957,70.167,-79.492,69.872,-81.305,69.743,-84.945,69.967,-87.06,70.26,-88.682,70.411,-89.513,70.762,-88.468,71.218,-89.888,71.223,-90.205,72.235,-89.437,73.129,-88.408,73.538,-85.826,73.804,-86.562,73.157,-85.774,72.534,-84.85,73.34,-82.316,73.751,-80.6,72.717,-80.749,72.062,-78.771,72.352],[-94.504,74.135,-92.42,74.1,-90.51,73.857,-92.004,72.966,-93.196,72.772,-94.269,72.025,-95.41,72.062,-96.034,72.94,-96.018,73.437,-95.496,73.862,-94.504,74.135],[-122.855,76.117,-122.855,76.117,-121.158,76.865,-119.104,77.512,-117.57,77.498,-116.199,77.645,-116.336,76.877,-117.106,76.53,-118.04,76.481,-119.899,76.053,-121.5,75.9,-122.855,76.117],[-132.71,54.04,-131.75,54.12,-132.049,52.985,-131.179,52.18,-131.578,52.182,-132.18,52.64,-132.55,53.1,-133.055,53.411,-133.24,53.851,-133.18,54.17,-132.71,54.04],[-105.492,79.302,-103.529,79.165,-100.825,78.8,-100.06,78.325,-99.671,77.908,-101.304,78.019,-102.95,78.343,-105.176,78.38,-104.21,78.677,-105.42,78.918,-105.492,79.302],[-123.51,48.51,-124.013,48.371,-125.655,48.825,-125.955,49.18,-126.85,49.53,-127.03,49.815,-128.059,49.995,-128.445,50.539,-128.358,50.771,-127.309,50.553,-126.695,50.401,-125.755,50.295,-125.415,49.95,-124.921,49.475,-123.923,49.062,-123.51,48.51],[-121.538,74.449,-120.11,74.241,-117.556,74.186,-116.584,73.896,-115.511,73.475,-116.768,73.223,-119.22,72.52,-120.46,71.82,-120.46,71.384,-123.092,70.902,-123.62,71.34,-125.929,71.869,-125.5,72.292,-124.807,73.023,-123.94,73.68,-124.918,74.293,-121.538,74.449],[-107.819,75.846,-106.929,76.013,-105.881,75.969,-105.705,75.48,-106.313,75.005,-109.7,74.85,-112.223,74.417,-113.744,74.394,-113.871,74.72,-111.794,75.162,-116.312,75.043,-117.71,75.222,-116.346,76.199,-115.405,76.479,-112.591,76.141,-110.814,75.549,-109.067,75.473,-110.497,76.43,-109.581,76.794,-108.549,76.678,-108.211,76.202,-107.819,75.846],[-106.523,73.076,-105.402,72.673,-104.775,71.698,-104.465,70.993,-102.785,70.498,-100.981,70.024,-101.089,69.584,-102.731,69.504,-102.093,69.12,-102.43,68.753,-104.24,68.91,-105.96,69.18,-107.123,69.119,-109,68.78,-111.534,68.63,-113.313,68.536,-113.855,69.007,-115.22,69.28,-116.108,69.168,-117.34,69.96,-116.675,70.067,-115.131,70.237,-113.721,70.192,-112.416,70.366,-114.35,70.6,-116.487,70.52,-117.905,70.541,-118.432,70.909,-116.113,71.309,-117.656,71.295,-119.402,71.559,-118.563,72.308,-117.866,72.706,-115.189,73.315,-114.167,73.121,-114.666,72.653,-112.441,72.955,-111.05,72.45,-109.92,72.961,-109.007,72.633,-108.188,71.651,-107.686,72.065,-108.396,73.09,-107.516,73.236,-106.523,73.076],[-100.438,72.706,-101.54,73.36,-100.356,73.844,-99.164,73.633,-97.38,73.76,-97.12,73.47,-98.054,72.991,-96.54,72.56,-96.72,71.66,-98.36,71.273,-99.323,71.356,-100.015,71.738,-102.5,72.51,-102.48,72.83,-100.438,72.706],[-106.6,73.6,-105.26,73.64,-104.5,73.42,-105.38,72.76,-106.94,73.46,-106.6,73.6],[-98.5,76.72,-97.736,76.257,-97.704,75.743,-98.16,75,-99.809,74.897,-100.884,75.057,-100.863,75.641,-102.502,75.564,-102.566,76.337,-101.49,76.305,-99.983,76.646,-98.577,76.589,-98.5,76.72],[-96.016,80.602,-95.323,80.907,-94.298,80.977,-94.735,81.206,-92.41,81.257,-91.133,80.723,-89.45,80.509,-87.81,80.32,-87.02,79.66,-85.814,79.337,-87.188,79.039,-89.035,78.287,-90.804,78.215,-92.877,78.343,-93.951,78.751,-93.936,79.114,-93.145,79.38,-94.974,79.372,-96.076,79.705,-96.71,80.158,-96.016,80.602],[-91.587,81.894,-90.1,82.085,-88.932,82.118,-86.97,82.28,-85.5,82.652,-84.26,82.6,-83.18,82.32,-82.42,82.86,-81.1,83.02,-79.307,83.131,-76.25,83.172,-75.719,83.064,-72.832,83.233,-70.666,83.17,-68.5,83.106,-65.827,83.028,-63.68,82.9,-61.85,82.629,-61.894,82.362,-64.334,81.928,-66.753,81.725,-67.658,81.501,-65.48,81.507,-67.84,80.9,-69.47,80.617,-71.18,79.8,-73.243,79.634,-73.88,79.43,-76.908,79.323,-75.529,79.198,-76.22,79.019,-75.393,78.526,-76.344,78.183,-77.889,77.9,-78.363,77.509,-79.76,77.21,-79.62,76.983,-77.911,77.022,-77.889,76.778,-80.561,76.178,-83.174,76.454,-86.112,76.299,-87.6,76.42,-89.491,76.472,-89.616,76.952,-87.767,77.178,-88.26,77.9,-87.65,77.97,-84.976,77.539,-86.34,78.18,-87.962,78.372,-87.152,78.759,-85.379,78.997,-85.095,79.345,-86.507,79.736,-86.932,80.251,-84.198,80.208,-83.409,80.1,-81.848,80.464,-84.1,80.58,-87.599,80.516,-89.367,80.856,-90.2,81.26,-91.368,81.553,-91.587,81.894],[-75.216,67.444,-75.866,67.149,-76.987,67.099,-77.236,67.588,-76.812,68.149,-75.895,68.287,-75.115,68.01,-75.103,67.582,-75.216,67.444],[-96.257,69.49,-95.648,69.108,-96.27,68.757,-97.617,69.06,-98.432,68.951,-99.797,69.4,-98.917,69.71,-98.218,70.144,-97.157,69.86,-96.557,69.68,-96.257,69.49],[-64.519,49.873,-64.173,49.957,-62.858,49.706,-61.836,49.289,-61.806,49.105,-62.293,49.087,-63.589,49.401,-64.519,49.873],[-64.015,47.036,-63.664,46.55,-62.939,46.416,-62.012,46.443,-62.504,46.033,-62.874,45.968,-64.143,46.393,-64.393,46.727,-64.015,47.036]]],["美国",[[-122.84,49,-120,49,-117.031,49,-116.048,49,-113,49,-110.05,49,-107.05,49,-104.048,49.0,-100.65,49,-97.229,49.001,-95.159,49,-95.156,49.384,-94.818,49.389,-94.64,48.84,-94.329,48.671,-93.631,48.609,-92.61,48.45,-91.64,48.14,-90.83,48.27,-89.6,48.01,-89.273,48.02,-88.378,48.303,-87.44,47.94,-86.462,47.553,-85.652,47.22,-84.876,46.9,-84.779,46.637,-84.544,46.539,-84.605,46.44,-84.337,46.409,-84.142,46.512,-84.092,46.275,-83.891,46.117,-83.616,46.117,-83.47,45.995,-83.593,45.817,-82.551,45.348,-82.338,44.44,-82.138,43.571,-82.43,42.98,-82.9,42.43,-83.12,42.08,-83.142,41.976,-83.03,41.833,-82.69,41.675,-82.439,41.675,-81.278,42.209,-80.247,42.366,-78.939,42.864,-78.92,42.965,-79.01,43.27,-79.172,43.466,-78.72,43.625,-77.738,43.629,-76.82,43.629,-76.5,44.018,-76.375,44.096,-75.318,44.816,-74.867,45.0,-73.348,45.007,-71.505,45.008,-71.405,45.255,-71.085,45.305,-70.66,45.46,-70.305,45.915,-70.0,46.693,-69.237,47.448,-68.905,47.185,-68.234,47.355,-67.79,47.066,-67.791,45.703,-67.137,45.138,-66.965,44.81,-68.033,44.325,-69.06,43.98,-70.116,43.684,-70.645,43.09,-70.815,42.865,-70.825,42.335,-70.495,41.805,-70.08,41.78,-70.185,42.145,-69.885,41.923,-69.965,41.637,-70.64,41.475,-71.12,41.494,-71.86,41.32,-72.295,41.27,-72.876,41.221,-73.71,40.931,-72.241,41.119,-71.945,40.93,-73.345,40.63,-73.982,40.628,-73.952,40.751,-74.257,40.474,-73.962,40.428,-74.178,39.709,-74.906,38.94,-74.98,39.196,-75.2,39.248,-75.528,39.498,-75.32,38.96,-75.072,38.782,-75.057,38.404,-75.377,38.016,-75.94,37.217,-76.031,37.257,-75.722,37.937,-76.233,38.319,-76.35,39.15,-76.543,38.718,-76.329,38.083,-76.99,38.24,-76.302,37.918,-76.259,36.966,-75.972,36.897,-75.868,36.551,-75.727,35.551,-76.363,34.809,-77.398,34.512,-78.055,33.925,-78.554,33.861,-79.061,33.494,-79.204,33.158,-80.301,32.509,-80.865,32.033,-81.336,31.44,-81.49,30.73,-81.314,30.036,-80.98,29.18,-80.536,28.472,-80.53,28.04,-80.057,26.88,-80.088,26.206,-80.132,25.817,-80.381,25.206,-80.68,25.08,-81.172,25.201,-81.33,25.64,-81.71,25.87,-82.24,26.73,-82.705,27.495,-82.855,27.886,-82.65,28.55,-82.93,29.1,-83.71,29.937,-84.1,30.09,-85.109,29.636,-85.288,29.686,-85.773,30.153,-86.4,30.4,-87.53,30.274,-88.418,30.385,-89.18,30.316,-89.594,30.16,-89.414,29.894,-89.43,29.489,-89.218,29.291,-89.408,29.16,-89.779,29.307,-90.155,29.117,-90.88,29.149,-91.627,29.677,-92.499,29.552,-93.226,29.784,-93.848,29.714,-94.69,29.48,-95.6,28.739,-96.594,28.307,-97.14,27.83,-97.37,27.38,-97.38,26.69,-97.33,26.21,-97.14,25.87,-97.53,25.84,-98.24,26.06,-99.02,26.37,-99.3,26.84,-99.52,27.54,-100.11,28.11,-100.456,28.696,-100.958,29.381,-101.662,29.779,-102.48,29.76,-103.11,28.97,-103.94,29.27,-104.457,29.572,-104.706,30.122,-105.037,30.644,-105.632,31.084,-106.143,31.4,-106.508,31.755,-108.24,31.755,-108.242,31.342,-109.035,31.342,-111.024,31.335,-113.305,32.039,-114.815,32.525,-114.721,32.721,-115.991,32.612,-117.128,32.535,-117.296,33.046,-117.944,33.621,-118.411,33.741,-118.52,34.028,-119.081,34.078,-119.439,34.348,-120.368,34.447,-120.623,34.609,-120.744,35.157,-121.715,36.162,-122.547,37.552,-122.512,37.783,-122.953,38.114,-123.727,38.952,-123.865,39.767,-124.398,40.313,-124.179,41.142,-124.214,42.0,-124.533,42.766,-124.142,43.708,-124.021,44.616,-123.899,45.523,-124.08,46.865,-124.396,47.72,-124.687,48.184,-124.566,48.38,-123.12,48.04,-122.587,47.096,-122.34,47.36,-122.5,48.18,-122.84,49],[-155.402,20.08,-155.225,19.993,-155.062,19.859,-154.807,19.509,-154.831,19.453,-155.222,19.24,-155.542,19.083,-155.688,18.916,-155.937,19.059,-155.908,19.339,-156.073,19.703,-156.024,19.814,-155.85,19.977,-155.919,20.174,-155.861,20.267,-155.785,20.249,-155.402,20.08],[-155.996,20.764,-156.079,20.644,-156.414,20.572,-156.587,20.783,-156.702,20.864,-156.711,20.927,-156.613,21.012,-156.257,20.917,-155.996,20.764],[-156.758,21.177,-156.789,21.069,-157.325,21.098,-157.25,21.22,-156.758,21.177],[-158.025,21.717,-157.942,21.653,-157.653,21.322,-157.707,21.264,-157.779,21.277,-158.127,21.312,-158.254,21.539,-158.293,21.579,-158.025,21.717],[-159.366,22.215,-159.345,21.982,-159.464,21.883,-159.801,22.065,-159.749,22.138,-159.596,22.236,-159.366,22.215],[-166.468,60.384,-165.674,60.294,-165.579,59.91,-166.193,59.754,-166.848,59.941,-167.455,60.213,-166.468,60.384],[-153.229,57.969,-152.565,57.901,-152.141,57.591,-153.006,57.116,-154.005,56.735,-154.516,56.993,-154.671,57.461,-153.763,57.817,-153.229,57.969],[-140.986,69.712,-140.986,69.712,-140.993,66.0,-140.998,60.306,-140.013,60.277,-139.039,60,-138.341,59.562,-137.452,58.905,-136.48,59.464,-135.476,59.788,-134.945,59.271,-134.271,58.861,-133.356,58.41,-132.73,57.693,-131.708,56.552,-130.008,55.916,-129.98,55.285,-130.536,54.803,-130.536,54.803,-130.536,54.803,-131.086,55.179,-131.967,55.498,-132.25,56.37,-133.539,57.179,-134.078,58.123,-135.038,58.188,-136.628,58.212,-137.8,58.5,-139.868,59.538,-140.825,59.728,-142.574,60.084,-143.959,59.999,-145.926,60.459,-147.114,60.885,-148.224,60.673,-148.018,59.978,-148.571,59.914,-149.728,59.706,-150.608,59.368,-151.716,59.156,-151.859,59.745,-151.41,60.726,-150.347,61.034,-150.621,61.284,-151.896,60.727,-152.578,60.062,-154.019,59.35,-153.288,58.865,-154.232,58.146,-155.307,57.728,-156.308,57.423,-156.556,56.98,-158.117,56.464,-158.433,55.994,-159.603,55.567,-160.29,55.644,-161.223,55.365,-162.238,55.024,-163.069,54.69,-164.786,54.404,-164.942,54.572,-163.848,55.039,-162.87,55.348,-161.804,55.895,-160.564,56.008,-160.071,56.418,-158.684,57.017,-158.461,57.217,-157.723,57.57,-157.55,58.328,-157.042,58.919,-158.195,58.616,-158.517,58.788,-159.059,58.424,-159.712,58.931,-159.981,58.573,-160.355,59.071,-161.355,58.671,-161.969,58.672,-162.055,59.267,-161.874,59.634,-162.518,59.99,-163.818,59.798,-164.662,60.267,-165.346,60.507,-165.351,61.074,-166.121,61.5,-165.734,62.075,-164.919,62.633,-164.563,63.146,-163.753,63.219,-163.067,63.059,-162.261,63.542,-161.534,63.456,-160.773,63.766,-160.958,64.223,-161.518,64.403,-160.778,64.789,-161.392,64.777,-162.453,64.559,-162.758,64.339,-163.546,64.559,-164.961,64.447,-166.425,64.687,-166.845,65.089,-168.111,65.67,-166.705,66.088,-164.475,66.577,-163.653,66.577,-163.789,66.077,-161.678,66.116,-162.49,66.736,-163.72,67.116,-164.431,67.616,-165.39,68.043,-166.764,68.359,-166.205,68.883,-164.431,68.916,-163.169,69.371,-162.931,69.858,-161.909,70.333,-160.935,70.448,-159.039,70.892,-158.12,70.825,-156.581,71.358,-155.068,71.148,-154.344,70.696,-153.9,70.89,-152.21,70.83,-152.27,70.6,-150.74,70.43,-149.72,70.53,-147.613,70.214,-145.69,70.12,-144.92,69.99,-143.589,70.153,-142.073,69.852,-140.986,69.712,-140.986,69.712],[-171.732,63.783,-171.114,63.592,-170.491,63.695,-169.683,63.431,-168.689,63.298,-168.772,63.189,-169.529,62.977,-170.291,63.194,-170.671,63.376,-171.553,63.318,-171.791,63.406,-171.732,63.783]]],["哈萨克斯坦",[[87.36,49.215,86.599,48.549,85.768,48.456,85.72,47.453,85.164,47.001,83.18,47.33,82.459,45.54,81.947,45.317,79.966,44.918,80.866,43.18,80.18,42.92,80.26,42.35,79.644,42.497,79.142,42.856,77.658,42.961,76.0,42.988,75.637,42.878,74.213,43.298,73.645,43.091,73.49,42.501,71.845,42.845,71.186,42.704,70.962,42.266,70.389,42.081,69.07,41.384,68.632,40.669,68.26,40.662,67.986,41.136,66.714,41.168,66.511,41.988,66.023,41.995,66.098,42.998,64.901,43.728,63.186,43.65,62.013,43.504,61.058,44.406,60.24,44.784,58.69,45.5,58.503,45.587,55.929,44.996,55.968,41.309,55.455,41.26,54.755,42.044,54.079,42.324,52.944,42.116,52.502,41.783,52.446,42.027,52.692,42.444,52.501,42.792,51.342,43.133,50.891,44.031,50.339,44.284,50.306,44.61,51.279,44.515,51.317,45.246,52.167,45.408,53.041,45.259,53.221,46.235,53.043,46.853,52.042,46.805,51.192,47.049,50.034,46.609,49.101,46.399,48.593,46.561,48.695,47.076,48.057,47.744,47.315,47.716,46.466,48.394,47.044,49.152,46.752,49.356,47.549,50.455,48.578,49.875,48.702,50.605,50.767,51.693,52.329,51.719,54.533,51.026,55.717,50.622,56.778,51.044,58.363,51.064,59.642,50.545,59.933,50.842,61.337,50.799,61.588,51.273,59.968,51.96,60.927,52.448,60.74,52.72,61.7,52.98,60.978,53.665,61.437,54.006,65.179,54.354,65.667,54.601,68.169,54.97,69.068,55.385,70.865,55.17,71.18,54.133,72.224,54.377,73.509,54.036,73.426,53.49,74.385,53.547,76.891,54.491,76.525,54.177,77.801,53.404,80.036,50.865,80.568,51.388,81.946,50.812,83.383,51.069,83.935,50.889,84.416,50.311,85.116,50.117,85.541,49.693,86.829,49.827,87.36,49.215]]],["乌兹别克斯坦",[[55.968,41.309,55.929,44.996,58.503,45.587,58.69,45.5,60.24,44.784,61.058,44.406,62.013,43.504,63.186,43.65,64.901,43.728,66.098,42.998,66.023,41.995,66.511,41.988,66.714,41.168,67.986,41.136,68.26,40.662,68.632,40.669,69.07,41.384,70.389,42.081,70.962,42.266,71.259,42.168,70.42,41.52,71.158,41.144,71.87,41.393,73.055,40.866,71.775,40.146,71.014,40.244,70.601,40.219,70.458,40.496,70.667,40.96,69.329,40.728,69.012,40.086,68.536,39.533,67.701,39.58,67.442,39.14,68.176,38.902,68.392,38.157,67.83,37.145,67.076,37.356,66.519,37.363,66.546,37.975,65.216,38.403,64.17,38.892,63.518,39.363,62.374,40.054,61.883,41.085,61.547,41.266,60.466,41.22,60.083,41.425,59.976,42.223,58.629,42.752,57.787,42.171,56.932,41.826,57.096,41.322,55.968,41.309]]],["巴布亚新几内亚",[[141.0,-2.6,142.735,-3.289,144.584,-3.861,145.273,-4.374,145.83,-4.876,145.982,-5.466,147.648,-6.084,147.891,-6.614,146.971,-6.722,147.192,-7.388,148.085,-8.044,148.734,-9.105,149.307,-9.071,149.267,-9.514,150.039,-9.684,149.739,-9.873,150.802,-10.294,150.691,-10.583,150.028,-10.652,149.782,-10.393,148.923,-10.281,147.913,-10.13,147.135,-9.492,146.568,-8.943,146.048,-8.067,144.744,-7.63,143.897,-7.915,143.286,-8.245,143.414,-8.983,142.628,-9.327,142.068,-9.16,141.034,-9.118,141.017,-5.859,141.0,-2.6],[152.64,-3.66,153.02,-3.98,153.14,-4.5,152.827,-4.766,152.639,-4.176,152.406,-3.79,151.953,-3.462,151.384,-3.035,150.662,-2.741,150.94,-2.5,151.48,-2.78,151.82,-3.0,152.24,-3.24,152.64,-3.66],[151.301,-5.841,150.754,-6.084,150.241,-6.318,149.71,-6.317,148.89,-6.026,148.319,-5.747,148.402,-5.438,149.298,-5.584,149.846,-5.506,149.996,-5.026,150.14,-5.001,150.237,-5.532,150.807,-5.456,151.09,-5.114,151.648,-4.757,151.538,-4.168,152.137,-4.149,152.339,-4.313,152.319,-4.868,151.983,-5.478,151.459,-5.56,151.301,-5.841],[154.76,-5.34,155.063,-5.567,155.548,-6.201,156.02,-6.54,155.88,-6.82,155.6,-6.92,155.167,-6.536,154.729,-5.901,154.514,-5.139,154.653,-5.042,154.76,-5.34]]],["印度尼西亚",[[141.0,-2.6,141.017,-5.859,141.034,-9.118,140.143,-8.297,139.128,-8.096,138.881,-8.381,137.614,-8.412,138.039,-7.598,138.669,-7.32,138.408,-6.233,137.928,-5.393,135.989,-4.547,135.165,-4.463,133.663,-3.539,133.368,-4.025,132.984,-4.113,132.757,-3.746,132.754,-3.312,131.99,-2.821,133.067,-2.46,133.78,-2.48,133.696,-2.215,132.232,-2.213,131.836,-1.617,130.943,-1.433,130.52,-0.938,131.868,-0.695,132.38,-0.37,133.986,-0.78,134.143,-1.152,134.423,-2.769,135.458,-3.368,136.293,-2.307,137.441,-1.704,138.33,-1.703,139.185,-2.051,139.927,-2.409,141.0,-2.6],[124.969,-8.893,125.07,-9.09,125.089,-9.393,124.436,-10.14,123.58,-10.36,123.46,-10.24,123.55,-9.9,123.98,-9.29,124.969,-8.893],[134.21,-6.895,134.113,-6.142,134.29,-5.783,134.5,-5.445,134.727,-5.738,134.725,-6.214,134.21,-6.895],[117.882,4.138,117.313,3.234,118.048,2.288,117.876,1.828,118.997,0.902,117.812,0.784,117.478,0.102,117.522,-0.804,116.56,-1.488,116.534,-2.484,116.148,-4.013,116.001,-3.657,114.865,-4.107,114.469,-3.496,113.756,-3.439,113.257,-3.119,112.068,-3.478,111.703,-2.994,111.048,-3.049,110.224,-2.934,110.071,-1.593,109.572,-1.315,109.092,-0.46,108.953,0.415,109.069,1.342,109.663,2.006,109.83,1.338,110.514,0.773,111.159,0.976,111.798,0.904,112.38,1.41,112.86,1.498,113.806,1.218,114.621,1.431,115.134,2.821,115.519,3.169,115.866,4.307,117.015,4.306,117.882,4.138],[129.371,-2.802,130.471,-3.094,130.835,-3.858,129.991,-3.446,129.155,-3.363,128.591,-3.429,138.899,-3.393,128.136,-2.844,129.371,-2.802],[126.875,-3.791,126.184,-3.607,125.989,-3.177,127.001,-3.129,127.249,-3.459,126.875,-3.791],[127.932,2.175,128.004,1.629,128.595,1.541,128.688,1.132,128.636,0.258,128.12,0.356,127.968,-0.252,128.38,-0.78,128.1,-0.9,127.696,-0.267,127.399,1.012,127.601,1.811,127.932,2.175],[122.928,0.875,124.078,0.917,125.066,1.643,125.241,1.42,124.437,0.428,123.686,0.236,122.723,0.431,121.057,0.381,120.183,0.237,120.041,-0.52,120.936,-1.409,121.476,-0.956,123.341,-0.616,123.258,-1.076,122.823,-0.931,122.389,-1.517,121.508,-1.904,122.455,-3.186,122.272,-3.53,123.171,-4.684,123.162,-5.341,122.629,-5.635,122.236,-5.283,122.72,-4.464,121.738,-4.851,121.489,-4.575,121.619,-4.188,120.898,-3.602,120.972,-2.628,120.305,-2.932,120.39,-4.098,120.431,-5.528,119.797,-5.673,119.367,-5.38,119.654,-4.459,119.499,-3.494,119.078,-3.487,118.768,-2.802,119.181,-2.147,119.323,-1.353,119.826,0.154,120.036,0.566,120.886,1.309,121.667,1.014,122.928,0.875],[120.295,-10.259,118.968,-9.558,119.9,-9.361,120.426,-9.666,120.776,-9.97,120.716,-10.24,120.295,-10.259],[121.342,-8.537,122.007,-8.461,122.904,-8.094,122.757,-8.65,121.254,-8.934,119.924,-8.81,119.921,-8.445,120.715,-8.237,121.342,-8.537],[118.261,-8.362,118.878,-8.281,119.127,-8.706,117.97,-8.907,117.278,-9.041,116.74,-9.033,117.084,-8.457,117.632,-8.449,117.9,-8.096,118.261,-8.362],[108.487,-6.422,108.623,-6.778,110.539,-6.877,110.76,-6.465,112.615,-6.946,112.979,-7.594,114.479,-7.777,115.706,-8.371,114.565,-8.752,113.465,-8.349,112.56,-8.376,111.522,-8.302,110.586,-8.123,109.428,-7.741,108.694,-7.642,108.278,-7.767,106.454,-7.355,106.281,-6.925,105.365,-6.851,106.052,-5.896,107.265,-5.955,108.072,-6.346,108.487,-6.422],[104.37,-1.085,104.539,-1.782,104.888,-2.34,105.622,-2.429,106.109,-3.062,105.857,-4.306,105.818,-5.852,104.71,-5.873,103.868,-5.037,102.584,-4.22,102.156,-3.614,101.399,-2.8,100.903,-2.05,100.142,-0.65,99.264,0.183,98.97,1.043,98.601,1.824,97.7,2.453,97.177,3.309,96.424,3.869,95.381,4.971,95.293,5.48,95.937,5.44,97.485,5.246,98.369,4.268,99.143,3.59,99.694,3.174,100.641,2.099,101.658,2.084,102.498,1.399,103.077,0.561,103.838,0.105,103.438,-0.712,104.011,-1.059,104.37,-1.085]]],["阿根廷",[[-68.634,-52.636,-68.25,-53.1,-67.75,-53.85,-66.45,-54.45,-65.05,-54.7,-65.5,-55.2,-66.45,-55.25,-66.96,-54.897,-67.562,-54.87,-68.633,-54.87,-68.634,-52.636],[-57.625,-30.216,-57.875,-31.017,-58.142,-32.045,-58.133,-33.041,-58.35,-33.263,-58.427,-33.909,-58.495,-34.431,-57.226,-35.288,-57.362,-35.977,-56.737,-36.413,-56.788,-36.902,-57.749,-38.184,-59.232,-38.72,-61.237,-38.928,-62.336,-38.828,-62.126,-39.424,-62.331,-40.173,-62.146,-40.677,-62.746,-41.029,-63.77,-41.167,-64.732,-40.803,-65.118,-41.064,-64.979,-42.058,-64.303,-42.359,-63.756,-42.044,-63.458,-42.563,-64.379,-42.874,-65.182,-43.495,-65.329,-44.501,-65.565,-45.037,-66.51,-45.04,-67.294,-45.552,-67.581,-46.302,-66.597,-47.034,-65.641,-47.236,-65.985,-48.133,-67.166,-48.697,-67.816,-49.87,-68.729,-50.264,-69.139,-50.733,-68.816,-51.771,-68.15,-52.35,-68.572,-52.299,-69.498,-52.143,-71.915,-52.009,-72.329,-51.426,-72.31,-50.677,-72.976,-50.741,-73.328,-50.379,-73.415,-49.318,-72.648,-48.879,-72.331,-48.244,-72.447,-47.739,-71.917,-46.885,-71.552,-45.561,-71.659,-44.974,-71.223,-44.784,-71.33,-44.408,-71.794,-44.207,-71.464,-43.788,-71.915,-43.409,-72.149,-42.255,-71.747,-42.051,-71.916,-40.832,-71.681,-39.808,-71.414,-38.916,-70.815,-38.553,-71.119,-37.577,-71.122,-36.658,-70.365,-36.005,-70.388,-35.17,-69.817,-34.194,-69.815,-33.274,-70.074,-33.091,-70.535,-31.365,-69.919,-30.336,-70.014,-29.368,-69.656,-28.459,-69.001,-27.521,-68.296,-26.899,-68.595,-26.507,-68.386,-26.185,-68.418,-24.519,-67.328,-24.025,-66.985,-22.986,-67.107,-22.736,-66.273,-21.832,-64.965,-22.076,-64.377,-22.798,-63.987,-21.994,-62.846,-22.035,-62.685,-22.249,-60.847,-23.881,-60.029,-24.033,-58.807,-24.771,-57.777,-25.162,-57.634,-25.604,-58.618,-27.124,-57.61,-27.396,-56.487,-27.548,-55.696,-27.388,-54.789,-26.622,-54.625,-25.739,-54.13,-25.548,-53.628,-26.125,-53.649,-26.923,-54.491,-27.475,-55.162,-27.882,-56.291,-28.853,-57.625,-30.216]]],["智利",[[-68.634,-52.636,-68.633,-54.87,-67.562,-54.87,-66.96,-54.897,-67.291,-55.301,-68.149,-55.612,-68.64,-55.58,-69.232,-55.499,-69.958,-55.198,-71.006,-55.054,-72.264,-54.495,-73.285,-53.958,-74.663,-52.837,-73.838,-53.047,-72.434,-53.715,-71.108,-54.074,-70.592,-53.616,-70.267,-52.931,-69.346,-52.518,-68.634,-52.636],[-69.59,-17.58,-69.1,-18.26,-68.967,-18.982,-68.442,-19.405,-68.757,-20.373,-68.22,-21.494,-67.828,-22.873,-67.107,-22.736,-66.985,-22.986,-67.328,-24.025,-68.418,-24.519,-68.386,-26.185,-68.595,-26.507,-68.296,-26.899,-69.001,-27.521,-69.656,-28.459,-70.014,-29.368,-69.919,-30.336,-70.535,-31.365,-70.074,-33.091,-69.815,-33.274,-69.817,-34.194,-70.388,-35.17,-70.365,-36.005,-71.122,-36.658,-71.119,-37.577,-70.815,-38.553,-71.414,-38.916,-71.681,-39.808,-71.916,-40.832,-71.747,-42.051,-72.149,-42.255,-71.915,-43.409,-71.464,-43.788,-71.794,-44.207,-71.33,-44.408,-71.223,-44.784,-71.659,-44.974,-71.552,-45.561,-71.917,-46.885,-72.447,-47.739,-72.331,-48.244,-72.648,-48.879,-73.415,-49.318,-73.328,-50.379,-72.976,-50.741,-72.31,-50.677,-72.329,-51.426,-71.915,-52.009,-69.498,-52.143,-68.572,-52.299,-69.461,-52.292,-69.943,-52.538,-70.845,-52.899,-71.006,-53.833,-71.43,-53.856,-72.558,-53.531,-73.703,-52.835,-73.703,-52.835,-74.947,-52.263,-75.26,-51.629,-74.977,-51.043,-75.48,-50.378,-75.608,-48.674,-75.183,-47.712,-74.127,-46.939,-75.644,-46.648,-74.692,-45.764,-74.352,-44.103,-73.24,-44.455,-72.718,-42.383,-73.389,-42.118,-73.701,-43.366,-74.332,-43.225,-74.018,-41.795,-73.677,-39.942,-73.218,-39.259,-73.506,-38.283,-73.588,-37.156,-73.167,-37.124,-72.553,-35.509,-71.862,-33.909,-71.438,-32.419,-71.669,-30.921,-71.37,-30.096,-71.49,-28.861,-70.905,-27.64,-70.725,-25.706,-70.404,-23.629,-70.091,-21.393,-70.164,-19.756,-70.373,-18.348,-69.858,-18.093,-69.59,-17.58]]],["CD",[[29.34,-4.5,29.52,-5.42,29.42,-5.94,29.62,-6.52,30.2,-7.08,30.74,-8.34,30.74,-8.34,30.346,-8.238,29.003,-8.407,28.735,-8.527,28.45,-9.165,28.674,-9.606,28.496,-10.79,28.372,-11.794,28.642,-11.972,29.342,-12.361,29.616,-12.179,29.7,-13.257,28.934,-13.249,28.524,-12.699,28.155,-12.272,27.389,-12.133,27.164,-11.609,26.553,-11.924,25.752,-11.785,25.418,-11.331,24.783,-11.239,24.315,-11.263,24.257,-10.952,23.912,-10.927,23.457,-10.868,22.837,-11.018,22.403,-10.993,22.155,-11.085,22.209,-9.895,21.875,-9.524,21.802,-8.909,21.949,-8.306,21.746,-7.92,21.728,-7.291,20.515,-7.3,20.602,-6.939,20.092,-6.943,20.038,-7.116,19.418,-7.155,19.167,-7.738,19.017,-7.988,18.464,-7.847,18.134,-7.988,17.473,-8.069,17.09,-7.546,16.86,-7.222,16.573,-6.623,16.327,-5.877,13.376,-5.864,13.025,-5.984,12.735,-5.966,12.322,-6.1,12.182,-5.79,12.437,-5.684,12.468,-5.248,12.632,-4.991,12.996,-4.781,13.258,-4.883,13.6,-4.5,14.145,-4.51,14.209,-4.793,14.583,-4.97,15.171,-4.344,15.754,-3.855,16.006,-3.535,15.973,-2.712,16.407,-1.741,16.865,-1.226,17.524,-0.744,17.639,-0.425,17.664,-0.058,17.827,0.289,17.774,0.856,17.899,1.742,18.094,2.366,18.394,2.9,18.453,3.504,18.543,4.202,18.932,4.71,19.468,5.032,20.291,4.692,20.928,4.323,21.659,4.224,22.405,4.029,22.704,4.633,22.841,4.71,23.297,4.61,24.411,5.109,24.805,4.897,25.129,4.927,25.279,5.17,25.65,5.256,26.403,5.151,27.044,5.128,27.374,5.234,27.98,4.408,28.429,4.287,28.697,4.455,29.159,4.389,29.716,4.601,29.953,4.174,30.834,3.509,30.834,3.509,30.773,2.34,31.174,2.204,30.853,1.849,30.469,1.584,30.086,1.062,29.876,0.597,29.82,-0.205,29.588,-0.587,29.579,-1.341,29.292,-1.62,29.255,-2.215,29.117,-2.292,29.025,-2.839,29.276,-3.294,29.34,-4.5]]],["索马里",[[41.585,-1.683,40.993,-0.858,40.981,2.785,41.855,3.919,42.129,4.234,42.77,4.253,43.661,4.958,44.964,5.002,47.789,8.003,48.487,8.838,48.938,9.452,48.938,9.973,48.938,10.982,48.942,11.394,48.948,11.411,48.948,11.411,49.268,11.43,49.729,11.579,50.259,11.68,50.732,12.022,51.111,12.025,51.134,11.748,51.042,11.167,51.045,10.641,50.834,10.28,50.552,9.199,50.071,8.082,49.453,6.805,48.595,5.339,47.741,4.219,46.565,2.855,45.564,2.046,44.068,1.053,43.136,0.292,42.042,-0.919,41.811,-1.446,41.585,-1.683]]],["肯尼亚",[[39.202,-4.677,37.767,-3.677,37.699,-3.097,34.073,-1.06,33.904,-0.95,33.894,0.11,34.18,0.515,34.672,1.177,35.036,1.906,34.596,3.054,34.479,3.556,34.005,4.25,34.62,4.847,35.298,5.506,35.817,5.338,35.817,4.777,36.159,4.448,36.855,4.448,38.121,3.599,38.437,3.589,38.671,3.616,38.893,3.501,39.559,3.422,39.855,3.839,40.768,4.257,41.172,3.919,41.855,3.919,40.981,2.785,40.993,-0.858,41.585,-1.683,40.885,-2.083,40.638,-2.5,40.263,-2.573,40.121,-3.278,39.8,-3.681,39.605,-4.347,39.202,-4.677]]],["苏丹",[[24.567,8.229,23.806,8.666,23.459,8.954,23.395,9.265,23.557,9.681,23.554,10.089,22.978,10.714,22.864,11.142,22.876,11.385,22.509,11.679,22.498,12.26,22.288,12.646,21.937,12.588,22.038,12.955,22.297,13.372,22.183,13.786,22.512,14.093,22.304,14.327,22.568,14.944,23.025,15.681,23.887,15.611,23.838,19.58,23.85,20,25,20.003,25,22,29.02,22,32.9,22,36.866,22,37.189,21.019,36.969,20.837,37.115,19.808,37.482,18.614,37.863,18.368,38.41,17.998,37.904,17.428,37.167,17.263,36.853,16.957,36.754,16.292,36.323,14.822,36.43,14.422,36.27,13.563,35.864,12.578,35.26,12.083,34.832,11.319,34.731,10.91,34.257,10.63,33.962,9.584,33.975,8.685,33.963,9.464,33.825,9.484,33.842,9.982,33.722,10.325,33.207,10.72,33.087,11.441,33.207,12.179,32.743,12.248,32.675,12.025,32.074,11.973,32.314,11.681,32.4,11.081,31.851,10.531,31.353,9.81,30.838,9.707,29.997,10.291,29.619,10.085,29.516,9.793,29.001,9.604,28.967,9.398,27.971,9.398,27.834,9.604,27.113,9.639,26.752,9.467,26.477,9.553,25.962,10.136,25.791,10.411,25.07,10.274,24.795,9.81,24.537,8.918,24.194,8.729,23.887,8.62,24.567,8.229]]],["乍得",[[23.838,19.58,23.887,15.611,23.025,15.681,22.568,14.944,22.304,14.327,22.512,14.093,22.183,13.786,22.297,13.372,22.038,12.955,21.937,12.588,22.288,12.646,22.498,12.26,22.509,11.679,22.876,11.385,22.864,11.142,22.231,10.972,21.724,10.567,21.001,9.476,20.06,9.013,19.094,9.075,18.812,8.983,18.911,8.631,18.39,8.281,17.965,7.891,16.706,7.508,16.456,7.735,16.291,7.754,16.106,7.497,15.279,7.422,15.436,7.693,15.121,8.382,14.98,8.796,14.544,8.966,13.954,9.549,14.171,10.021,14.627,9.921,14.909,9.992,15.468,9.982,14.924,10.891,14.96,11.556,14.893,12.219,14.496,12.859,14.596,13.33,13.954,13.353,13.957,13.997,13.54,14.367,13.972,15.684,15.248,16.627,15.3,17.928,15.686,19.957,15.903,20.388,15.487,20.73,15.471,21.048,15.097,21.309,14.851,22.863,15.861,23.41,19.849,21.495,23.838,19.58]]],["海地",[[-71.712,19.714,-71.625,19.17,-71.701,18.785,-71.945,18.617,-71.688,18.317,-71.708,18.045,-72.372,18.215,-72.844,18.146,-73.455,18.218,-73.922,18.031,-74.458,18.343,-74.37,18.665,-73.45,18.526,-72.695,18.446,-72.335,18.668,-72.792,19.102,-72.784,19.484,-73.415,19.64,-73.19,19.916,-72.58,19.872,-71.712,19.714]]],["DO",[[-71.708,18.045,-71.688,18.317,-71.945,18.617,-71.701,18.785,-71.625,19.17,-71.712,19.714,-71.587,19.885,-70.807,19.88,-70.214,19.623,-69.951,19.648,-69.769,19.293,-69.222,19.313,-69.254,19.015,-68.809,18.979,-68.318,18.612,-68.689,18.205,-69.165,18.423,-69.624,18.381,-69.953,18.428,-70.133,18.246,-70.517,18.184,-70.669,18.427,-71.0,18.283,-71.4,17.599,-71.658,17.758,-71.708,18.045]]],["俄罗斯",[[178.725,71.099,180,71.516,180,70.832,178.903,70.781,178.725,71.099],[49.101,46.399,48.645,45.806,47.676,45.641,46.682,44.609,47.591,43.66,47.493,42.987,48.584,41.809,48.584,41.809,47.987,41.406,47.816,41.151,47.373,41.22,46.686,41.827,46.405,41.861,45.776,42.092,45.47,42.503,44.538,42.712,43.931,42.555,43.756,42.741,42.394,43.22,40.922,43.382,40.077,43.553,39.955,43.435,38.68,44.28,37.539,44.657,36.675,45.245,37.403,45.405,38.233,46.241,37.674,46.637,39.148,47.045,39.121,47.263,38.224,47.102,38.255,47.546,38.771,47.826,39.738,47.899,39.896,48.232,39.675,48.784,40.081,49.307,40.069,49.601,38.595,49.926,38.011,49.916,37.393,50.384,36.626,50.226,35.356,50.577,35.378,50.774,35.022,51.208,34.225,51.256,34.142,51.566,34.392,51.769,33.753,52.335,32.716,52.238,32.412,52.289,32.159,52.061,31.786,52.102,31.786,52.102,31.54,52.742,31.305,53.074,31.498,53.167,32.305,53.133,32.694,53.351,32.406,53.618,31.731,53.794,31.791,53.975,31.384,54.157,30.758,54.812,30.972,55.082,30.874,55.551,29.896,55.789,29.372,55.67,29.23,55.918,28.177,56.169,27.855,56.759,27.77,57.244,27.288,57.475,27.717,57.792,27.42,58.725,28.132,59.301,27.981,59.475,27.981,59.475,29.118,60.028,28.07,60.504,28.07,60.504,30.211,61.78,31.14,62.358,31.516,62.868,30.036,63.553,30.445,64.204,29.544,64.949,30.218,65.806,29.055,66.944,29.977,67.698,28.446,68.365,28.592,69.065,29.4,69.157,31.101,69.558,31.101,69.558,32.133,69.906,33.775,69.301,36.514,69.063,40.292,67.932,41.06,67.457,41.126,66.792,40.016,66.266,38.383,66.0,33.919,66.76,33.184,66.633,34.815,65.9,34.879,65.436,34.944,64.414,36.231,64.109,37.013,63.85,37.142,64.335,36.54,64.764,37.176,65.143,39.593,64.521,40.436,64.764,39.763,65.497,42.093,66.476,43.016,66.419,43.95,66.069,44.532,66.756,43.698,67.352,44.188,67.951,43.453,68.571,46.25,68.25,46.821,67.69,45.555,67.567,45.562,67.01,46.349,66.668,47.894,66.885,48.139,67.522,50.228,67.999,53.717,68.857,54.472,68.808,53.486,68.201,54.726,68.097,55.443,68.439,57.317,68.466,58.802,68.881,59.941,68.278,61.078,68.941,60.03,69.52,60.55,69.85,63.504,69.547,64.888,69.235,68.512,68.092,69.181,68.616,68.164,69.144,68.135,69.356,66.93,69.455,67.26,69.929,66.725,70.709,66.695,71.029,68.54,71.934,69.196,72.843,69.94,73.04,72.588,72.776,72.796,72.22,71.848,71.409,72.47,71.09,72.792,70.391,72.565,69.021,73.668,68.408,73.239,67.74,71.28,66.32,72.423,66.173,72.821,66.533,73.921,66.789,74.187,67.284,75.052,67.76,74.469,68.329,74.936,68.989,73.842,69.071,73.602,69.628,74.4,70.632,73.101,71.447,74.891,72.121,74.659,72.832,75.158,72.855,75.684,72.301,75.289,71.336,76.359,71.153,75.903,71.874,77.577,72.267,79.652,72.32,81.5,71.75,80.611,72.583,80.511,73.648,82.25,73.85,84.655,73.806,86.822,73.937,86.01,74.46,87.167,75.116,88.316,75.144,90.26,75.64,92.901,75.773,93.234,76.047,95.86,76.14,96.678,75.915,98.923,76.447,100.76,76.43,101.035,76.862,101.991,77.288,104.352,77.698,106.067,77.374,104.705,77.127,106.97,76.974,107.24,76.48,108.154,76.723,111.077,76.71,113.332,76.222,114.134,75.848,113.885,75.328,112.779,75.032,110.151,74.477,109.4,74.18,110.64,74.04,112.119,73.788,113.02,73.977,113.53,73.335,113.969,73.595,115.568,73.753,118.776,73.588,119.02,73.12,123.201,72.971,123.258,73.735,125.38,73.56,126.976,73.565,128.591,73.039,129.052,72.399,128.46,71.98,129.716,71.193,131.289,70.787,132.254,71.836,133.858,71.386,135.562,71.655,137.498,71.348,138.234,71.628,139.87,71.488,139.148,72.416,140.468,72.849,149.5,72.2,150.351,71.606,152.969,70.842,157.007,71.031,158.998,70.867,159.83,70.453,159.709,69.722,160.941,69.437,162.279,69.642,164.052,69.668,165.94,69.472,167.836,69.583,169.578,68.694,170.817,69.014,170.008,69.653,170.453,70.097,173.644,69.817,175.724,69.877,178.6,69.4,180,68.964,180,64.98,179.993,64.974,178.707,64.535,177.411,64.608,178.313,64.076,178.908,63.252,179.37,62.983,179.486,62.569,179.228,62.304,177.364,62.522,174.569,61.769,173.68,61.653,172.15,60.95,170.698,60.336,170.331,59.882,168.9,60.574,166.295,59.789,165.84,60.16,164.877,59.732,163.539,59.869,163.217,59.211,162.017,58.243,162.053,57.839,163.192,57.615,163.058,56.159,162.13,56.122,161.701,55.286,162.117,54.855,160.369,54.344,160.022,53.203,158.531,52.959,158.231,51.943,156.79,51.011,156.42,51.7,155.992,53.159,155.434,55.381,155.914,56.768,156.758,57.365,156.81,57.832,158.364,58.056,160.151,59.315,161.872,60.343,163.67,61.141,164.474,62.551,163.258,62.466,162.658,61.642,160.121,60.544,159.302,61.774,156.721,61.434,154.218,59.758,155.044,59.145,152.812,58.884,151.266,58.781,151.338,59.504,149.784,59.656,148.545,59.164,145.487,59.336,142.198,59.04,138.958,57.088,135.126,54.73,136.702,54.604,137.193,53.977,138.165,53.755,138.805,54.255,139.902,54.19,141.345,53.09,141.379,52.239,140.597,51.24,140.513,50.046,140.062,48.447,138.555,47.0,138.22,46.308,136.862,45.144,135.515,43.989,134.869,43.398,133.537,42.811,132.906,42.798,132.278,43.285,130.936,42.553,130.78,42.22,130.78,42.22,130.78,42.22,130.78,42.22,130.64,42.395,130.64,42.395,130.634,42.903,131.145,42.93,131.289,44.112,131.025,44.968,131.883,45.321,133.097,45.144,133.77,46.117,134.112,47.212,134.501,47.578,135.026,48.478,133.374,48.183,132.507,47.789,130.987,47.79,130.582,48.73,129.398,49.441,127.657,49.76,127.287,50.74,126.939,51.354,126.564,51.784,125.946,52.793,125.068,53.161,123.571,53.459,122.246,53.432,121.003,53.251,120.177,52.754,120.726,52.516,120.738,51.964,120.182,51.644,119.279,50.583,119.288,50.143,117.879,49.511,116.679,49.889,115.486,49.805,114.962,50.14,114.362,50.248,112.898,49.544,111.581,49.378,110.662,49.13,109.402,49.293,108.475,49.283,107.868,49.794,106.889,50.274,105.887,50.406,104.622,50.275,103.677,50.09,102.256,50.511,102.065,51.26,100.889,51.517,99.982,51.634,98.861,52.047,97.826,51.011,98.232,50.422,97.26,49.726,95.814,49.977,94.816,50.013,94.148,50.481,93.104,50.495,92.235,50.802,90.714,50.332,88.806,49.471,87.751,49.297,87.36,49.215,86.829,49.827,85.541,49.693,85.116,50.117,84.416,50.311,83.935,50.889,83.383,51.069,81.946,50.812,80.568,51.388,80.036,50.865,77.801,53.404,76.525,54.177,76.891,54.491,74.385,53.547,73.426,53.49,73.509,54.036,72.224,54.377,71.18,54.133,70.865,55.17,69.068,55.385,68.169,54.97,65.667,54.601,65.179,54.354,61.437,54.006,60.978,53.665,61.7,52.98,60.74,52.72,60.927,52.448,59.968,51.96,61.588,51.273,61.337,50.799,59.933,50.842,59.642,50.545,58.363,51.064,56.778,51.044,55.717,50.622,54.533,51.026,52.329,51.719,50.767,51.693,48.702,50.605,48.578,49.875,47.549,50.455,46.752,49.356,47.044,49.152,46.466,48.394,47.315,47.716,48.057,47.744,48.695,47.076,48.593,46.561,49.101,46.399],[93.778,81.025,95.941,81.25,97.884,80.747,100.187,79.78,99.94,78.881,97.758,78.756,94.973,79.045,93.313,79.427,92.545,80.144,91.181,80.341,93.778,81.025],[102.838,79.281,105.372,78.713,105.075,78.307,99.438,77.921,101.265,79.234,102.086,79.346,102.838,79.281],[138.831,76.137,141.472,76.093,145.086,75.563,144.3,74.82,140.614,74.848,138.955,74.611,136.974,75.262,137.512,75.949,138.831,76.137],[148.222,75.346,150.732,75.084,149.576,74.689,147.977,74.778,146.119,75.173,146.358,75.497,148.222,75.346],[139.863,73.37,140.812,73.765,142.062,73.858,143.483,73.475,143.604,73.212,142.088,73.205,140.038,73.317,139.863,73.37],[44.847,80.59,46.799,80.772,48.318,80.784,48.523,80.515,49.097,80.754,50.04,80.919,51.523,80.7,51.136,80.547,49.794,80.415,48.894,80.34,48.755,80.175,47.586,80.01,46.503,80.247,47.072,80.559,44.847,80.59],[22.731,54.328,20.892,54.313,19.661,54.426,19.888,54.866,21.268,55.19,22.316,55.015,22.758,54.857,22.651,54.583,22.731,54.328],[53.508,73.75,55.902,74.627,55.632,75.081,57.869,75.609,61.17,76.252,64.498,76.439,66.211,76.81,68.157,76.94,68.852,76.545,68.181,76.234,64.637,75.738,61.584,75.261,58.477,74.309,56.987,73.333,55.419,72.371,55.623,71.541,57.536,70.72,56.945,70.633,53.677,70.763,53.412,71.207,51.602,71.475,51.456,72.015,52.478,72.229,52.444,72.775,54.428,73.628,53.508,73.75],[142.915,53.705,143.261,52.741,143.235,51.757,143.648,50.748,144.654,48.976,143.174,49.307,142.559,47.862,143.533,46.837,143.505,46.138,142.748,46.741,142.092,45.967,141.907,46.806,142.018,47.78,141.904,48.859,142.136,49.615,142.18,50.952,141.594,51.935,141.683,53.302,142.607,53.762,142.21,54.225,142.655,54.366,142.915,53.705],[-174.928,67.206,-175.014,66.584,-174.34,66.336,-174.572,67.062,-171.857,66.913,-169.9,65.977,-170.891,65.541,-172.53,65.438,-172.555,64.461,-172.955,64.253,-173.892,64.283,-174.654,64.631,-175.984,64.923,-176.207,65.357,-177.223,65.52,-178.36,65.391,-178.903,65.74,-178.686,66.112,-179.884,65.875,-179.433,65.404,-180,64.98,-180,68.964,-177.55,68.2,-174.928,67.206],[-178.694,70.893,-180,70.832,-180,71.516,-179.872,71.558,-179.024,71.556,-177.578,71.269,-177.664,71.133,-178.694,70.893],[33.436,45.972,33.699,46.22,34.41,46.005,34.732,45.966,34.862,45.768,35.013,45.738,35.021,45.651,35.51,45.41,36.53,45.47,36.335,45.113,35.24,44.94,33.883,44.361,33.326,44.565,33.547,45.035,32.454,45.327,32.631,45.519,33.588,45.852,33.436,45.972]]],["BS",[[-78.98,26.79,-78.51,26.87,-77.85,26.84,-77.82,26.58,-78.91,26.42,-78.98,26.79],[-77.79,27.04,-77,26.59,-77.173,25.879,-77.356,26.007,-77.34,26.53,-77.788,26.925,-77.79,27.04],[-78.191,25.21,-77.89,25.17,-77.54,24.34,-77.535,23.76,-77.78,23.71,-78.034,24.286,-78.408,24.576,-78.191,25.21]]],["FK",[[-61.2,-51.85,-60,-51.25,-59.15,-51.5,-58.55,-51.1,-57.75,-51.55,-58.05,-51.9,-59.4,-52.2,-59.85,-51.85,-60.7,-52.3,-61.2,-51.85]]],["ノルウェー",[[15.143,79.674,15.523,80.016,16.991,80.051,18.252,79.702,21.544,78.956,19.027,78.563,18.472,77.827,17.594,77.638,17.118,76.809,15.913,76.77,13.763,77.38,14.67,77.736,13.171,78.025,11.222,78.869,10.445,79.652,13.171,80.01,13.719,79.66,15.143,79.674],[31.101,69.558,29.4,69.157,28.592,69.065,29.016,69.766,27.732,70.164,26.18,69.825,25.689,69.092,24.736,68.65,23.662,68.891,22.356,68.842,21.245,69.37,20.646,69.106,20.025,69.065,19.879,68.407,17.994,68.567,17.729,68.011,16.769,68.014,16.109,67.302,15.108,66.194,13.556,64.787,13.92,64.445,13.572,64.049,12.58,64.066,11.931,63.128,11.992,61.8,12.631,61.294,12.3,60.118,11.468,59.432,11.027,58.856,10.357,59.47,8.382,58.313,7.049,58.079,5.666,58.588,5.308,59.663,4.992,61.971,5.913,62.614,8.553,63.454,10.528,64.486,12.358,65.88,14.761,67.811,16.436,68.563,19.184,69.817,21.378,70.255,23.024,70.202,24.547,71.03,26.37,70.986,28.166,71.185,31.293,70.454,30.005,70.186,31.101,69.558],[27.408,80.056,25.925,79.518,23.024,79.4,20.075,79.567,19.897,79.842,18.462,79.86,17.368,80.319,20.456,80.598,21.908,80.358,22.919,80.657,25.448,80.407,27.408,80.056],[24.724,77.854,22.49,77.445,20.726,77.677,21.416,77.935,20.812,78.255,22.884,78.455,23.281,78.08,24.724,77.854]]],["格陵兰",[[-46.764,82.628,-43.406,83.225,-39.898,83.18,-38.622,83.549,-35.088,83.645,-27.1,83.52,-20.845,82.727,-22.692,82.342,-26.518,82.298,-31.9,82.2,-31.396,82.022,-27.857,82.132,-24.844,81.787,-22.903,82.093,-22.072,81.734,-23.17,81.153,-20.624,81.525,-15.768,81.912,-12.77,81.719,-12.209,81.292,-16.285,80.58,-16.85,80.35,-20.046,80.177,-17.73,80.129,-18.9,79.4,-19.705,78.751,-19.674,77.639,-18.473,76.986,-20.035,76.944,-21.679,76.628,-19.834,76.098,-19.599,75.248,-20.668,75.156,-19.373,74.296,-21.594,74.224,-20.435,73.817,-20.762,73.464,-22.172,73.31,-23.566,73.307,-22.313,72.629,-22.3,72.184,-24.278,72.598,-24.793,72.33,-23.443,72.08,-22.133,71.469,-21.754,70.664,-23.536,70.471,-24.307,70.856,-25.543,71.431,-25.201,70.752,-26.363,70.226,-23.727,70.184,-22.349,70.129,-25.029,69.259,-27.747,68.47,-30.674,68.125,-31.777,68.121,-32.811,67.735,-34.202,66.68,-36.353,65.979,-37.044,65.938,-38.375,65.692,-39.812,65.458,-40.669,64.84,-40.683,64.139,-41.189,63.482,-42.819,62.682,-42.417,61.901,-42.866,61.074,-43.378,60.098,-44.788,60.037,-46.264,60.853,-48.263,60.858,-49.233,61.407,-49.9,62.383,-51.633,63.627,-52.14,64.278,-52.277,65.177,-53.662,66.1,-53.302,66.837,-53.969,67.189,-52.98,68.358,-51.475,68.73,-51.08,69.148,-50.871,69.929,-52.014,69.575,-52.558,69.426,-53.456,69.284,-54.683,69.61,-54.75,70.289,-54.359,70.821,-53.431,70.836,-51.39,70.57,-53.109,71.205,-54.004,71.547,-55,71.407,-55.835,71.654,-54.718,72.586,-55.326,72.959,-56.12,73.65,-57.324,74.71,-58.597,75.099,-58.585,75.517,-61.269,76.102,-63.392,76.175,-66.064,76.135,-68.504,76.061,-69.665,76.38,-71.403,77.009,-68.777,77.323,-66.764,77.376,-71.043,77.636,-73.297,78.044,-73.159,78.433,-69.373,78.914,-65.711,79.394,-65.324,79.758,-68.023,80.117,-67.151,80.516,-63.689,81.214,-62.234,81.321,-62.651,81.77,-60.282,82.034,-57.207,82.191,-54.134,82.2,-53.043,81.888,-50.391,82.439,-48.004,82.065,-46.6,81.986,-44.523,81.661,-46.901,82.2,-46.764,82.628]]],["TF",[[68.935,-48.625,69.58,-48.94,70.525,-49.065,70.56,-49.255,70.28,-49.71,68.745,-49.775,68.72,-49.242,68.868,-48.83,68.935,-48.625]]],["TL",[[124.969,-8.893,125.086,-8.657,125.947,-8.432,126.645,-8.398,126.957,-8.273,127.336,-8.397,126.968,-8.668,125.926,-9.106,125.089,-9.393,125.07,-9.09,124.969,-8.893]]],["南非",[[16.345,-28.577,16.824,-28.082,17.219,-28.356,17.387,-28.784,17.836,-28.856,18.465,-29.045,19.002,-28.972,19.895,-28.461,19.896,-24.768,20.166,-24.918,20.759,-25.868,20.666,-26.477,20.89,-26.829,21.606,-26.727,22.106,-26.28,22.58,-25.979,22.824,-25.5,23.312,-25.269,23.734,-25.39,24.211,-25.67,25.025,-25.72,25.665,-25.487,25.766,-25.175,25.942,-24.696,26.486,-24.616,26.786,-24.241,27.119,-23.574,28.017,-22.828,29.432,-22.091,29.839,-22.102,30.323,-22.272,30.66,-22.152,31.191,-22.252,31.67,-23.659,31.931,-24.369,31.752,-25.484,31.838,-25.843,31.333,-25.66,31.044,-25.731,30.95,-26.023,30.677,-26.398,30.686,-26.744,31.283,-27.286,31.868,-27.178,32.072,-26.734,32.83,-26.742,32.58,-27.47,32.462,-28.301,32.203,-28.752,31.521,-29.257,31.326,-29.402,30.902,-29.91,30.623,-30.424,30.056,-31.14,28.926,-32.172,28.22,-32.772,27.465,-33.227,26.419,-33.615,25.91,-33.667,25.781,-33.945,25.173,-33.797,24.678,-33.987,23.594,-33.794,22.988,-33.916,22.574,-33.864,21.543,-34.259,20.689,-34.417,20.071,-34.795,19.616,-34.819,19.193,-34.463,18.855,-34.444,18.425,-33.998,18.377,-34.137,18.244,-33.868,18.25,-33.281,17.925,-32.611,18.248,-32.429,18.222,-31.662,17.567,-30.726,17.064,-29.879,17.063,-29.876,16.345,-28.577]]],["莱索托",[[28.978,-28.956,29.325,-29.257,29.018,-29.744,28.848,-30.07,28.291,-30.226,28.107,-30.546,27.749,-30.645,26.999,-29.876,27.533,-29.243,28.074,-28.851,28.542,-28.648,28.978,-28.956]]],["墨西哥",[[-117.128,32.535,-115.991,32.612,-114.721,32.721,-114.815,32.525,-113.305,32.039,-111.024,31.335,-109.035,31.342,-108.242,31.342,-108.24,31.755,-106.508,31.755,-106.143,31.4,-105.632,31.084,-105.037,30.644,-104.706,30.122,-104.457,29.572,-103.94,29.27,-103.11,28.97,-102.48,29.76,-101.662,29.779,-100.958,29.381,-100.456,28.696,-100.11,28.11,-99.52,27.54,-99.3,26.84,-99.02,26.37,-98.24,26.06,-97.53,25.84,-97.14,25.87,-97.528,24.992,-97.703,24.272,-97.776,22.933,-97.872,22.444,-97.699,21.899,-97.389,21.411,-97.189,20.635,-96.526,19.891,-96.292,19.32,-95.901,18.828,-94.839,18.563,-94.426,18.144,-93.549,18.424,-92.786,18.525,-92.037,18.705,-91.408,18.876,-90.772,19.284,-90.534,19.867,-90.451,20.708,-90.279,21.0,-89.601,21.262,-88.544,21.494,-87.658,21.459,-87.052,21.544,-86.812,21.332,-86.846,20.85,-87.383,20.255,-87.621,19.647,-87.437,19.472,-87.587,19.04,-87.837,18.26,-88.091,18.517,-88.3,18.5,-88.49,18.487,-88.848,17.883,-89.03,18.002,-89.151,17.955,-89.143,17.808,-90.068,17.819,-91.002,17.818,-91.002,17.255,-91.454,17.252,-91.082,16.918,-90.712,16.687,-90.601,16.471,-90.439,16.41,-90.464,16.07,-91.748,16.067,-92.229,15.251,-92.087,15.065,-92.203,14.83,-92.228,14.539,-93.359,15.615,-93.875,15.94,-94.692,16.201,-95.25,16.128,-96.053,15.752,-96.557,15.654,-97.264,15.917,-98.013,16.107,-98.948,16.566,-99.697,16.706,-100.829,17.171,-101.666,17.649,-101.919,17.916,-102.478,17.976,-103.501,18.292,-103.918,18.749,-104.992,19.316,-105.493,19.947,-105.731,20.434,-105.398,20.532,-105.501,20.817,-105.271,21.076,-105.266,21.422,-105.603,21.871,-105.693,22.269,-106.029,22.774,-106.91,23.768,-107.915,24.549,-108.402,25.172,-109.26,25.581,-109.444,25.825,-109.292,26.443,-109.801,26.676,-110.392,27.162,-110.641,27.86,-111.179,27.941,-111.76,28.468,-112.228,28.954,-112.272,29.267,-112.81,30.021,-113.164,30.787,-113.149,31.171,-113.872,31.568,-114.206,31.524,-114.776,31.8,-114.937,31.393,-114.771,30.914,-114.674,30.163,-114.331,29.75,-113.589,29.062,-113.424,28.826,-113.272,28.755,-113.14,28.411,-112.962,28.425,-112.762,27.78,-112.458,27.526,-112.245,27.172,-111.616,26.663,-111.285,25.733,-110.988,25.295,-110.71,24.826,-110.655,24.299,-110.173,24.266,-109.772,23.811,-109.409,23.365,-109.433,23.186,-109.854,22.818,-110.031,22.823,-110.295,23.431,-110.95,24.001,-111.671,24.484,-112.182,24.738,-112.149,25.47,-112.301,26.012,-112.777,26.322,-113.465,26.768,-113.597,26.639,-113.849,26.9,-114.466,27.142,-115.055,27.723,-114.982,27.798,-114.57,27.741,-114.199,28.115,-114.162,28.566,-114.932,29.279,-115.519,29.556,-115.887,30.181,-116.258,30.836,-116.722,31.636,-117.128,32.535]]],["乌拉圭",[[-57.625,-30.216,-56.976,-30.11,-55.973,-30.883,-55.602,-30.854,-54.572,-31.495,-53.788,-32.047,-53.21,-32.728,-53.651,-33.202,-53.374,-33.768,-53.806,-34.397,-54.936,-34.953,-55.674,-34.753,-56.215,-34.86,-57.14,-34.43,-57.818,-34.463,-58.427,-33.909,-58.35,-33.263,-58.133,-33.041,-58.142,-32.045,-57.875,-31.017,-57.625,-30.216]]],["巴西",[[-53.374,-33.768,-53.651,-33.202,-53.21,-32.728,-53.788,-32.047,-54.572,-31.495,-55.602,-30.854,-55.973,-30.883,-56.976,-30.11,-57.625,-30.216,-56.291,-28.853,-55.162,-27.882,-54.491,-27.475,-53.649,-26.923,-53.628,-26.125,-54.13,-25.548,-54.625,-25.739,-54.429,-25.162,-54.293,-24.571,-54.293,-24.021,-54.653,-23.84,-55.028,-24.001,-55.401,-23.957,-55.518,-23.572,-55.611,-22.656,-55.798,-22.357,-56.473,-22.086,-56.882,-22.282,-57.937,-22.09,-57.871,-20.733,-58.166,-20.177,-57.854,-19.97,-57.95,-19.4,-57.676,-18.962,-57.498,-18.174,-57.735,-17.552,-58.281,-17.272,-58.388,-16.877,-58.241,-16.3,-60.158,-16.258,-60.543,-15.094,-60.251,-15.077,-60.264,-14.646,-60.459,-14.354,-60.503,-13.776,-61.084,-13.479,-61.713,-13.489,-62.127,-13.199,-62.803,-13.001,-63.196,-12.627,-64.316,-12.462,-65.402,-11.566,-65.322,-10.896,-65.445,-10.511,-65.338,-9.762,-66.647,-9.931,-67.174,-10.307,-68.048,-10.712,-68.271,-11.015,-68.786,-11.036,-69.53,-10.952,-70.094,-11.124,-70.549,-11.009,-70.482,-9.49,-71.302,-10.079,-72.185,-10.054,-72.563,-9.52,-73.227,-9.462,-73.015,-9.033,-73.571,-8.424,-73.987,-7.524,-73.723,-7.341,-73.724,-6.919,-73.12,-6.63,-73.22,-6.089,-72.965,-5.741,-72.892,-5.275,-71.748,-4.594,-70.929,-4.402,-70.795,-4.251,-69.894,-4.298,-69.444,-1.556,-69.42,-1.123,-69.577,-0.55,-70.021,-0.185,-70.016,0.541,-69.452,0.706,-69.252,0.603,-69.219,0.986,-69.805,1.089,-69.817,1.715,-67.869,1.692,-67.538,2.037,-67.26,1.72,-67.065,1.13,-66.876,1.253,-66.326,0.724,-65.548,0.789,-65.355,1.095,-64.611,1.329,-64.199,1.493,-64.083,1.916,-63.369,2.201,-63.423,2.411,-64.27,2.497,-64.409,3.127,-64.368,3.797,-64.816,4.056,-64.629,4.148,-63.888,4.021,-63.093,3.771,-62.805,4.007,-62.085,4.162,-60.967,4.536,-60.601,4.918,-60.734,5.2,-60.214,5.244,-59.981,5.014,-60.111,4.575,-59.767,4.424,-59.538,3.959,-59.815,3.606,-59.975,2.755,-59.719,2.25,-59.646,1.787,-59.031,1.318,-58.54,1.268,-58.429,1.464,-58.113,1.507,-57.661,1.683,-57.336,1.949,-56.783,1.864,-56.539,1.9,-55.996,1.818,-55.906,2.022,-56.073,2.221,-55.973,2.51,-55.57,2.422,-55.098,2.524,-54.525,2.312,-54.088,2.106,-53.779,2.377,-53.555,2.335,-53.418,2.053,-52.94,2.125,-52.556,2.505,-52.249,3.241,-51.658,4.156,-51.317,4.203,-51.07,3.65,-50.509,1.902,-49.974,1.736,-49.947,1.046,-50.699,0.223,-50.388,-0.078,-48.621,-0.235,-48.584,-1.238,-47.825,-0.582,-46.567,-0.941,-44.906,-1.552,-44.418,-2.138,-44.582,-2.691,-43.419,-2.383,-41.473,-2.912,-39.979,-2.873,-38.5,-3.701,-37.223,-4.821,-36.453,-5.109,-35.598,-5.15,-35.235,-5.465,-34.896,-6.738,-34.73,-7.343,-35.128,-8.996,-35.637,-9.649,-37.047,-11.041,-37.684,-12.171,-38.424,-13.038,-38.674,-13.058,-38.953,-13.793,-38.882,-15.667,-39.161,-17.208,-39.267,-17.868,-39.584,-18.262,-39.761,-19.599,-40.775,-20.905,-40.945,-21.937,-41.754,-22.371,-41.988,-22.97,-43.075,-22.968,-44.648,-23.352,-45.352,-23.797,-46.472,-24.089,-47.649,-24.885,-48.495,-25.877,-48.641,-26.624,-48.475,-27.176,-48.662,-28.186,-48.888,-28.674,-49.587,-29.224,-50.697,-30.984,-51.576,-31.778,-52.256,-32.245,-52.712,-33.197,-53.374,-33.768]]],["玻利维亚",[[-69.53,-10.952,-68.786,-11.036,-68.271,-11.015,-68.048,-10.712,-67.174,-10.307,-66.647,-9.931,-65.338,-9.762,-65.445,-10.511,-65.322,-10.896,-65.402,-11.566,-64.316,-12.462,-63.196,-12.627,-62.803,-13.001,-62.127,-13.199,-61.713,-13.489,-61.084,-13.479,-60.503,-13.776,-60.459,-14.354,-60.264,-14.646,-60.251,-15.077,-60.543,-15.094,-60.158,-16.258,-58.241,-16.3,-58.388,-16.877,-58.281,-17.272,-57.735,-17.552,-57.498,-18.174,-57.676,-18.962,-57.95,-19.4,-57.854,-19.97,-58.166,-20.177,-58.183,-19.868,-59.115,-19.357,-60.044,-19.343,-61.786,-19.634,-62.266,-20.514,-62.291,-21.052,-62.685,-22.249,-62.846,-22.035,-63.987,-21.994,-64.377,-22.798,-64.965,-22.076,-66.273,-21.832,-67.107,-22.736,-67.828,-22.873,-68.22,-21.494,-68.757,-20.373,-68.442,-19.405,-68.967,-18.982,-69.1,-18.26,-69.59,-17.58,-68.96,-16.501,-69.39,-15.66,-69.16,-15.324,-69.34,-14.953,-68.949,-14.454,-68.929,-13.603,-68.88,-12.9,-68.665,-12.561,-69.53,-10.952]]],["秘鲁",[[-69.894,-4.298,-70.795,-4.251,-70.929,-4.402,-71.748,-4.594,-72.892,-5.275,-72.965,-5.741,-73.22,-6.089,-73.12,-6.63,-73.724,-6.919,-73.723,-7.341,-73.987,-7.524,-73.571,-8.424,-73.015,-9.033,-73.227,-9.462,-72.563,-9.52,-72.185,-10.054,-71.302,-10.079,-70.482,-9.49,-70.549,-11.009,-70.094,-11.124,-69.53,-10.952,-68.665,-12.561,-68.88,-12.9,-68.929,-13.603,-68.949,-14.454,-69.34,-14.953,-69.16,-15.324,-69.39,-15.66,-68.96,-16.501,-69.59,-17.58,-69.858,-18.093,-70.373,-18.348,-71.375,-17.774,-71.462,-17.363,-73.445,-16.359,-75.238,-15.266,-76.009,-14.649,-76.423,-13.823,-76.259,-13.535,-77.106,-12.223,-78.092,-10.378,-79.037,-8.387,-79.446,-7.931,-79.761,-7.194,-80.537,-6.542,-81.25,-6.137,-80.926,-5.691,-81.411,-4.737,-81.1,-4.036,-80.303,-3.405,-80.184,-3.821,-80.469,-4.059,-80.442,-4.426,-80.029,-4.346,-79.625,-4.454,-79.205,-4.959,-78.64,-4.548,-78.451,-3.873,-77.838,-3.003,-76.635,-2.609,-75.545,-1.562,-75.234,-0.911,-75.373,-0.152,-75.107,-0.057,-74.442,-0.531,-74.122,-1.003,-73.66,-1.26,-73.07,-2.309,-72.326,-2.434,-71.775,-2.17,-71.414,-2.343,-70.813,-2.257,-70.048,-2.725,-70.693,-3.743,-70.394,-3.767,-69.894,-4.298]]],["哥伦比亚",[[-66.876,1.253,-67.065,1.13,-67.26,1.72,-67.538,2.037,-67.869,1.692,-69.817,1.715,-69.805,1.089,-69.219,0.986,-69.252,0.603,-69.452,0.706,-70.016,0.541,-70.021,-0.185,-69.577,-0.55,-69.42,-1.123,-69.444,-1.556,-69.894,-4.298,-70.394,-3.767,-70.693,-3.743,-70.048,-2.725,-70.813,-2.257,-71.414,-2.343,-71.775,-2.17,-72.326,-2.434,-73.07,-2.309,-73.66,-1.26,-74.122,-1.003,-74.442,-0.531,-75.107,-0.057,-75.373,-0.152,-75.801,0.085,-76.292,0.416,-76.576,0.257,-77.425,0.396,-77.669,0.826,-77.855,0.81,-78.855,1.381,-78.991,1.691,-78.618,1.766,-78.662,2.267,-78.428,2.63,-77.932,2.697,-77.51,3.325,-77.128,3.85,-77.496,4.088,-77.308,4.668,-77.533,5.583,-77.319,5.845,-77.477,6.691,-77.882,7.224,-77.753,7.71,-77.431,7.638,-77.243,7.935,-77.475,8.524,-77.353,8.671,-76.837,8.639,-76.086,9.337,-75.675,9.443,-75.665,9.774,-75.48,10.619,-74.907,11.083,-74.277,11.102,-74.197,11.31,-73.415,11.227,-72.628,11.732,-72.238,11.956,-71.754,12.437,-71.4,12.376,-71.137,12.113,-71.332,11.776,-71.974,11.609,-72.228,11.109,-72.615,10.822,-72.905,10.45,-73.028,9.737,-73.305,9.152,-72.789,9.085,-72.66,8.625,-72.44,8.405,-72.361,8.003,-72.48,7.633,-72.444,7.424,-72.198,7.34,-71.96,6.992,-70.674,7.088,-70.093,6.96,-69.389,6.1,-68.985,6.207,-68.265,6.153,-67.695,6.267,-67.341,6.095,-67.522,5.557,-67.745,5.221,-67.823,4.504,-67.622,3.839,-67.338,3.542,-67.303,3.318,-67.81,2.821,-67.447,2.6,-67.181,2.251,-66.876,1.253]]],["巴拿马",[[-77.353,8.671,-77.475,8.524,-77.243,7.935,-77.431,7.638,-77.753,7.71,-77.882,7.224,-78.215,7.512,-78.429,8.052,-78.182,8.319,-78.435,8.388,-78.622,8.718,-79.12,8.996,-79.558,8.932,-79.761,8.585,-80.164,8.333,-80.383,8.298,-80.481,8.09,-80.004,7.548,-80.277,7.42,-80.421,7.272,-80.886,7.221,-81.06,7.818,-81.19,7.648,-81.52,7.707,-81.721,8.109,-82.131,8.175,-82.391,8.292,-82.82,8.291,-82.851,8.074,-82.966,8.225,-82.913,8.424,-82.83,8.626,-82.869,8.807,-82.719,8.926,-82.927,9.074,-82.933,9.477,-82.546,9.566,-82.187,9.207,-82.208,8.996,-81.809,8.951,-81.714,9.032,-81.439,8.786,-80.947,8.859,-80.522,9.111,-79.915,9.313,-79.573,9.612,-79.021,9.553,-79.058,9.455,-78.501,9.42,-78.056,9.248,-77.73,8.947,-77.353,8.671]]],["哥斯达黎加",[[-82.546,9.566,-82.933,9.477,-82.927,9.074,-82.719,8.926,-82.869,8.807,-82.83,8.626,-82.913,8.424,-82.966,8.225,-83.508,8.447,-83.711,8.657,-83.596,8.83,-83.633,9.051,-83.91,9.291,-84.303,9.487,-84.648,9.616,-84.713,9.908,-84.976,10.087,-84.911,9.796,-85.111,9.557,-85.339,9.835,-85.661,9.933,-85.797,10.135,-85.792,10.439,-85.659,10.754,-85.942,10.895,-85.713,11.088,-85.562,11.217,-84.903,10.952,-84.673,11.083,-84.356,10.999,-84.19,10.793,-83.895,10.727,-83.656,10.939,-83.402,10.395,-83.016,9.993,-82.546,9.566]]],["尼加拉瓜",[[-83.656,10.939,-83.895,10.727,-84.19,10.793,-84.356,10.999,-84.673,11.083,-84.903,10.952,-85.562,11.217,-85.713,11.088,-86.058,11.403,-86.526,11.807,-86.746,12.144,-87.168,12.458,-87.668,12.91,-87.557,13.065,-87.392,12.914,-87.317,12.985,-87.006,13.026,-86.881,13.254,-86.734,13.263,-86.755,13.755,-86.521,13.778,-86.312,13.771,-86.096,14.038,-85.801,13.836,-85.699,13.96,-85.514,14.079,-85.165,14.354,-85.149,14.56,-85.053,14.552,-84.925,14.79,-84.82,14.82,-84.65,14.667,-84.449,14.622,-84.228,14.749,-83.976,14.749,-83.629,14.88,-83.49,15.016,-83.147,14.996,-83.233,14.9,-83.284,14.677,-83.182,14.311,-83.412,13.97,-83.52,13.568,-83.552,13.127,-83.499,12.869,-83.473,12.419,-83.626,12.321,-83.72,11.893,-83.651,11.629,-83.855,11.373,-83.809,11.103,-83.656,10.939]]],["洪都拉斯",[[-83.147,14.996,-83.49,15.016,-83.629,14.88,-83.976,14.749,-84.228,14.749,-84.449,14.622,-84.65,14.667,-84.82,14.82,-84.925,14.79,-85.053,14.552,-85.149,14.56,-85.165,14.354,-85.514,14.079,-85.699,13.96,-85.801,13.836,-86.096,14.038,-86.312,13.771,-86.521,13.778,-86.755,13.755,-86.734,13.263,-86.881,13.254,-87.006,13.026,-87.317,12.985,-87.489,13.298,-87.793,13.384,-87.724,13.785,-87.86,13.893,-88.065,13.965,-88.504,13.845,-88.541,13.98,-88.843,14.141,-89.059,14.34,-89.353,14.424,-89.146,14.678,-89.225,14.874,-89.155,15.066,-88.681,15.346,-88.225,15.728,-88.121,15.689,-87.902,15.864,-87.616,15.879,-87.523,15.797,-87.368,15.847,-86.903,15.757,-86.441,15.783,-86.119,15.893,-86.002,16.005,-85.683,15.954,-85.444,15.886,-85.182,15.909,-84.984,15.996,-84.527,15.857,-84.368,15.835,-84.063,15.648,-83.774,15.424,-83.41,15.271,-83.147,14.996]]],["萨尔瓦多",[[-89.353,14.424,-89.059,14.34,-88.843,14.141,-88.541,13.98,-88.504,13.845,-88.065,13.965,-87.86,13.893,-87.724,13.785,-87.793,13.384,-87.904,13.149,-88.483,13.164,-88.843,13.26,-89.257,13.459,-89.812,13.521,-90.096,13.735,-90.065,13.882,-89.722,14.134,-89.534,14.245,-89.587,14.363,-89.353,14.424]]],["危地马拉",[[-92.228,14.539,-92.203,14.83,-92.087,15.065,-92.229,15.251,-91.748,16.067,-90.464,16.07,-90.439,16.41,-90.601,16.471,-90.712,16.687,-91.082,16.918,-91.454,17.252,-91.002,17.255,-91.002,17.818,-90.068,17.819,-89.143,17.808,-89.151,17.016,-89.229,15.887,-88.931,15.887,-88.605,15.706,-88.518,15.855,-88.225,15.728,-88.681,15.346,-89.155,15.066,-89.225,14.874,-89.146,14.678,-89.353,14.424,-89.587,14.363,-89.534,14.245,-89.722,14.134,-90.065,13.882,-90.096,13.735,-90.609,13.91,-91.232,13.928,-91.69,14.126,-92.228,14.539]]],["伯利兹",[[-89.143,17.808,-89.151,17.955,-89.03,18.002,-88.848,17.883,-88.49,18.487,-88.3,18.5,-88.296,18.353,-88.107,18.349,-88.123,18.077,-88.285,17.644,-88.198,17.489,-88.303,17.132,-88.24,17.036,-88.355,16.531,-88.552,16.265,-88.732,16.234,-88.931,15.887,-89.229,15.887,-89.151,17.016,-89.143,17.808]]],["委内瑞拉",[[-60.734,5.2,-60.601,4.918,-60.967,4.536,-62.085,4.162,-62.805,4.007,-63.093,3.771,-63.888,4.021,-64.629,4.148,-64.816,4.056,-64.368,3.797,-64.409,3.127,-64.27,2.497,-63.423,2.411,-63.369,2.201,-64.083,1.916,-64.199,1.493,-64.611,1.329,-65.355,1.095,-65.548,0.789,-66.326,0.724,-66.876,1.253,-67.181,2.251,-67.447,2.6,-67.81,2.821,-67.303,3.318,-67.338,3.542,-67.622,3.839,-67.823,4.504,-67.745,5.221,-67.522,5.557,-67.341,6.095,-67.695,6.267,-68.265,6.153,-68.985,6.207,-69.389,6.1,-70.093,6.96,-70.674,7.088,-71.96,6.992,-72.198,7.34,-72.444,7.424,-72.48,7.633,-72.361,8.003,-72.44,8.405,-72.66,8.625,-72.789,9.085,-73.305,9.152,-73.028,9.737,-72.905,10.45,-72.615,10.822,-72.228,11.109,-71.974,11.609,-71.332,11.776,-71.36,11.54,-71.947,11.423,-71.621,10.969,-71.633,10.446,-72.074,9.866,-71.696,9.072,-71.265,9.137,-71.04,9.86,-71.35,10.212,-71.401,10.969,-70.155,11.375,-70.294,11.847,-69.943,12.162,-69.584,11.46,-68.883,11.443,-68.233,10.886,-68.194,10.555,-67.296,10.546,-66.228,10.649,-65.655,10.201,-64.89,10.077,-64.329,10.39,-64.318,10.641,-63.079,10.702,-61.881,10.716,-62.73,10.42,-62.389,9.948,-61.589,9.873,-60.831,9.381,-60.671,8.58,-60.15,8.603,-59.758,8.367,-60.551,7.78,-60.638,7.415,-60.296,7.044,-60.544,6.857,-61.159,6.696,-61.139,6.234,-61.41,5.959,-60.734,5.2]]],["圭亚那",[[-56.539,1.9,-56.783,1.864,-57.336,1.949,-57.661,1.683,-58.113,1.507,-58.429,1.464,-58.54,1.268,-59.031,1.318,-59.646,1.787,-59.719,2.25,-59.975,2.755,-59.815,3.606,-59.538,3.959,-59.767,4.424,-60.111,4.575,-59.981,5.014,-60.214,5.244,-60.734,5.2,-61.41,5.959,-61.139,6.234,-61.159,6.696,-60.544,6.857,-60.296,7.044,-60.638,7.415,-60.551,7.78,-59.758,8.367,-59.102,7.999,-58.483,7.348,-58.455,6.833,-58.078,6.809,-57.542,6.321,-57.147,5.973,-57.307,5.074,-57.914,4.813,-57.86,4.577,-58.045,4.061,-57.602,3.335,-57.281,3.333,-57.15,2.769,-56.539,1.9]]],["苏里南",[[-54.525,2.312,-55.098,2.524,-55.57,2.422,-55.973,2.51,-56.073,2.221,-55.906,2.022,-55.996,1.818,-56.539,1.9,-57.15,2.769,-57.281,3.333,-57.602,3.335,-58.045,4.061,-57.86,4.577,-57.914,4.813,-57.307,5.074,-57.147,5.973,-55.949,5.773,-55.842,5.953,-55.033,6.025,-53.958,5.757,-54.479,4.897,-54.4,4.213,-54.007,3.62,-54.182,3.19,-54.27,2.732,-54.525,2.312]]],["法國",[[-51.658,4.156,-52.249,3.241,-52.556,2.505,-52.94,2.125,-53.418,2.053,-53.555,2.335,-53.779,2.377,-54.088,2.106,-54.525,2.312,-54.27,2.732,-54.182,3.19,-54.007,3.62,-54.4,4.213,-54.479,4.897,-53.958,5.757,-53.618,5.647,-52.882,5.41,-51.823,4.566,-51.658,4.156],[6.186,49.464,6.658,49.202,8.099,49.018,7.594,48.333,7.467,47.621,7.192,47.45,6.737,47.542,6.769,47.288,6.037,46.726,6.023,46.273,6.5,46.43,6.844,45.991,6.802,45.709,7.097,45.333,6.75,45.029,7.008,44.255,7.55,44.128,7.435,43.694,6.529,43.129,4.557,43.4,3.1,43.075,2.986,42.473,1.827,42.343,0.702,42.796,0.338,42.58,-1.503,43.034,-1.901,43.423,-1.384,44.023,-1.194,46.015,-2.226,47.064,-2.963,47.57,-4.492,47.955,-4.592,48.684,-3.296,48.902,-1.617,48.644,-1.933,49.776,-0.989,49.347,1.339,50.127,1.639,50.947,2.514,51.149,2.658,50.797,3.123,50.78,3.588,50.379,4.286,49.907,4.799,49.985,5.674,49.529,5.898,49.443,6.186,49.464],[8.746,42.628,9.39,43.01,9.56,42.152,9.23,41.38,8.776,41.584,8.544,42.257,8.746,42.628]]],["厄瓜多尔",[[-75.373,-0.152,-75.234,-0.911,-75.545,-1.562,-76.635,-2.609,-77.838,-3.003,-78.451,-3.873,-78.64,-4.548,-79.205,-4.959,-79.625,-4.454,-80.029,-4.346,-80.442,-4.426,-80.469,-4.059,-80.184,-3.821,-80.303,-3.405,-79.77,-2.658,-79.987,-2.221,-80.369,-2.685,-80.968,-2.247,-80.765,-1.965,-80.934,-1.057,-80.583,-0.907,-80.399,-0.284,-80.021,0.36,-80.091,0.768,-79.543,0.983,-78.855,1.381,-77.855,0.81,-77.669,0.826,-77.425,0.396,-76.576,0.257,-76.292,0.416,-75.801,0.085,-75.373,-0.152]]],["波多黎各",[[-66.282,18.515,-65.771,18.427,-65.591,18.228,-65.847,17.976,-66.6,17.982,-67.184,17.947,-67.242,18.374,-67.101,18.521,-66.282,18.515]]],["牙买加",[[-77.57,18.491,-76.897,18.401,-76.365,18.161,-76.2,17.887,-76.903,17.868,-77.206,17.701,-77.766,17.862,-78.338,18.226,-78.218,18.455,-77.797,18.524,-77.57,18.491]]],["古巴",[[-82.268,23.189,-81.404,23.117,-80.619,23.106,-79.68,22.765,-79.281,22.399,-78.347,22.512,-77.993,22.277,-77.146,21.658,-76.524,21.207,-76.195,21.221,-75.598,21.017,-75.671,20.735,-74.934,20.694,-74.178,20.285,-74.297,20.05,-74.962,19.923,-75.635,19.874,-76.324,19.953,-77.755,19.855,-77.085,20.413,-77.493,20.673,-78.137,20.74,-78.483,21.029,-78.72,21.598,-79.285,21.559,-80.217,21.827,-80.518,22.037,-81.821,22.192,-82.17,22.387,-81.795,22.637,-82.776,22.688,-83.494,22.169,-83.909,22.155,-84.052,21.911,-84.547,21.801,-84.975,21.896,-84.447,22.205,-84.23,22.566,-83.778,22.788,-83.268,22.983,-82.51,23.079,-82.268,23.189]]],["津巴布韦",[[31.191,-22.252,30.66,-22.152,30.323,-22.272,29.839,-22.102,29.432,-22.091,28.795,-21.639,28.021,-21.486,27.727,-20.852,27.725,-20.499,27.297,-20.392,26.165,-19.293,25.85,-18.714,25.649,-18.536,25.264,-17.737,26.382,-17.846,26.707,-17.961,27.044,-17.938,27.598,-17.291,28.468,-16.468,28.826,-16.39,28.947,-16.043,29.517,-15.645,30.274,-15.508,30.339,-15.881,31.173,-15.861,31.636,-16.072,31.852,-16.319,32.328,-16.392,32.848,-16.713,32.85,-17.979,32.655,-18.672,32.612,-19.419,32.773,-19.716,32.66,-20.304,32.509,-20.395,32.245,-21.116,31.191,-22.252]]],["博茨瓦纳",[[29.432,-22.091,28.017,-22.828,27.119,-23.574,26.786,-24.241,26.486,-24.616,25.942,-24.696,25.766,-25.175,25.665,-25.487,25.025,-25.72,24.211,-25.67,23.734,-25.39,23.312,-25.269,22.824,-25.5,22.58,-25.979,22.106,-26.28,21.606,-26.727,20.89,-26.829,20.666,-26.477,20.759,-25.868,20.166,-24.918,19.896,-24.768,19.895,-21.849,20.881,-21.814,20.911,-18.252,21.655,-18.219,23.197,-17.869,23.579,-18.281,24.217,-17.889,24.521,-17.887,25.084,-17.662,25.264,-17.737,25.649,-18.536,25.85,-18.714,26.165,-19.293,27.297,-20.392,27.725,-20.499,27.727,-20.852,28.021,-21.486,28.795,-21.639,29.432,-22.091]]],["纳米比亚",[[19.896,-24.768,19.895,-28.461,19.002,-28.972,18.465,-29.045,17.836,-28.856,17.387,-28.784,17.219,-28.356,16.824,-28.082,16.345,-28.577,15.602,-27.821,15.21,-27.091,14.99,-26.117,14.743,-25.393,14.408,-23.853,14.386,-22.657,14.258,-22.111,13.869,-21.699,13.352,-20.873,12.827,-19.673,12.609,-19.045,11.795,-18.069,11.734,-17.302,12.215,-17.112,12.814,-16.941,13.462,-16.971,14.059,-17.423,14.21,-17.353,18.263,-17.31,18.956,-17.789,21.377,-17.931,23.215,-17.523,24.034,-17.296,24.682,-17.353,25.077,-17.579,25.084,-17.662,24.521,-17.887,24.217,-17.889,23.579,-18.281,23.197,-17.869,21.655,-18.219,20.911,-18.252,20.881,-21.814,19.895,-21.849,19.896,-24.768]]],["塞内加尔",[[-16.714,13.595,-17.126,14.374,-17.625,14.73,-17.185,14.919,-16.701,15.622,-16.463,16.135,-16.121,16.456,-15.624,16.369,-15.136,16.587,-14.577,16.598,-14.1,16.304,-13.436,16.039,-12.831,15.304,-12.171,14.617,-12.125,13.995,-11.928,13.422,-11.553,13.141,-11.468,12.755,-11.514,12.443,-11.658,12.387,-12.204,12.466,-12.279,12.354,-12.499,12.332,-13.218,12.576,-13.7,12.586,-15.548,12.628,-15.817,12.516,-16.148,12.548,-16.677,12.385,-16.842,13.151,-15.931,13.13,-15.691,13.27,-15.512,13.279,-15.141,13.51,-14.712,13.298,-14.278,13.281,-13.845,13.505,-14.047,13.794,-14.377,13.626,-14.687,13.63,-15.082,13.876,-15.399,13.86,-15.625,13.624,-16.714,13.595]]],["马里",[[-11.514,12.443,-11.468,12.755,-11.553,13.141,-11.928,13.422,-12.125,13.995,-12.171,14.617,-11.834,14.799,-11.666,15.388,-11.349,15.411,-10.651,15.133,-10.087,15.33,-9.7,15.264,-9.55,15.486,-5.538,15.502,-5.315,16.202,-5.489,16.325,-5.971,20.641,-6.454,24.957,-4.923,24.975,-1.55,22.793,1.823,20.611,2.061,20.142,2.684,19.856,3.147,19.694,3.158,19.057,4.267,19.155,4.27,16.852,3.723,16.184,3.638,15.568,2.75,15.41,1.386,15.324,1.016,14.968,0.375,14.929,-0.266,14.924,-0.516,15.116,-1.066,14.974,-2.001,14.559,-2.192,14.246,-2.968,13.798,-3.104,13.541,-3.523,13.338,-4.006,13.472,-4.28,13.228,-4.427,12.543,-5.221,11.714,-5.198,11.375,-5.471,10.951,-5.404,10.371,-5.817,10.223,-6.05,10.096,-6.205,10.524,-6.494,10.411,-6.666,10.431,-6.851,10.139,-7.623,10.147,-7.9,10.297,-8.03,10.207,-8.335,10.495,-8.282,10.793,-8.407,10.909,-8.62,10.811,-8.581,11.136,-8.376,11.394,-8.786,11.813,-8.905,12.088,-9.127,12.308,-9.328,12.334,-9.568,12.194,-9.891,12.06,-10.165,11.844,-10.593,11.924,-10.871,12.178,-11.037,12.211,-11.298,12.078,-11.456,12.077,-11.514,12.443]]],["毛里塔尼亚",[[-17.063,21.0,-16.845,21.333,-12.929,21.327,-13.119,22.771,-12.874,23.285,-11.937,23.375,-11.969,25.933,-8.687,25.881,-8.684,27.396,-4.923,24.975,-6.454,24.957,-5.971,20.641,-5.489,16.325,-5.315,16.202,-5.538,15.502,-9.55,15.486,-9.7,15.264,-10.087,15.33,-10.651,15.133,-11.349,15.411,-11.666,15.388,-11.834,14.799,-12.171,14.617,-12.831,15.304,-13.436,16.039,-14.1,16.304,-14.577,16.598,-15.136,16.587,-15.624,16.369,-16.121,16.456,-16.463,16.135,-16.55,16.674,-16.271,17.167,-16.146,18.108,-16.257,19.097,-16.378,19.594,-16.278,20.093,-16.536,20.568,-17.063,21.0]]],["贝宁",[[2.692,6.259,1.865,6.142,1.619,6.832,1.664,9.129,1.463,9.335,1.425,9.825,1.078,10.176,0.772,10.471,0.9,10.997,1.243,11.111,1.447,11.548,1.936,11.641,2.154,11.94,2.49,12.233,2.849,12.236,3.611,11.66,3.572,11.328,3.797,10.735,3.6,10.332,3.705,10.063,3.22,9.444,2.912,9.138,2.724,8.507,2.749,7.871,2.692,6.259]]],["尼日尔",[[14.851,22.863,15.097,21.309,15.471,21.048,15.487,20.73,15.903,20.388,15.686,19.957,15.3,17.928,15.248,16.627,13.972,15.684,13.54,14.367,13.957,13.997,13.954,13.353,14.596,13.33,14.496,12.859,14.214,12.802,14.181,12.484,13.995,12.462,13.319,13.556,13.084,13.596,12.302,13.037,11.528,13.329,10.99,13.387,10.701,13.247,10.115,13.277,9.525,12.851,9.015,12.827,7.805,13.344,7.331,13.098,6.82,13.115,6.445,13.493,5.443,13.866,4.368,13.747,4.108,13.531,3.967,12.956,3.681,12.553,3.611,11.66,2.849,12.236,2.49,12.233,2.154,11.94,2.177,12.625,1.024,12.852,0.993,13.336,0.43,13.989,0.296,14.444,0.375,14.929,1.016,14.968,1.386,15.324,2.75,15.41,3.638,15.568,3.723,16.184,4.27,16.852,4.267,19.155,5.678,19.601,8.573,21.566,12.0,23.472,13.581,23.041,14.144,22.491,14.851,22.863]]],["尼日利亚",[[2.692,6.259,2.749,7.871,2.724,8.507,2.912,9.138,3.22,9.444,3.705,10.063,3.6,10.332,3.797,10.735,3.572,11.328,3.611,11.66,3.681,12.553,3.967,12.956,4.108,13.531,4.368,13.747,5.443,13.866,6.445,13.493,6.82,13.115,7.331,13.098,7.805,13.344,9.015,12.827,9.525,12.851,10.115,13.277,10.701,13.247,10.99,13.387,11.528,13.329,12.302,13.037,13.084,13.596,13.319,13.556,13.995,12.462,14.181,12.484,14.577,12.085,14.468,11.905,14.415,11.572,13.573,10.799,13.309,10.16,13.168,9.641,12.955,9.418,12.754,8.718,12.219,8.306,12.064,7.8,11.839,7.397,11.746,6.981,11.059,6.644,10.497,7.055,10.118,7.039,9.523,6.453,9.233,6.444,8.758,5.48,8.5,4.772,7.462,4.412,7.083,4.465,6.698,4.241,5.898,4.262,5.363,4.888,5.034,5.612,4.326,6.271,3.574,6.258,2.692,6.259]]],["喀麦隆",[[14.496,12.859,14.893,12.219,14.96,11.556,14.924,10.891,15.468,9.982,14.909,9.992,14.627,9.921,14.171,10.021,13.954,9.549,14.544,8.966,14.98,8.796,15.121,8.382,15.436,7.693,15.279,7.422,14.777,6.408,14.537,6.227,14.459,5.452,14.559,5.031,14.478,4.733,14.951,4.21,15.036,3.851,15.405,3.335,15.863,3.014,15.907,2.557,16.013,2.268,15.941,1.728,15.146,1.964,14.338,2.228,13.076,2.267,12.951,2.322,12.359,2.193,11.752,2.327,11.276,2.261,9.649,2.284,9.795,3.073,9.404,3.735,8.948,3.904,8.745,4.352,8.489,4.496,8.5,4.772,8.758,5.48,9.233,6.444,9.523,6.453,10.118,7.039,10.497,7.055,11.059,6.644,11.746,6.981,11.839,7.397,12.064,7.8,12.219,8.306,12.754,8.718,12.955,9.418,13.168,9.641,13.309,10.16,13.573,10.799,14.415,11.572,14.468,11.905,14.577,12.085,14.181,12.484,14.214,12.802,14.496,12.859]]],["多哥",[[0.9,10.997,0.772,10.471,1.078,10.176,1.425,9.825,1.463,9.335,1.664,9.129,1.619,6.832,1.865,6.142,1.06,5.929,0.837,6.28,0.57,6.914,0.491,7.412,0.712,8.312,0.461,8.677,0.366,9.465,0.368,10.191,-0.05,10.707,0.024,11.019,0.9,10.997]]],["加纳",[[0.024,11.019,-0.05,10.707,0.368,10.191,0.366,9.465,0.461,8.677,0.712,8.312,0.491,7.412,0.57,6.914,0.837,6.28,1.06,5.929,-0.508,5.343,-1.064,5.001,-1.965,4.71,-2.856,4.994,-2.811,5.389,-3.244,6.25,-2.984,7.38,-2.562,8.22,-2.827,9.642,-2.964,10.395,-2.94,10.963,-1.203,11.01,-0.762,10.937,-0.439,11.098,0.024,11.019]]],["CI",[[-8.03,10.207,-7.9,10.297,-7.623,10.147,-6.851,10.139,-6.666,10.431,-6.494,10.411,-6.205,10.524,-6.05,10.096,-5.817,10.223,-5.404,10.371,-4.955,10.153,-4.78,9.822,-4.33,9.611,-3.98,9.862,-3.512,9.9,-2.827,9.642,-2.562,8.22,-2.984,7.38,-3.244,6.25,-2.811,5.389,-2.856,4.994,-3.311,4.984,-4.009,5.18,-4.65,5.168,-5.834,4.994,-6.529,4.705,-7.519,4.338,-7.712,4.365,-7.635,5.188,-7.54,5.313,-7.57,5.707,-7.994,6.126,-8.311,6.193,-8.603,6.468,-8.385,6.912,-8.485,7.395,-8.439,7.686,-8.281,7.687,-8.222,8.123,-8.299,8.316,-8.203,8.455,-7.832,8.576,-8.079,9.376,-8.31,9.79,-8.229,10.129,-8.03,10.207]]],["几内亚",[[-13.7,12.586,-13.218,12.576,-12.499,12.332,-12.279,12.354,-12.204,12.466,-11.658,12.387,-11.514,12.443,-11.456,12.077,-11.298,12.078,-11.037,12.211,-10.871,12.178,-10.593,11.924,-10.165,11.844,-9.891,12.06,-9.568,12.194,-9.328,12.334,-9.127,12.308,-8.905,12.088,-8.786,11.813,-8.376,11.394,-8.581,11.136,-8.62,10.811,-8.407,10.909,-8.282,10.793,-8.335,10.495,-8.03,10.207,-8.229,10.129,-8.31,9.79,-8.079,9.376,-7.832,8.576,-8.203,8.455,-8.299,8.316,-8.222,8.123,-8.281,7.687,-8.439,7.686,-8.722,7.712,-8.926,7.309,-9.209,7.314,-9.403,7.527,-9.337,7.929,-9.755,8.541,-10.017,8.429,-10.23,8.406,-10.505,8.349,-10.494,8.716,-10.655,8.977,-10.622,9.268,-10.839,9.688,-11.117,10.046,-11.917,10.047,-12.15,9.859,-12.426,9.836,-12.597,9.62,-12.712,9.343,-13.247,8.903,-13.685,9.495,-14.074,9.886,-14.33,10.016,-14.58,10.214,-14.693,10.656,-14.84,10.877,-15.13,11.04,-14.686,11.528,-14.382,11.509,-14.121,11.677,-13.901,11.679,-13.743,11.811,-13.828,12.143,-13.719,12.247,-13.7,12.586]]],["几内亚比绍",[[-16.677,12.385,-16.148,12.548,-15.817,12.516,-15.548,12.628,-13.7,12.586,-13.719,12.247,-13.828,12.143,-13.743,11.811,-13.901,11.679,-14.121,11.677,-14.382,11.509,-14.686,11.528,-15.13,11.04,-15.664,11.458,-16.085,11.525,-16.315,11.807,-16.309,11.959,-16.614,12.171,-16.677,12.385]]],["利比里亚",[[-8.439,7.686,-8.485,7.395,-8.385,6.912,-8.603,6.468,-8.311,6.193,-7.994,6.126,-7.57,5.707,-7.54,5.313,-7.635,5.188,-7.712,4.365,-7.974,4.356,-9.005,4.832,-9.913,5.594,-10.765,6.141,-11.439,6.786,-11.2,7.106,-11.147,7.397,-10.696,7.939,-10.23,8.406,-10.017,8.429,-9.755,8.541,-9.337,7.929,-9.403,7.527,-9.209,7.314,-8.926,7.309,-8.722,7.712,-8.439,7.686]]],["塞拉利昂",[[-13.247,8.903,-12.712,9.343,-12.597,9.62,-12.426,9.836,-12.15,9.859,-11.917,10.047,-11.117,10.046,-10.839,9.688,-10.622,9.268,-10.655,8.977,-10.494,8.716,-10.505,8.349,-10.23,8.406,-10.696,7.939,-11.147,7.397,-11.2,7.106,-11.439,6.786,-11.708,6.86,-12.428,7.263,-12.949,7.799,-13.124,8.164,-13.247,8.903]]],["布基纳法索",[[-5.404,10.371,-5.471,10.951,-5.198,11.375,-5.221,11.714,-4.427,12.543,-4.28,13.228,-4.006,13.472,-3.523,13.338,-3.104,13.541,-2.968,13.798,-2.192,14.246,-2.001,14.559,-1.066,14.974,-0.516,15.116,-0.266,14.924,0.375,14.929,0.296,14.444,0.43,13.989,0.993,13.336,1.024,12.852,2.177,12.625,2.154,11.94,1.936,11.641,1.447,11.548,1.243,11.111,0.9,10.997,0.024,11.019,-0.439,11.098,-0.762,10.937,-1.203,11.01,-2.94,10.963,-2.964,10.395,-2.827,9.642,-3.512,9.9,-3.98,9.862,-4.33,9.611,-4.78,9.822,-4.955,10.153,-5.404,10.371]]],["CF",[[27.374,5.234,27.044,5.128,26.403,5.151,25.65,5.256,25.279,5.17,25.129,4.927,24.805,4.897,24.411,5.109,23.297,4.61,22.841,4.71,22.704,4.633,22.405,4.029,21.659,4.224,20.928,4.323,20.291,4.692,19.468,5.032,18.932,4.71,18.543,4.202,18.453,3.504,17.81,3.56,17.133,3.728,16.537,3.198,16.013,2.268,15.907,2.557,15.863,3.014,15.405,3.335,15.036,3.851,14.951,4.21,14.478,4.733,14.559,5.031,14.459,5.452,14.537,6.227,14.777,6.408,15.279,7.422,16.106,7.497,16.291,7.754,16.456,7.735,16.706,7.508,17.965,7.891,18.39,8.281,18.911,8.631,18.812,8.983,19.094,9.075,20.06,9.013,21.001,9.476,21.724,10.567,22.231,10.972,22.864,11.142,22.978,10.714,23.554,10.089,23.557,9.681,23.395,9.265,23.459,8.954,23.806,8.666,24.567,8.229,25.115,7.825,25.124,7.5,25.797,6.979,26.213,6.547,26.466,5.947,27.213,5.551,27.374,5.234]]],["CG",[[18.453,3.504,18.394,2.9,18.094,2.366,17.899,1.742,17.774,0.856,17.827,0.289,17.664,-0.058,17.639,-0.425,17.524,-0.744,16.865,-1.226,16.407,-1.741,15.973,-2.712,16.006,-3.535,15.754,-3.855,15.171,-4.344,14.583,-4.97,14.209,-4.793,14.145,-4.51,13.6,-4.5,13.258,-4.883,12.996,-4.781,12.621,-4.438,12.319,-4.606,11.915,-5.038,11.094,-3.979,11.855,-3.427,11.478,-2.766,11.821,-2.514,12.496,-2.392,12.575,-1.949,13.11,-2.429,13.992,-2.471,14.299,-1.998,14.425,-1.333,14.316,-0.553,13.843,0.039,14.276,1.197,14.027,1.396,13.283,1.314,13.003,1.831,13.076,2.267,14.338,2.228,15.146,1.964,15.941,1.728,16.013,2.268,16.537,3.198,17.133,3.728,17.81,3.56,18.453,3.504]]],["加蓬",[[11.276,2.261,11.752,2.327,12.359,2.193,12.951,2.322,13.076,2.267,13.003,1.831,13.283,1.314,14.027,1.396,14.276,1.197,13.843,0.039,14.316,-0.553,14.425,-1.333,14.299,-1.998,13.992,-2.471,13.11,-2.429,12.575,-1.949,12.496,-2.392,11.821,-2.514,11.478,-2.766,11.855,-3.427,11.094,-3.979,10.066,-2.969,9.405,-2.144,8.798,-1.111,8.83,-0.779,9.048,-0.459,9.291,0.269,9.493,1.01,9.83,1.068,11.285,1.058,11.276,2.261]]],["GQ",[[9.649,2.284,11.276,2.261,11.285,1.058,9.83,1.068,9.493,1.01,9.306,1.161,9.649,2.284]]],["赞比亚",[[30.74,-8.34,31.158,-8.595,31.556,-8.762,32.192,-8.93,32.759,-9.231,33.231,-9.677,33.486,-10.526,33.315,-10.797,33.114,-11.607,33.306,-12.436,32.992,-12.784,32.688,-13.713,33.214,-13.972,30.179,-14.796,30.274,-15.508,29.517,-15.645,28.947,-16.043,28.826,-16.39,28.468,-16.468,27.598,-17.291,27.044,-17.938,26.707,-17.961,26.382,-17.846,25.264,-17.737,25.084,-17.662,25.077,-17.579,24.682,-17.353,24.034,-17.296,23.215,-17.523,22.562,-16.898,21.888,-16.08,21.934,-12.898,24.016,-12.911,23.931,-12.566,24.08,-12.191,23.904,-11.722,24.018,-11.237,23.912,-10.927,24.257,-10.952,24.315,-11.263,24.783,-11.239,25.418,-11.331,25.752,-11.785,26.553,-11.924,27.164,-11.609,27.389,-12.133,28.155,-12.272,28.524,-12.699,28.934,-13.249,29.7,-13.257,29.616,-12.179,29.342,-12.361,28.642,-11.972,28.372,-11.794,28.496,-10.79,28.674,-9.606,28.45,-9.165,28.735,-8.527,29.003,-8.407,30.346,-8.238,30.74,-8.34]]],["马拉维",[[32.759,-9.231,33.74,-9.417,33.941,-9.694,34.28,-10.16,34.56,-11.52,34.28,-12.28,34.56,-13.58,34.907,-13.565,35.268,-13.888,35.687,-14.611,35.772,-15.897,35.339,-16.107,35.034,-16.801,34.381,-16.184,34.307,-15.479,34.518,-15.014,34.46,-14.613,34.065,-14.36,33.79,-14.452,33.214,-13.972,32.688,-13.713,32.992,-12.784,33.306,-12.436,33.114,-11.607,33.315,-10.797,33.486,-10.526,33.231,-9.677,32.759,-9.231]]],["莫桑比克",[[34.56,-11.52,35.312,-11.439,36.514,-11.721,36.775,-11.595,37.471,-11.569,37.828,-11.269,38.428,-11.285,39.521,-10.897,40.317,-10.317,40.317,-10.317,40.317,-10.317,40.478,-10.765,40.437,-11.762,40.561,-12.639,40.6,-14.202,40.775,-14.692,40.477,-15.406,40.089,-16.101,39.453,-16.721,38.538,-17.101,37.411,-17.586,36.281,-18.66,35.896,-18.842,35.198,-19.553,34.786,-19.784,34.702,-20.497,35.176,-21.254,35.373,-21.841,35.386,-22.14,35.563,-22.09,35.534,-23.071,35.372,-23.535,35.607,-23.707,35.459,-24.123,35.041,-24.478,34.216,-24.816,33.013,-25.358,32.575,-25.727,32.66,-26.149,32.916,-26.216,32.83,-26.742,32.072,-26.734,31.986,-26.292,31.838,-25.843,31.752,-25.484,31.931,-24.369,31.67,-23.659,31.191,-22.252,32.245,-21.116,32.509,-20.395,32.66,-20.304,32.773,-19.716,32.612,-19.419,32.655,-18.672,32.85,-17.979,32.848,-16.713,32.328,-16.392,31.852,-16.319,31.636,-16.072,31.173,-15.861,30.339,-15.881,30.274,-15.508,30.179,-14.796,33.214,-13.972,33.79,-14.452,34.065,-14.36,34.46,-14.613,34.518,-15.014,34.307,-15.479,34.381,-16.184,35.034,-16.801,35.339,-16.107,35.772,-15.897,35.687,-14.611,35.268,-13.888,34.907,-13.565,34.56,-13.58,34.28,-12.28,34.56,-11.52]]],["斯威士兰",[[32.072,-26.734,31.868,-27.178,31.283,-27.286,30.686,-26.744,30.677,-26.398,30.95,-26.023,31.044,-25.731,31.333,-25.66,31.838,-25.843,31.986,-26.292,32.072,-26.734]]],["安哥拉",[[12.996,-4.781,12.632,-4.991,12.468,-5.248,12.437,-5.684,12.182,-5.79,11.915,-5.038,12.319,-4.606,12.621,-4.438,12.996,-4.781],[12.322,-6.1,12.735,-5.966,13.025,-5.984,13.376,-5.864,16.327,-5.877,16.573,-6.623,16.86,-7.222,17.09,-7.546,17.473,-8.069,18.134,-7.988,18.464,-7.847,19.017,-7.988,19.167,-7.738,19.418,-7.155,20.038,-7.116,20.092,-6.943,20.602,-6.939,20.515,-7.3,21.728,-7.291,21.746,-7.92,21.949,-8.306,21.802,-8.909,21.875,-9.524,22.209,-9.895,22.155,-11.085,22.403,-10.993,22.837,-11.018,23.457,-10.868,23.912,-10.927,24.018,-11.237,23.904,-11.722,24.08,-12.191,23.931,-12.566,24.016,-12.911,21.934,-12.898,21.888,-16.08,22.562,-16.898,23.215,-17.523,21.377,-17.931,18.956,-17.789,18.263,-17.31,14.21,-17.353,14.059,-17.423,13.462,-16.971,12.814,-16.941,12.215,-17.112,11.734,-17.302,11.64,-16.673,11.779,-15.794,12.124,-14.878,12.176,-14.449,12.5,-13.548,12.738,-13.138,13.313,-12.484,13.634,-12.039,13.739,-11.298,13.686,-10.731,13.387,-10.374,13.121,-9.767,12.875,-9.167,12.929,-8.959,13.236,-8.563,12.933,-7.597,12.728,-6.927,12.227,-6.294,12.322,-6.1]]],["布隆迪",[[30.47,-2.414,30.528,-2.808,30.743,-3.034,30.752,-3.359,30.506,-3.569,30.116,-4.09,29.754,-4.452,29.34,-4.5,29.276,-3.294,29.025,-2.839,29.632,-2.918,29.938,-2.348,30.47,-2.414]]],["以色列",[[35.72,32.709,35.546,32.394,35.184,32.533,34.975,31.867,35.226,31.754,34.971,31.617,34.927,31.353,35.398,31.489,35.421,31.1,34.923,29.501,34.823,29.761,34.265,31.219,34.265,31.219,34.265,31.219,34.556,31.549,34.488,31.606,34.753,32.073,34.955,32.827,35.098,33.081,35.126,33.091,35.461,33.089,35.553,33.264,35.821,33.277,35.836,32.868,35.701,32.716,35.72,32.709]]],["黎巴嫩",[[35.821,33.277,35.553,33.264,35.461,33.089,35.126,33.091,35.482,33.905,35.98,34.61,35.998,34.645,36.448,34.594,36.612,34.202,36.066,33.825,35.821,33.277]]],["马达加斯加",[[49.544,-12.47,49.809,-12.895,50.057,-13.556,50.217,-14.759,50.477,-15.227,50.377,-15.706,50.2,-16.0,49.861,-15.414,49.673,-15.71,49.863,-16.451,49.775,-16.875,49.499,-17.106,49.436,-17.953,49.042,-19.119,48.549,-20.497,47.931,-22.392,47.548,-23.782,47.096,-24.942,46.282,-25.178,45.41,-25.601,44.834,-25.346,44.04,-24.988,43.764,-24.461,43.698,-23.574,43.346,-22.777,43.254,-22.057,43.433,-21.336,43.894,-21.163,43.896,-20.83,44.374,-20.072,44.464,-19.435,44.232,-18.962,44.043,-18.331,43.963,-17.41,44.312,-16.85,44.447,-16.216,44.945,-16.179,45.503,-15.974,45.873,-15.793,46.312,-15.78,46.882,-15.21,47.705,-14.594,48.005,-14.091,47.869,-13.664,48.294,-13.784,48.845,-13.089,48.864,-12.488,49.195,-12.041,49.544,-12.47]]],["PS",[[35.398,31.489,34.927,31.353,34.971,31.617,35.226,31.754,34.975,31.867,35.184,32.533,35.546,32.394,35.545,31.783,35.398,31.489]]],["冈比亚",[[-16.714,13.595,-15.625,13.624,-15.399,13.86,-15.082,13.876,-14.687,13.63,-14.377,13.626,-14.047,13.794,-13.845,13.505,-14.278,13.281,-14.712,13.298,-15.141,13.51,-15.512,13.279,-15.691,13.27,-15.931,13.13,-16.842,13.151,-16.714,13.595]]],["突尼斯",[[9.482,30.308,9.056,32.103,8.439,32.506,8.43,32.748,7.613,33.344,7.524,34.097,8.141,34.655,8.376,35.48,8.218,36.433,8.421,36.946,9.51,37.35,10.21,37.23,10.181,36.724,11.029,37.092,11.1,36.9,10.6,36.41,10.593,35.947,10.94,35.699,10.808,34.834,10.15,34.331,10.34,33.786,10.857,33.769,11.109,33.293,11.489,33.137,11.432,32.369,10.945,32.082,10.637,31.761,9.95,31.376,10.057,30.962,9.97,30.539,9.482,30.308]]],["阿尔及利亚",[[-8.684,27.396,-8.665,27.589,-8.666,27.656,-8.674,28.841,-7.059,29.579,-6.061,29.732,-5.242,30.0,-4.86,30.501,-3.69,30.897,-3.647,31.637,-3.069,31.724,-2.617,32.094,-1.308,32.263,-1.125,32.652,-1.388,32.864,-1.733,33.92,-1.793,34.528,-2.17,35.168,-1.209,35.715,-0.127,35.889,0.504,36.301,1.467,36.606,3.162,36.784,4.816,36.865,5.32,36.717,6.262,37.111,7.33,37.118,7.737,36.886,8.421,36.946,8.218,36.433,8.376,35.48,8.141,34.655,7.524,34.097,7.613,33.344,8.43,32.748,8.439,32.506,9.056,32.103,9.482,30.308,9.806,29.425,9.86,28.96,9.684,28.144,9.756,27.688,9.629,27.141,9.716,26.512,9.319,26.094,9.911,25.365,9.948,24.937,10.304,24.379,10.771,24.563,11.561,24.098,12.0,23.472,8.573,21.566,5.678,19.601,4.267,19.155,3.158,19.057,3.147,19.694,2.684,19.856,2.061,20.142,1.823,20.611,-1.55,22.793,-4.923,24.975,-8.684,27.396]]],["约旦",[[35.546,32.394,35.72,32.709,36.834,32.313,38.792,33.379,39.195,32.161,39.005,32.01,37.002,31.508,37.999,30.509,37.668,30.339,37.504,30.004,36.741,29.865,36.501,29.505,36.069,29.197,34.956,29.357,34.923,29.501,35.421,31.1,35.398,31.489,35.545,31.783,35.546,32.394]]],["阿拉伯联合酋长国",[[51.58,24.245,51.757,24.294,51.794,24.02,52.577,24.177,53.404,24.151,54.008,24.122,54.693,24.798,55.439,25.439,56.071,26.055,56.261,25.715,56.397,24.925,55.886,24.921,55.804,24.27,55.981,24.131,55.529,23.934,55.526,23.525,55.234,23.111,55.208,22.708,55.007,22.497,52.001,23.001,51.618,24.014,51.58,24.245]]],["卡塔尔",[[50.81,24.755,50.744,25.482,51.013,26.007,51.286,26.115,51.589,25.801,51.607,25.216,51.39,24.627,51.112,24.556,50.81,24.755]]],["科威特",[[47.975,29.976,48.183,29.534,48.094,29.306,48.416,28.552,47.709,28.526,47.46,29.003,46.569,29.099,47.303,30.059,47.975,29.976]]],["伊拉克",[[39.195,32.161,38.792,33.379,41.006,34.419,41.384,35.628,41.29,36.359,41.837,36.606,42.35,37.23,42.779,37.385,43.942,37.256,44.293,37.002,44.773,37.17,45.421,35.978,46.076,35.677,46.152,35.093,45.648,34.748,45.417,33.968,46.109,33.017,47.335,32.469,47.849,31.709,47.685,30.985,48.005,30.985,48.015,30.452,48.568,29.927,47.975,29.976,47.303,30.059,46.569,29.099,44.709,29.179,41.89,31.19,40.4,31.89,39.195,32.161]]],["阿曼",[[55.208,22.708,55.234,23.111,55.526,23.525,55.529,23.934,55.981,24.131,55.804,24.27,55.886,24.921,56.397,24.925,56.845,24.242,57.403,23.879,58.137,23.748,58.729,23.566,59.181,22.992,59.45,22.66,59.808,22.534,59.806,22.311,59.442,21.715,59.282,21.434,58.861,21.114,58.488,20.429,58.034,20.481,57.826,20.243,57.666,19.736,57.789,19.068,57.694,18.945,57.234,18.948,56.61,18.574,56.512,18.087,56.284,17.876,55.661,17.884,55.27,17.632,55.275,17.228,54.791,16.951,54.239,17.045,53.571,16.708,53.109,16.651,52.782,17.35,52.0,19.0,55.0,20.0,55.667,22.0,55.208,22.708],[56.261,25.715,56.071,26.055,56.362,26.396,56.486,26.309,56.391,25.896,56.261,25.715]]],["瓦努阿图",[[167.217,-15.892,167.845,-16.466,167.515,-16.598,167.18,-16.16,167.217,-15.892],[166.793,-15.669,166.65,-15.393,166.629,-14.626,167.108,-14.934,167.27,-15.74,167.001,-15.615,166.793,-15.669]]],["柬埔寨",[[102.585,12.187,102.348,13.394,102.988,14.226,104.281,14.417,105.219,14.273,106.044,13.881,106.496,14.571,107.383,14.202,107.615,13.536,107.491,12.337,105.811,11.568,106.25,10.962,105.2,10.889,104.334,10.487,103.497,10.633,103.091,11.154,102.585,12.187]]],["泰国",[[105.219,14.273,104.281,14.417,102.988,14.226,102.348,13.394,102.585,12.187,101.687,12.646,100.832,12.627,100.978,13.413,100.098,13.407,100.019,12.307,99.479,10.846,99.154,9.963,99.222,9.239,99.874,9.208,100.28,8.295,100.459,7.43,101.017,6.857,101.623,6.741,102.141,6.222,101.814,5.811,101.154,5.691,101.076,6.205,100.26,6.643,100.086,6.464,99.691,6.848,99.52,7.343,98.988,7.908,98.504,8.382,98.34,7.795,98.15,8.35,98.259,8.974,98.554,9.933,99.038,10.961,99.587,11.893,99.196,12.805,99.212,13.269,99.098,13.828,98.431,14.622,98.192,15.124,98.537,15.308,98.903,16.178,98.494,16.838,97.859,17.568,97.376,18.445,97.798,18.627,98.254,19.708,98.96,19.753,99.543,20.187,100.116,20.418,100.549,20.109,100.606,19.508,101.282,19.463,101.036,18.409,101.06,17.512,102.114,18.109,102.413,17.933,102.999,17.962,103.2,18.31,103.956,18.241,104.717,17.429,104.779,16.442,105.589,15.57,105.544,14.724,105.219,14.273]]],["老挝",[[107.383,14.202,106.496,14.571,106.044,13.881,105.219,14.273,105.544,14.724,105.589,15.57,104.779,16.442,104.717,17.429,103.956,18.241,103.2,18.31,102.999,17.962,102.413,17.933,102.114,18.109,101.06,17.512,101.036,18.409,101.282,19.463,100.606,19.508,100.549,20.109,100.116,20.418,100.329,20.786,101.18,21.437,101.27,21.202,101.803,21.174,101.652,22.318,102.17,22.465,102.755,21.675,103.204,20.767,104.435,20.759,104.823,19.887,104.183,19.625,103.897,19.265,105.095,18.667,105.926,17.485,106.556,16.604,107.313,15.909,107.565,15.202,107.383,14.202]]],["缅甸",[[100.116,20.418,99.543,20.187,98.96,19.753,98.254,19.708,97.798,18.627,97.376,18.445,97.859,17.568,98.494,16.838,98.903,16.178,98.537,15.308,98.192,15.124,98.431,14.622,99.098,13.828,99.212,13.269,99.196,12.805,99.587,11.893,99.038,10.961,98.554,9.933,98.457,10.675,98.765,11.441,98.428,12.033,98.51,13.122,98.104,13.64,97.778,14.837,97.597,16.101,97.165,16.929,96.506,16.427,95.369,15.714,94.808,15.803,94.189,16.038,94.533,17.277,94.325,18.214,93.541,19.366,93.663,19.727,93.078,19.855,92.369,20.671,92.303,21.475,92.652,21.324,92.673,22.041,93.166,22.278,93.06,22.703,93.286,23.044,93.325,24.079,94.107,23.851,94.553,24.675,94.603,25.162,95.155,26.001,95.125,26.574,96.419,27.265,97.134,27.084,97.052,27.699,97.403,27.883,97.327,28.262,97.912,28.336,98.246,27.747,98.683,27.509,98.712,26.744,98.672,25.919,97.725,25.084,97.605,23.897,98.66,24.063,98.899,23.143,99.532,22.949,99.241,22.118,99.983,21.743,100.417,21.559,101.15,21.85,101.18,21.437,100.329,20.786,100.116,20.418]]],["越南",[[104.334,10.487,105.2,10.889,106.25,10.962,105.811,11.568,107.491,12.337,107.615,13.536,107.383,14.202,107.565,15.202,107.313,15.909,106.556,16.604,105.926,17.485,105.095,18.667,103.897,19.265,104.183,19.625,104.823,19.887,104.435,20.759,103.204,20.767,102.755,21.675,102.17,22.465,102.707,22.709,103.505,22.704,104.477,22.819,105.329,23.352,105.811,22.977,106.725,22.794,106.567,22.218,107.043,21.812,108.05,21.552,106.715,20.697,105.882,19.752,105.662,19.058,106.427,18.004,107.362,16.697,108.269,16.08,108.877,15.277,109.335,13.426,109.2,11.667,108.366,11.008,107.221,10.364,106.405,9.531,105.158,8.6,104.795,9.241,105.076,9.918,104.334,10.487]]],["朝鲜民主主义人民共和国",[[130.78,42.22,130.78,42.22,130.78,42.22,130.78,42.22],[130.64,42.395,130.64,42.395,130.78,42.22,130.4,42.28,129.966,41.941,129.667,41.601,129.705,40.883,129.188,40.662,129.01,40.485,128.633,40.19,127.967,40.025,127.533,39.757,127.502,39.324,127.385,39.213,127.783,39.051,128.35,38.612,128.206,38.37,127.78,38.305,127.073,38.256,126.684,37.805,126.237,37.84,126.175,37.75,125.689,37.94,125.568,37.752,125.275,37.669,125.24,37.857,124.981,37.949,124.712,38.108,124.986,38.548,125.222,38.666,125.133,38.849,125.387,39.388,125.321,39.551,124.737,39.66,124.266,39.928,125.08,40.57,126.182,41.107,126.869,41.817,127.344,41.503,128.208,41.467,128.052,41.994,129.597,42.425,129.994,42.985,130.64,42.395]]],["大韩民国",[[126.175,37.75,126.237,37.84,126.684,37.805,127.073,38.256,127.78,38.305,128.206,38.37,128.35,38.612,129.213,37.432,129.46,36.784,129.468,35.632,129.091,35.082,128.186,34.89,127.387,34.476,126.486,34.39,126.374,34.935,126.559,35.685,126.117,36.725,126.86,36.894,126.175,37.75]]],["蒙古国",[[87.751,49.297,88.806,49.471,90.714,50.332,92.235,50.802,93.104,50.495,94.148,50.481,94.816,50.013,95.814,49.977,97.26,49.726,98.232,50.422,97.826,51.011,98.861,52.047,99.982,51.634,100.889,51.517,102.065,51.26,102.256,50.511,103.677,50.09,104.622,50.275,105.887,50.406,106.889,50.274,107.868,49.794,108.475,49.283,109.402,49.293,110.662,49.13,111.581,49.378,112.898,49.544,114.362,50.248,114.962,50.14,115.486,49.805,116.679,49.889,116.192,49.135,115.485,48.135,115.743,47.727,116.309,47.853,117.296,47.698,118.064,48.067,118.867,47.747,119.773,47.048,119.663,46.693,118.874,46.805,117.422,46.673,116.718,46.388,115.985,45.727,114.46,45.34,113.464,44.809,112.436,45.012,111.873,45.102,111.348,44.457,111.668,44.073,111.83,43.743,111.13,43.407,110.412,42.871,109.244,42.519,107.745,42.482,106.129,42.134,104.965,41.597,104.522,41.908,103.312,41.907,101.833,42.515,100.846,42.664,99.516,42.525,97.452,42.749,96.349,42.726,95.762,43.319,95.307,44.241,94.689,44.352,93.481,44.975,92.134,45.115,90.946,45.286,90.586,45.72,90.971,46.888,90.281,47.694,88.854,48.069,88.014,48.599,87.751,49.297]]],["印度",[[97.327,28.262,97.403,27.883,97.052,27.699,97.134,27.084,96.419,27.265,95.125,26.574,95.155,26.001,94.603,25.162,94.553,24.675,94.107,23.851,93.325,24.079,93.286,23.044,93.06,22.703,93.166,22.278,92.673,22.041,92.146,23.627,91.87,23.624,91.706,22.985,91.159,23.504,91.468,24.073,91.915,24.13,92.376,24.977,91.8,25.147,90.872,25.133,89.921,25.27,89.832,25.965,89.355,26.014,88.563,26.447,88.21,25.768,88.932,25.239,88.306,24.866,88.084,24.502,88.7,24.234,88.53,23.631,88.876,22.879,89.032,22.056,88.889,21.691,88.208,21.703,86.976,21.496,87.033,20.743,86.499,20.152,85.06,19.479,83.941,18.302,83.189,17.671,82.193,17.017,82.191,16.557,81.693,16.31,80.792,15.952,80.325,15.899,80.025,15.136,80.233,13.836,80.286,13.006,79.863,12.056,79.858,10.357,79.341,10.309,78.885,9.546,79.19,9.217,78.278,8.933,77.941,8.253,77.54,7.966,76.593,8.899,76.13,10.3,75.746,11.308,75.396,11.781,74.865,12.742,74.617,13.993,74.444,14.617,73.534,15.991,73.12,17.929,72.821,19.208,72.824,20.42,72.631,21.356,71.175,20.757,70.47,20.877,69.164,22.089,69.645,22.451,69.35,22.843,68.177,23.692,68.843,24.359,71.043,24.357,70.845,25.215,70.283,25.722,70.169,26.492,69.514,26.941,70.616,27.989,71.778,27.913,72.824,28.962,73.451,29.976,74.421,30.98,74.406,31.693,75.259,32.271,74.452,32.765,74.104,33.441,73.75,34.318,74.24,34.749,75.757,34.505,76.872,34.654,77.837,35.494,78.912,34.322,78.811,33.506,79.209,32.994,79.176,32.484,78.458,32.618,78.739,31.516,79.721,30.883,81.111,30.183,80.477,29.73,80.088,28.794,81.057,28.416,82.0,27.925,83.304,27.365,84.675,27.235,85.252,26.726,86.024,26.631,87.227,26.398,88.06,26.415,88.175,26.81,88.043,27.446,88.12,27.877,88.73,28.087,88.814,27.299,88.836,27.099,89.745,26.719,90.373,26.876,91.218,26.809,92.033,26.838,92.104,27.453,91.697,27.772,92.503,27.897,93.413,28.641,94.566,29.277,95.405,29.032,96.118,29.453,96.587,28.831,96.249,28.411,97.327,28.262]]],["孟加拉国",[[92.673,22.041,92.652,21.324,92.303,21.475,92.369,20.671,92.083,21.192,92.025,21.702,91.835,22.183,91.417,22.765,90.496,22.805,90.587,22.393,90.273,21.836,89.847,22.039,89.702,21.857,89.419,21.966,89.032,22.056,88.876,22.879,88.53,23.631,88.7,24.234,88.084,24.502,88.306,24.866,88.932,25.239,88.21,25.768,88.563,26.447,89.355,26.014,89.832,25.965,89.921,25.27,90.872,25.133,91.8,25.147,92.376,24.977,91.915,24.13,91.468,24.073,91.159,23.504,91.706,22.985,91.87,23.624,92.146,23.627,92.673,22.041]]],["不丹",[[91.697,27.772,92.104,27.453,92.033,26.838,91.218,26.809,90.373,26.876,89.745,26.719,88.836,27.099,88.814,27.299,89.476,28.043,90.016,28.296,90.731,28.065,91.259,28.041,91.697,27.772]]],["尼泊尔",[[88.12,27.877,88.043,27.446,88.175,26.81,88.06,26.415,87.227,26.398,86.024,26.631,85.252,26.726,84.675,27.235,83.304,27.365,82.0,27.925,81.057,28.416,80.088,28.794,80.477,29.73,81.111,30.183,81.526,30.423,82.328,30.115,83.337,29.464,83.899,29.32,84.235,28.84,85.012,28.643,85.823,28.204,86.955,27.974,88.12,27.877]]],["巴基斯坦",[[77.837,35.494,76.872,34.654,75.757,34.505,74.24,34.749,73.75,34.318,74.104,33.441,74.452,32.765,75.259,32.271,74.406,31.693,74.421,30.98,73.451,29.976,72.824,28.962,71.778,27.913,70.616,27.989,69.514,26.941,70.169,26.492,70.283,25.722,70.845,25.215,71.043,24.357,68.843,24.359,68.177,23.692,67.444,23.945,67.145,24.664,66.373,25.425,64.53,25.237,62.906,25.218,61.497,25.078,61.874,26.24,63.317,26.757,63.234,27.217,62.755,27.379,62.728,28.26,61.772,28.699,61.369,29.303,60.874,29.829,62.55,29.319,63.55,29.468,64.148,29.341,64.35,29.56,65.047,29.472,66.346,29.888,66.381,30.739,66.939,31.305,67.683,31.303,67.793,31.583,68.557,31.713,68.927,31.62,69.318,31.901,69.263,32.502,69.687,33.105,70.324,33.359,69.931,34.02,70.882,33.989,71.157,34.349,71.115,34.733,71.613,35.153,71.499,35.651,71.262,36.074,71.846,36.51,72.92,36.72,74.068,36.836,74.576,37.021,75.158,37.133,75.897,36.667,76.193,35.898,77.837,35.494]]],["阿富汗",[[66.519,37.363,67.076,37.356,67.83,37.145,68.136,37.023,68.859,37.344,69.196,37.151,69.519,37.609,70.117,37.588,70.271,37.735,70.376,38.138,70.807,38.486,71.348,38.259,71.239,37.953,71.542,37.906,71.449,37.066,71.845,36.738,72.193,36.948,72.637,37.048,73.26,37.495,73.949,37.422,74.98,37.42,75.158,37.133,74.576,37.021,74.068,36.836,72.92,36.72,71.846,36.51,71.262,36.074,71.499,35.651,71.613,35.153,71.115,34.733,71.157,34.349,70.882,33.989,69.931,34.02,70.324,33.359,69.687,33.105,69.263,32.502,69.318,31.901,68.927,31.62,68.557,31.713,67.793,31.583,67.683,31.303,66.939,31.305,66.381,30.739,66.346,29.888,65.047,29.472,64.35,29.56,64.148,29.341,63.55,29.468,62.55,29.319,60.874,29.829,61.781,30.736,61.699,31.38,60.942,31.548,60.864,32.183,60.536,32.981,60.964,33.529,60.528,33.676,60.803,34.404,61.211,35.65,62.231,35.271,62.985,35.404,63.194,35.857,63.983,36.008,64.546,36.312,64.746,37.112,65.589,37.305,65.746,37.661,66.217,37.394,66.519,37.363]]],["塔吉克斯坦",[[67.83,37.145,68.392,38.157,68.176,38.902,67.442,39.14,67.701,39.58,68.536,39.533,69.012,40.086,69.329,40.728,70.667,40.96,70.458,40.496,70.601,40.219,71.014,40.244,70.648,39.936,69.56,40.103,69.465,39.527,70.549,39.604,71.785,39.279,73.675,39.431,73.929,38.506,74.258,38.607,74.865,38.379,74.83,37.99,74.98,37.42,73.949,37.422,73.26,37.495,72.637,37.048,72.193,36.948,71.845,36.738,71.449,37.066,71.542,37.906,71.239,37.953,71.348,38.259,70.807,38.486,70.376,38.138,70.271,37.735,70.117,37.588,69.519,37.609,69.196,37.151,68.859,37.344,68.136,37.023,67.83,37.145]]],["吉尔吉斯斯坦",[[70.962,42.266,71.186,42.704,71.845,42.845,73.49,42.501,73.645,43.091,74.213,43.298,75.637,42.878,76.0,42.988,77.658,42.961,79.142,42.856,79.644,42.497,80.26,42.35,80.119,42.124,78.544,41.582,78.187,41.185,76.904,41.066,76.526,40.428,75.468,40.562,74.777,40.366,73.822,39.894,73.96,39.66,73.675,39.431,71.785,39.279,70.549,39.604,69.465,39.527,69.56,40.103,70.648,39.936,71.014,40.244,71.775,40.146,73.055,40.866,71.87,41.393,71.158,41.144,70.42,41.52,71.259,42.168,70.962,42.266]]],["土库曼斯坦",[[52.502,41.783,52.944,42.116,54.079,42.324,54.755,42.044,55.455,41.26,55.968,41.309,57.096,41.322,56.932,41.826,57.787,42.171,58.629,42.752,59.976,42.223,60.083,41.425,60.466,41.22,61.547,41.266,61.883,41.085,62.374,40.054,63.518,39.363,64.17,38.892,65.216,38.403,66.546,37.975,66.519,37.363,66.217,37.394,65.746,37.661,65.589,37.305,64.746,37.112,64.546,36.312,63.983,36.008,63.194,35.857,62.985,35.404,62.231,35.271,61.211,35.65,61.123,36.492,60.378,36.527,59.235,37.413,58.436,37.522,57.33,38.029,56.619,38.121,56.18,37.935,55.512,37.964,54.8,37.392,53.922,37.199,53.736,37.906,53.881,38.952,53.101,39.291,53.358,39.975,52.694,40.034,52.915,40.877,53.858,40.631,54.737,40.951,54.008,41.551,53.722,42.123,52.917,41.868,52.815,41.135,52.502,41.783]]],["伊朗",[[48.568,29.927,48.015,30.452,48.005,30.985,47.685,30.985,47.849,31.709,47.335,32.469,46.109,33.017,45.417,33.968,45.648,34.748,46.152,35.093,46.076,35.677,45.421,35.978,44.773,37.17,44.773,37.17,44.226,37.972,44.421,38.281,44.109,39.428,44.794,39.713,44.953,39.336,45.458,38.874,46.144,38.741,46.506,38.771,47.685,39.508,48.06,39.582,48.356,39.289,48.011,38.794,48.634,38.27,48.883,38.32,49.2,37.583,50.148,37.375,50.842,36.873,52.264,36.7,53.826,36.965,53.922,37.199,54.8,37.392,55.512,37.964,56.18,37.935,56.619,38.121,57.33,38.029,58.436,37.522,59.235,37.413,60.378,36.527,61.123,36.492,61.211,35.65,60.803,34.404,60.528,33.676,60.964,33.529,60.536,32.981,60.864,32.183,60.942,31.548,61.699,31.38,61.781,30.736,60.874,29.829,61.369,29.303,61.772,28.699,62.728,28.26,62.755,27.379,63.234,27.217,63.317,26.757,61.874,26.24,61.497,25.078,59.616,25.38,58.526,25.61,57.397,25.74,56.971,26.966,56.492,27.143,55.724,26.965,54.715,26.481,53.493,26.812,52.484,27.581,51.521,27.866,50.853,28.815,50.115,30.148,49.577,29.986,48.941,30.317,48.568,29.927]]],["叙利亚",[[35.72,32.709,35.701,32.716,35.836,32.868,35.821,33.277,36.066,33.825,36.612,34.202,36.448,34.594,35.998,34.645,35.905,35.41,36.15,35.822,36.418,36.041,36.685,36.26,36.739,36.818,37.067,36.623,38.168,36.901,38.7,36.713,39.523,36.716,40.673,37.091,41.212,37.074,42.35,37.23,41.837,36.606,41.29,36.359,41.384,35.628,41.006,34.419,38.792,33.379,36.834,32.313,35.72,32.709]]],["亚美尼亚",[[46.506,38.771,46.144,38.741,45.735,39.32,45.74,39.474,45.298,39.472,45.002,39.74,44.794,39.713,44.4,40.005,43.656,40.254,43.753,40.74,43.583,41.092,44.972,41.248,45.179,40.985,45.56,40.812,45.359,40.562,45.892,40.218,45.61,39.9,46.035,39.628,46.483,39.464,46.506,38.771]]],["瑞典",[[11.027,58.856,11.468,59.432,12.3,60.118,12.631,61.294,11.992,61.8,11.931,63.128,12.58,64.066,13.572,64.049,13.92,64.445,13.556,64.787,15.108,66.194,16.109,67.302,16.769,68.014,17.729,68.011,17.994,68.567,19.879,68.407,20.025,69.065,20.646,69.106,21.979,68.617,23.539,67.936,23.566,66.396,23.903,66.007,22.183,65.724,21.214,65.026,21.37,64.414,19.779,63.61,17.848,62.749,17.12,61.341,17.831,60.637,18.788,60.082,17.869,58.954,16.829,58.72,16.448,57.041,15.88,56.104,14.667,56.201,14.101,55.408,12.943,55.362,12.625,56.307,11.788,57.442,11.027,58.856]]],["白俄罗斯",[[28.177,56.169,29.23,55.918,29.372,55.67,29.896,55.789,30.874,55.551,30.972,55.082,30.758,54.812,31.384,54.157,31.791,53.975,31.731,53.794,32.406,53.618,32.694,53.351,32.305,53.133,31.498,53.167,31.305,53.074,31.54,52.742,31.786,52.102,31.786,52.102,30.928,52.042,30.619,51.823,30.555,51.32,30.157,51.416,29.255,51.368,28.993,51.602,28.618,51.428,28.242,51.572,27.454,51.592,26.338,51.832,25.328,51.911,24.553,51.888,24.005,51.617,23.527,51.578,23.508,52.024,23.199,52.487,23.799,52.691,23.805,53.09,23.528,53.47,23.484,53.912,24.451,53.906,25.536,54.282,25.768,54.847,26.588,55.167,26.494,55.615,27.102,55.783,28.177,56.169]]],["乌克兰",[[31.786,52.102,32.159,52.061,32.412,52.289,32.716,52.238,33.753,52.335,34.392,51.769,34.142,51.566,34.225,51.256,35.022,51.208,35.378,50.774,35.356,50.577,36.626,50.226,37.393,50.384,38.011,49.916,38.595,49.926,40.069,49.601,40.081,49.307,39.675,48.784,39.896,48.232,39.738,47.899,38.771,47.826,38.255,47.546,38.224,47.102,37.425,47.022,36.76,46.699,35.824,46.646,34.962,46.273,35.013,45.738,34.862,45.768,34.732,45.966,34.41,46.005,33.699,46.22,33.436,45.972,33.299,46.081,31.744,46.333,31.675,46.706,30.749,46.583,30.378,46.032,29.603,45.293,29.15,45.465,28.68,45.304,28.234,45.488,28.485,45.597,28.66,45.94,28.934,46.259,28.863,46.438,29.072,46.518,29.171,46.379,29.76,46.35,30.025,46.424,29.838,46.525,29.909,46.674,29.56,46.929,29.415,47.347,29.051,47.51,29.123,47.849,28.671,48.118,28.26,48.156,27.523,48.467,26.858,48.368,26.619,48.221,26.197,48.221,25.946,47.987,25.208,47.891,24.866,47.738,24.402,47.982,23.761,47.986,23.142,48.096,22.711,47.882,22.641,48.15,22.086,48.422,22.281,48.825,22.558,49.086,22.776,49.027,22.518,49.477,23.427,50.309,23.923,50.425,24.03,50.705,23.527,51.578,24.005,51.617,24.553,51.888,25.328,51.911,26.338,51.832,27.454,51.592,28.242,51.572,28.618,51.428,28.993,51.602,29.255,51.368,30.157,51.416,30.555,51.32,30.619,51.823,30.928,52.042,31.786,52.102]]],["波兰",[[23.484,53.912,23.528,53.47,23.805,53.09,23.799,52.691,23.199,52.487,23.508,52.024,23.527,51.578,24.03,50.705,23.923,50.425,23.427,50.309,22.518,49.477,22.776,49.027,22.558,49.086,21.608,49.47,20.888,49.329,20.416,49.431,19.825,49.217,19.321,49.572,18.91,49.436,18.853,49.496,18.393,49.989,17.649,50.049,17.555,50.362,16.869,50.474,16.719,50.216,16.176,50.423,16.239,50.698,15.491,50.785,15.017,51.107,14.607,51.745,14.685,52.09,14.438,52.625,14.075,52.981,14.353,53.248,14.12,53.757,14.803,54.051,16.363,54.513,17.623,54.852,18.621,54.683,18.696,54.439,19.661,54.426,20.892,54.313,22.731,54.328,23.244,54.221,23.484,53.912]]],["奥地利",[[16.98,48.123,16.904,47.715,16.341,47.713,16.534,47.496,16.202,46.852,16.012,46.684,15.137,46.659,14.632,46.432,13.806,46.509,12.376,46.768,12.153,47.115,11.165,46.942,11.049,46.751,10.443,46.894,9.932,46.921,9.48,47.103,9.633,47.348,9.594,47.525,9.896,47.58,10.402,47.302,10.545,47.566,11.426,47.524,12.141,47.703,12.621,47.672,12.933,47.468,13.026,47.638,12.884,48.289,13.243,48.416,13.596,48.877,14.339,48.555,14.901,48.964,15.253,49.039,16.03,48.734,16.499,48.786,16.96,48.597,16.88,48.47,16.98,48.123]]],["匈牙利",[[22.086,48.422,22.641,48.15,22.711,47.882,22.1,47.672,21.627,46.994,21.022,46.316,20.22,46.127,19.596,46.172,18.83,45.909,18.83,45.909,18.456,45.759,17.63,45.952,16.883,46.381,16.565,46.504,16.371,46.841,16.202,46.852,16.534,47.496,16.341,47.713,16.904,47.715,16.98,48.123,17.488,47.867,17.857,47.758,18.697,47.881,18.777,48.082,19.174,48.111,19.661,48.267,19.769,48.203,20.239,48.328,20.474,48.563,20.801,48.624,21.872,48.32,22.086,48.422]]],["摩尔多瓦",[[26.619,48.221,26.858,48.368,27.523,48.467,28.26,48.156,28.671,48.118,29.123,47.849,29.051,47.51,29.415,47.347,29.56,46.929,29.909,46.674,29.838,46.525,30.025,46.424,29.76,46.35,29.171,46.379,29.072,46.518,28.863,46.438,28.934,46.259,28.66,45.94,28.485,45.597,28.234,45.488,28.054,45.945,28.16,46.372,28.128,46.81,27.551,47.405,27.234,47.827,26.924,48.123,26.619,48.221]]],["罗马尼亚",[[28.234,45.488,28.68,45.304,29.15,45.465,29.603,45.293,29.627,45.035,29.142,44.82,28.838,44.914,28.558,43.707,27.97,43.812,27.242,44.176,26.065,43.943,25.569,43.688,24.101,43.741,23.332,43.897,22.945,43.824,22.657,44.235,22.474,44.409,22.706,44.578,22.459,44.703,22.145,44.478,21.562,44.769,21.484,45.181,20.874,45.416,20.762,45.735,20.22,46.127,21.022,46.316,21.627,46.994,22.1,47.672,22.711,47.882,23.142,48.096,23.761,47.986,24.402,47.982,24.866,47.738,25.208,47.891,25.946,47.987,26.197,48.221,26.619,48.221,26.924,48.123,27.234,47.827,27.551,47.405,28.128,46.81,28.16,46.372,28.054,45.945,28.234,45.488]]],["立陶宛",[[26.494,55.615,26.588,55.167,25.768,54.847,25.536,54.282,24.451,53.906,23.484,53.912,23.244,54.221,22.731,54.328,22.651,54.583,22.758,54.857,22.316,55.015,21.268,55.19,21.056,56.031,22.201,56.338,23.878,56.274,24.861,56.373,25.001,56.165,25.533,56.1,26.494,55.615]]],["拉脱维亚",[[27.288,57.475,27.77,57.244,27.855,56.759,28.177,56.169,27.102,55.783,26.494,55.615,25.533,56.1,25.001,56.165,24.861,56.373,23.878,56.274,22.201,56.338,21.056,56.031,21.09,56.784,21.582,57.412,22.524,57.753,23.318,57.006,24.121,57.026,24.313,57.793,25.165,57.97,25.603,57.848,26.464,57.476,27.288,57.475]]],["爱沙尼亚",[[27.981,59.475,27.981,59.475,28.132,59.301,27.42,58.725,27.717,57.792,27.288,57.475,26.464,57.476,25.603,57.848,25.165,57.97,24.313,57.793,24.429,58.383,24.061,58.257,23.427,58.613,23.34,59.187,24.604,59.466,25.864,59.611,26.949,59.446,27.981,59.475,27.981,59.475]]],["德国",[[14.12,53.757,14.353,53.248,14.075,52.981,14.438,52.625,14.685,52.09,14.607,51.745,15.017,51.107,14.571,51.002,14.307,51.117,14.056,50.927,13.338,50.733,12.967,50.484,12.24,50.266,12.415,49.969,12.521,49.547,13.031,49.307,13.596,48.877,13.243,48.416,12.884,48.289,13.026,47.638,12.933,47.468,12.621,47.672,12.141,47.703,11.426,47.524,10.545,47.566,10.402,47.302,9.896,47.58,9.594,47.525,8.523,47.831,8.317,47.614,7.467,47.621,7.594,48.333,8.099,49.018,6.658,49.202,6.186,49.464,6.243,49.902,6.043,50.128,6.157,50.804,5.989,51.852,6.589,51.852,6.843,52.228,7.092,53.144,6.905,53.482,7.1,53.694,7.936,53.748,8.122,53.528,8.801,54.021,8.572,54.396,8.526,54.963,9.282,54.831,9.922,54.983,9.94,54.597,10.95,54.364,10.939,54.009,11.956,54.196,12.518,54.47,13.647,54.076,14.12,53.757]]],["保加利亚",[[22.657,44.235,22.945,43.824,23.332,43.897,24.101,43.741,25.569,43.688,26.065,43.943,27.242,44.176,27.97,43.812,28.558,43.707,28.039,43.293,27.674,42.578,27.997,42.007,27.136,42.141,26.117,41.827,26.106,41.329,25.197,41.234,24.493,41.584,23.692,41.309,22.952,41.338,22.881,41.999,22.381,42.32,22.545,42.461,22.437,42.58,22.605,42.899,22.986,43.211,22.5,43.643,22.41,44.008,22.657,44.235]]],["希腊",[[26.29,35.3,26.165,35.005,24.725,34.92,24.735,35.085,23.515,35.28,23.7,35.705,24.247,35.368,25.025,35.425,25.769,35.354,25.745,35.18,26.29,35.3],[22.952,41.338,23.692,41.309,24.493,41.584,25.197,41.234,26.106,41.329,26.117,41.827,26.604,41.562,26.295,40.936,26.057,40.824,25.448,40.853,24.926,40.947,23.715,40.687,24.408,40.125,23.9,39.962,23.343,39.961,22.814,40.476,22.626,40.257,22.85,39.659,23.35,39.19,22.973,38.971,23.53,38.51,24.025,38.22,24.04,37.655,23.115,37.92,23.41,37.41,22.775,37.305,23.154,36.423,22.49,36.41,21.67,36.845,21.295,37.645,21.12,38.31,20.73,38.77,20.218,39.34,20.15,39.625,20.615,40.11,20.675,40.435,21.0,40.58,21.02,40.843,21.674,40.931,22.055,41.15,22.597,41.13,22.762,41.305,22.952,41.338]]],["土耳其",[[44.773,37.17,44.293,37.002,43.942,37.256,42.779,37.385,42.35,37.23,41.212,37.074,40.673,37.091,39.523,36.716,38.7,36.713,38.168,36.901,37.067,36.623,36.739,36.818,36.685,36.26,36.418,36.041,36.15,35.822,35.782,36.275,36.161,36.651,35.551,36.565,34.715,36.796,34.027,36.22,32.509,36.108,31.7,36.644,30.622,36.678,30.391,36.263,29.7,36.144,28.733,36.677,27.641,36.659,27.049,37.653,26.318,38.208,26.805,38.986,26.171,39.464,27.28,40.42,28.82,40.46,29.24,41.22,31.146,41.088,32.348,41.736,33.513,42.019,35.168,42.04,36.913,41.335,38.348,40.949,39.513,41.103,40.373,41.014,41.554,41.536,42.62,41.583,43.583,41.092,43.753,40.74,43.656,40.254,44.4,40.005,44.794,39.713,44.109,39.428,44.421,38.281,44.226,37.972,44.773,37.17,44.773,37.17],[26.117,41.827,27.136,42.141,27.997,42.007,28.116,41.623,28.988,41.3,28.806,41.055,27.619,41.0,27.192,40.691,26.358,40.152,26.043,40.618,26.057,40.824,26.295,40.936,26.604,41.562,26.117,41.827]]],["阿尔巴尼亚",[[21.02,40.843,21.0,40.58,20.675,40.435,20.615,40.11,20.15,39.625,19.98,39.695,19.96,39.915,19.406,40.251,19.319,40.727,19.404,41.41,19.54,41.72,19.372,41.878,19.372,41.878,19.304,42.196,19.738,42.688,19.802,42.5,20.071,42.589,20.284,42.32,20.523,42.218,20.59,41.855,20.59,41.855,20.463,41.515,20.605,41.086,21.02,40.843]]],["克罗地亚",[[16.565,46.504,16.883,46.381,17.63,45.952,18.456,45.759,18.83,45.909,19.073,45.522,19.39,45.237,19.005,44.86,18.553,45.082,17.862,45.068,17.002,45.234,16.535,45.212,16.318,45.004,15.959,45.234,15.75,44.819,16.24,44.351,16.456,44.041,16.916,43.668,17.297,43.446,17.675,43.029,18.56,42.65,18.45,42.48,18.45,42.48,17.51,42.85,16.93,43.21,16.015,43.507,15.174,44.243,15.376,44.318,14.92,44.738,14.902,45.076,14.259,45.234,13.952,44.802,13.657,45.137,13.679,45.484,13.715,45.5,14.412,45.466,14.595,45.635,14.935,45.472,15.328,45.452,15.324,45.732,15.672,45.834,15.769,46.238,16.565,46.504]]],["瑞士",[[9.594,47.525,9.633,47.348,9.48,47.103,9.932,46.921,10.443,46.894,10.363,46.484,9.923,46.315,9.183,46.44,8.966,46.037,8.49,46.005,8.317,46.164,7.756,45.824,7.274,45.777,6.844,45.991,6.5,46.43,6.023,46.273,6.037,46.726,6.769,47.288,6.737,47.542,7.192,47.45,7.467,47.621,8.317,47.614,8.523,47.831,9.594,47.525]]],["卢森堡",[[6.043,50.128,6.243,49.902,6.186,49.464,5.898,49.443,5.674,49.529,5.782,50.09,6.043,50.128]]],["比利时",[[6.157,50.804,6.043,50.128,5.782,50.09,5.674,49.529,4.799,49.985,4.286,49.907,3.588,50.379,3.123,50.78,2.658,50.797,2.514,51.149,3.315,51.346,3.315,51.346,3.315,51.346,4.047,51.267,4.974,51.475,5.607,51.037,6.157,50.804]]],["荷兰",[[6.905,53.482,7.092,53.144,6.843,52.228,6.589,51.852,5.989,51.852,6.157,50.804,5.607,51.037,4.974,51.475,4.047,51.267,3.315,51.346,3.315,51.346,3.83,51.621,4.706,53.092,6.074,53.51,6.905,53.482]]],["葡萄牙",[[-9.035,41.881,-8.672,42.135,-8.264,42.28,-8.013,41.791,-7.423,41.792,-7.251,41.918,-6.669,41.883,-6.389,41.382,-6.851,41.111,-6.864,40.331,-7.026,40.185,-7.067,39.712,-7.499,39.63,-7.098,39.03,-7.374,38.373,-7.029,38.076,-7.167,37.804,-7.537,37.429,-7.454,37.098,-7.856,36.838,-8.383,36.979,-8.899,36.869,-8.746,37.651,-8.84,38.266,-9.287,38.358,-9.527,38.737,-9.447,39.392,-9.048,39.755,-8.977,40.159,-8.769,40.761,-8.791,41.184,-8.991,41.543,-9.035,41.881]]],["西班牙",[[-7.454,37.098,-7.537,37.429,-7.167,37.804,-7.029,38.076,-7.374,38.373,-7.098,39.03,-7.499,39.63,-7.067,39.712,-7.026,40.185,-6.864,40.331,-6.851,41.111,-6.389,41.382,-6.669,41.883,-7.251,41.918,-7.423,41.792,-8.013,41.791,-8.264,42.28,-8.672,42.135,-9.035,41.881,-8.984,42.593,-9.393,43.027,-7.978,43.748,-6.754,43.568,-5.412,43.574,-4.348,43.403,-3.518,43.456,-1.901,43.423,-1.503,43.034,0.338,42.58,0.702,42.796,1.827,42.343,2.986,42.473,3.039,41.892,2.092,41.226,0.811,41.015,0.721,40.678,0.107,40.124,-0.279,39.31,0.111,38.739,-0.467,38.292,-0.683,37.642,-1.438,37.443,-2.146,36.674,-3.416,36.659,-4.369,36.678,-4.995,36.325,-5.377,35.947,-5.866,36.03,-6.237,36.368,-6.52,36.943,-7.454,37.098]]],["爱尔兰",[[-6.198,53.868,-6.033,53.153,-6.789,52.26,-8.562,51.669,-9.977,51.82,-9.166,52.865,-9.689,53.881,-8.328,54.665,-7.572,55.132,-7.366,54.596,-7.572,54.06,-6.954,54.074,-6.198,53.868]]],["新喀里多尼亚",[[165.78,-21.08,166.6,-21.7,167.12,-22.16,166.74,-22.4,166.19,-22.13,165.474,-21.68,164.83,-21.15,164.168,-20.445,164.03,-20.106,164.46,-20.12,165.02,-20.46,165.46,-20.8,165.78,-21.08]]],["SB",[[162.119,-10.483,162.399,-10.826,161.7,-10.82,161.32,-10.205,161.917,-10.447,162.119,-10.483],[161.68,-9.6,161.529,-9.784,160.788,-8.918,160.58,-8.32,160.92,-8.32,161.28,-9.12,161.68,-9.6],[160.852,-9.873,160.463,-9.895,159.849,-9.794,159.64,-9.64,159.703,-9.243,160.363,-9.4,160.689,-9.61,160.852,-9.873],[159.64,-8.02,159.875,-8.337,159.917,-8.538,159.134,-8.114,158.586,-7.755,158.211,-7.422,158.36,-7.32,158.82,-7.56,159.64,-8.02],[157.14,-7.022,157.538,-7.348,157.339,-7.405,156.902,-7.177,156.491,-6.766,156.543,-6.599,157.14,-7.022]]],["新西兰",[[176.886,-40.066,176.508,-40.605,176.012,-41.29,175.24,-41.688,175.068,-41.426,174.651,-41.282,175.228,-40.459,174.9,-39.909,173.824,-39.509,173.852,-39.147,174.575,-38.798,174.743,-38.028,174.697,-37.381,174.292,-36.711,174.319,-36.535,173.841,-36.122,173.054,-35.237,172.636,-34.529,173.007,-34.451,173.551,-35.006,174.329,-35.265,174.612,-36.156,175.337,-37.209,175.358,-36.526,175.809,-36.799,175.958,-37.555,176.763,-37.881,177.439,-37.961,178.01,-37.58,178.517,-37.695,178.275,-38.583,177.97,-39.166,177.207,-39.146,176.94,-39.45,177.033,-39.88,176.886,-40.066],[169.668,-43.555,170.525,-43.032,171.125,-42.513,171.57,-41.767,171.949,-41.514,172.097,-40.956,172.799,-40.494,173.02,-40.919,173.247,-41.332,173.958,-40.927,174.248,-41.349,174.249,-41.77,173.876,-42.233,173.223,-42.97,172.711,-43.372,173.08,-43.853,172.309,-43.866,171.453,-44.243,171.185,-44.897,170.617,-45.909,169.831,-46.356,169.332,-46.641,168.411,-46.62,167.764,-46.29,166.677,-46.22,166.509,-45.853,167.046,-45.111,168.304,-44.124,168.949,-43.936,169.668,-43.555]]],["澳大利亚",[[147.689,-40.808,148.289,-40.875,148.36,-42.062,148.017,-42.407,147.914,-43.212,147.565,-42.938,146.87,-43.635,146.663,-43.581,146.048,-43.55,145.432,-42.694,145.295,-42.034,144.718,-41.163,144.744,-40.704,145.398,-40.793,146.364,-41.138,146.909,-41.001,147.689,-40.808],[126.149,-32.216,125.089,-32.729,124.222,-32.959,124.029,-33.484,123.66,-33.89,122.811,-33.914,122.183,-34.003,121.299,-33.821,120.58,-33.93,119.894,-33.976,119.299,-34.509,119.007,-34.464,118.506,-34.747,118.025,-35.065,117.296,-35.025,116.625,-35.025,115.564,-34.386,115.027,-34.197,115.049,-33.623,115.545,-33.487,115.715,-33.26,115.679,-32.9,115.802,-32.205,115.69,-31.612,115.161,-30.602,114.997,-30.031,115.04,-29.461,114.642,-28.81,114.616,-28.516,114.174,-28.118,114.049,-27.335,113.477,-26.543,113.339,-26.117,113.778,-26.549,113.441,-25.621,113.937,-25.911,114.233,-26.298,114.216,-25.786,113.721,-24.999,113.625,-24.684,113.394,-24.385,113.502,-23.806,113.707,-23.56,113.843,-23.06,113.737,-22.475,114.15,-21.756,114.225,-22.517,114.648,-21.83,115.46,-21.495,115.947,-21.069,116.712,-20.702,117.166,-20.624,117.442,-20.747,118.23,-20.374,118.836,-20.263,118.988,-20.044,119.252,-19.953,119.805,-19.977,120.856,-19.684,121.4,-19.24,121.655,-18.705,122.242,-18.198,122.287,-17.799,122.313,-17.255,123.013,-16.405,123.434,-17.269,123.859,-17.069,123.503,-16.597,123.817,-16.111,124.258,-16.328,124.38,-15.567,124.926,-15.075,125.167,-14.68,125.67,-14.51,125.686,-14.231,126.125,-14.347,126.143,-14.096,126.583,-13.953,127.066,-13.818,138.805,-14.277,128.36,-14.869,128.986,-14.876,129.621,-14.97,129.41,-14.421,129.889,-13.619,130.339,-13.357,130.184,-13.108,130.618,-12.536,131.223,-12.184,131.735,-12.302,132.575,-12.114,132.557,-11.603,131.825,-11.274,132.357,-11.129,133.02,-11.376,133.551,-11.787,134.393,-12.042,134.679,-11.941,135.298,-12.249,135.883,-11.962,136.258,-12.049,136.492,-11.857,136.952,-12.352,136.685,-12.887,136.305,-13.291,135.962,-13.325,136.078,-13.724,135.784,-14.224,135.429,-14.715,135.5,-14.998,136.295,-15.55,137.065,-15.871,137.58,-16.215,138.303,-16.808,138.585,-16.807,139.109,-17.063,139.261,-17.372,140.215,-17.711,140.875,-17.369,141.071,-16.832,141.274,-16.389,141.398,-15.841,141.702,-15.045,141.563,-14.561,141.636,-14.27,141.52,-13.698,141.651,-12.945,141.843,-12.742,141.687,-12.408,141.929,-11.877,142.118,-11.328,142.144,-11.043,142.515,-10.668,142.797,-11.157,142.867,-11.785,143.116,-11.906,143.159,-12.326,143.522,-12.834,143.597,-13.4,143.562,-13.764,143.922,-14.548,144.564,-14.171,144.895,-14.594,145.375,-14.985,145.272,-15.428,145.485,-16.286,145.637,-16.785,145.889,-16.907,146.16,-17.762,146.064,-18.28,146.387,-18.958,147.471,-19.481,148.178,-19.956,148.848,-20.391,148.717,-20.633,149.289,-21.261,149.678,-22.343,150.077,-22.123,150.483,-22.556,150.727,-22.402,150.9,-23.462,151.609,-24.076,152.074,-24.458,152.855,-25.268,153.136,-26.071,153.162,-26.641,153.093,-27.26,153.569,-28.11,153.512,-28.995,153.339,-29.458,153.069,-30.35,153.09,-30.924,152.892,-31.64,152.45,-32.55,151.709,-33.041,151.344,-33.816,151.011,-34.31,150.714,-35.173,150.328,-35.672,150.075,-36.42,149.946,-37.109,149.997,-37.425,149.424,-37.773,148.305,-37.809,147.382,-38.219,146.922,-38.607,146.318,-39.036,145.49,-38.594,144.877,-38.417,145.032,-37.896,144.486,-38.085,143.61,-38.809,142.745,-38.538,142.178,-38.38,141.607,-38.309,140.639,-38.019,139.992,-37.403,139.807,-36.644,139.574,-36.138,139.083,-35.733,138.121,-35.612,138.449,-35.127,138.208,-34.385,137.719,-35.077,136.829,-35.261,137.352,-34.707,137.504,-34.13,137.89,-33.64,137.81,-32.9,136.997,-33.753,136.372,-34.095,135.989,-34.89,135.208,-34.479,135.239,-33.948,134.613,-33.223,134.086,-32.848,134.274,-32.617,132.991,-32.011,132.288,-31.983,131.326,-31.496,129.536,-31.59,128.241,-31.948,127.103,-32.282,126.149,-32.216]]],["斯里兰卡",[[81.788,7.523,81.637,6.482,81.218,6.197,80.348,5.968,79.872,6.763,79.695,8.201,80.148,9.824,80.839,9.268,81.304,8.564,81.788,7.523]]],["中华人民共和国",[[109.475,18.198,108.655,18.508,108.626,19.368,109.119,19.821,110.212,20.101,110.787,20.078,111.01,19.696,110.571,19.256,110.339,18.678,109.475,18.198],[80.26,42.35,80.18,42.92,80.866,43.18,79.966,44.918,81.947,45.317,82.459,45.54,83.18,47.33,85.164,47.001,85.72,47.453,85.768,48.456,86.599,48.549,87.36,49.215,87.751,49.297,88.014,48.599,88.854,48.069,90.281,47.694,90.971,46.888,90.586,45.72,90.946,45.286,92.134,45.115,93.481,44.975,94.689,44.352,95.307,44.241,95.762,43.319,96.349,42.726,97.452,42.749,99.516,42.525,100.846,42.664,101.833,42.515,103.312,41.907,104.522,41.908,104.965,41.597,106.129,42.134,107.745,42.482,109.244,42.519,110.412,42.871,111.13,43.407,111.83,43.743,111.668,44.073,111.348,44.457,111.873,45.102,112.436,45.012,113.464,44.809,114.46,45.34,115.985,45.727,116.718,46.388,117.422,46.673,118.874,46.805,119.663,46.693,119.773,47.048,118.867,47.747,118.064,48.067,117.296,47.698,116.309,47.853,115.743,47.727,115.485,48.135,116.192,49.135,116.679,49.889,117.879,49.511,119.288,50.143,119.279,50.583,120.182,51.644,120.738,51.964,120.726,52.516,120.177,52.754,121.003,53.251,122.246,53.432,123.571,53.459,125.068,53.161,125.946,52.793,126.564,51.784,126.939,51.354,127.287,50.74,127.657,49.76,129.398,49.441,130.582,48.73,130.987,47.79,132.507,47.789,133.374,48.183,135.026,48.478,134.501,47.578,134.112,47.212,133.77,46.117,133.097,45.144,131.883,45.321,131.025,44.968,131.289,44.112,131.145,42.93,130.634,42.903,130.64,42.395,129.994,42.985,129.597,42.425,128.052,41.994,128.208,41.467,127.344,41.503,126.869,41.817,126.182,41.107,125.08,40.57,124.266,39.928,122.868,39.638,122.131,39.17,121.055,38.897,121.586,39.361,121.377,39.75,122.169,40.422,121.64,40.946,120.769,40.593,119.64,39.898,119.023,39.252,118.043,39.204,117.533,38.738,118.06,38.061,118.878,37.897,118.912,37.448,119.703,37.156,120.823,37.87,121.711,37.481,122.358,37.454,122.52,36.931,121.104,36.651,120.637,36.111,119.665,35.61,119.151,34.91,120.228,34.36,120.62,33.377,121.229,32.46,121.908,31.692,121.892,30.949,121.264,30.676,121.504,30.143,122.092,29.833,121.938,29.018,121.684,28.226,121.126,28.136,120.395,27.053,119.585,25.741,118.657,24.547,117.282,23.625,115.891,22.783,114.764,22.668,114.153,22.224,113.807,22.548,113.241,22.051,111.844,21.55,110.785,21.397,110.444,20.341,109.89,20.282,109.628,21.008,109.864,21.395,108.523,21.715,108.05,21.552,107.043,21.812,106.567,22.218,106.725,22.794,105.811,22.977,105.329,23.352,104.477,22.819,103.505,22.704,102.707,22.709,102.17,22.465,101.652,22.318,101.803,21.174,101.27,21.202,101.18,21.437,101.15,21.85,100.417,21.559,99.983,21.743,99.241,22.118,99.532,22.949,98.899,23.143,98.66,24.063,97.605,23.897,97.725,25.084,98.672,25.919,98.712,26.744,98.683,27.509,98.246,27.747,97.912,28.336,97.327,28.262,96.249,28.411,96.587,28.831,96.118,29.453,95.405,29.032,94.566,29.277,93.413,28.641,92.503,27.897,91.697,27.772,91.259,28.041,90.731,28.065,90.016,28.296,89.476,28.043,88.814,27.299,88.73,28.087,88.12,27.877,86.955,27.974,85.823,28.204,85.012,28.643,84.235,28.84,83.899,29.32,83.337,29.464,82.328,30.115,81.526,30.423,81.111,30.183,79.721,30.883,78.739,31.516,78.458,32.618,79.176,32.484,79.209,32.994,78.811,33.506,78.912,34.322,77.837,35.494,76.193,35.898,75.897,36.667,75.158,37.133,74.98,37.42,74.83,37.99,74.865,38.379,74.258,38.607,73.929,38.506,73.675,39.431,73.96,39.66,73.822,39.894,74.777,40.366,75.468,40.562,76.526,40.428,76.904,41.066,78.187,41.185,78.544,41.582,80.119,42.124,80.26,42.35]]],["中华民国",[[121.778,24.394,121.176,22.791,120.747,21.971,120.22,22.815,120.106,23.556,120.695,24.538,121.495,25.295,121.951,24.998,121.778,24.394]]],["意大利",[[10.443,46.894,11.049,46.751,11.165,46.942,12.153,47.115,12.376,46.768,13.806,46.509,13.698,46.017,13.938,45.591,13.142,45.737,12.329,45.382,12.384,44.885,12.261,44.6,12.589,44.091,13.527,43.588,14.03,42.761,15.143,41.955,15.926,41.961,16.17,41.74,15.889,41.541,16.785,41.18,17.519,40.877,18.377,40.356,18.48,40.169,18.293,39.811,17.738,40.278,16.87,40.442,16.449,39.795,17.171,39.425,17.053,38.903,16.635,38.844,16.101,37.986,15.684,37.909,15.688,38.215,15.892,38.751,16.109,38.965,15.719,39.544,15.414,40.048,14.998,40.173,14.703,40.605,14.061,40.786,13.628,41.188,12.888,41.253,12.107,41.705,11.192,42.355,10.512,42.931,10.2,43.92,9.702,44.036,8.889,44.366,8.429,44.231,7.851,43.767,7.435,43.694,7.55,44.128,7.008,44.255,6.75,45.029,7.097,45.333,6.802,45.709,6.844,45.991,7.274,45.777,7.756,45.824,8.317,46.164,8.49,46.005,8.966,46.037,9.183,46.44,9.923,46.315,10.363,46.484,10.443,46.894],[14.761,38.144,15.52,38.231,15.16,37.444,15.31,37.134,15.1,36.62,14.335,36.997,13.827,37.105,12.431,37.613,12.571,38.126,13.741,38.035,14.761,38.144],[8.71,40.9,9.21,41.21,9.81,40.5,9.67,39.177,9.215,39.24,8.807,38.907,8.428,39.172,8.388,40.378,8.16,40.95,8.71,40.9]]],["丹麦",[[9.922,54.983,9.282,54.831,8.526,54.963,8.12,55.518,8.09,56.54,8.257,56.81,8.543,57.11,9.424,57.172,9.776,57.448,10.58,57.73,10.546,57.216,10.25,56.89,10.37,56.61,10.912,56.459,10.668,56.081,10.37,56.19,9.65,55.47,9.922,54.983],[12.371,56.111,12.69,55.61,12.09,54.8,11.044,55.365,10.904,55.78,12.371,56.111]]],["英国",[[-6.198,53.868,-6.954,54.074,-7.572,54.06,-7.366,54.596,-7.572,55.132,-6.734,55.173,-5.662,54.555,-6.198,53.868],[-3.094,53.405,-3.092,53.404,-2.945,53.985,-3.615,54.601,-3.63,54.615,-4.844,54.791,-5.083,55.062,-4.719,55.508,-5.048,55.784,-5.586,55.311,-5.645,56.275,-6.15,56.785,-5.787,57.819,-5.01,58.63,-4.211,58.551,-3.005,58.635,-4.074,57.553,-3.055,57.69,-1.959,57.685,-2.22,56.87,-3.119,55.974,-2.085,55.91,-2.006,55.805,-1.115,54.625,-0.43,54.464,0.185,53.325,0.47,52.93,1.682,52.74,1.56,52.1,1.051,51.807,1.45,51.289,0.55,50.766,-0.788,50.775,-2.49,50.5,-2.956,50.697,-3.617,50.228,-4.543,50.342,-5.245,49.96,-5.777,50.16,-4.31,51.21,-3.415,51.426,-3.423,51.427,-4.984,51.593,-5.267,51.991,-4.222,52.301,-4.77,52.84,-4.58,53.495,-3.094,53.405]]],["冰岛",[[-14.509,66.456,-14.74,65.809,-13.61,65.127,-14.91,64.364,-17.794,63.679,-18.656,63.496,-19.973,63.644,-22.763,63.96,-21.778,64.402,-23.955,64.891,-22.184,65.085,-22.227,65.379,-24.326,65.611,-23.651,66.263,-22.135,66.41,-20.576,65.732,-19.057,66.277,-17.799,65.994,-16.168,66.527,-14.509,66.456]]],["阿塞拜疆",[[46.405,41.861,46.686,41.827,47.373,41.22,47.816,41.151,47.987,41.406,48.584,41.809,49.11,41.282,49.619,40.573,50.085,40.526,50.393,40.257,49.569,40.176,49.395,39.399,49.223,39.049,48.857,38.815,48.883,38.32,48.634,38.27,48.011,38.794,48.356,39.289,48.06,39.582,47.685,39.508,46.506,38.771,46.483,39.464,46.035,39.628,45.61,39.9,45.892,40.218,45.359,40.562,45.56,40.812,45.179,40.985,44.972,41.248,45.217,41.411,45.963,41.124,46.502,41.064,46.638,41.182,46.145,41.723,46.405,41.861],[46.144,38.741,45.458,38.874,44.953,39.336,44.794,39.713,45.002,39.74,45.298,39.472,45.74,39.474,45.735,39.32,46.144,38.741]]],["格鲁吉亚",[[39.955,43.435,40.077,43.553,40.922,43.382,42.394,43.22,43.756,42.741,43.931,42.555,44.538,42.712,45.47,42.503,45.776,42.092,46.405,41.861,46.145,41.723,46.638,41.182,46.502,41.064,45.963,41.124,45.217,41.411,44.972,41.248,43.583,41.092,42.62,41.583,41.554,41.536,41.703,41.963,41.453,42.645,40.875,43.014,40.321,43.129,39.955,43.435]]],["菲律宾",[[120.834,12.704,120.323,13.466,121.18,13.43,121.527,13.07,121.262,12.206,120.834,12.704],[122.586,9.981,122.837,10.261,122.947,10.882,123.499,10.941,123.338,10.267,124.078,11.233,123.982,10.279,123.623,9.95,123.31,9.318,122.996,9.022,122.38,9.713,122.586,9.981],[126.377,8.415,126.479,7.75,126.537,7.189,126.197,6.274,125.831,7.294,125.364,6.786,125.683,6.05,125.397,5.581,124.22,6.161,123.939,6.885,124.244,7.361,123.61,7.834,123.296,7.419,122.826,7.457,122.085,6.899,121.92,7.192,122.312,8.035,122.942,8.316,123.488,8.693,123.841,8.24,124.601,8.514,124.765,8.96,125.471,8.987,125.412,9.76,126.223,9.286,126.307,8.782,126.377,8.415],[118.505,9.316,117.174,8.367,117.664,9.067,118.387,9.684,118.987,10.376,119.511,11.37,119.69,10.554,119.029,10.004,118.505,9.316],[122.337,18.225,122.174,17.81,122.516,17.094,122.252,16.262,121.663,15.931,121.505,15.125,121.729,14.328,122.259,14.218,122.701,14.337,123.95,13.782,123.855,13.238,124.181,12.998,124.077,12.537,123.298,13.028,122.929,13.553,122.671,13.186,122.035,13.784,121.126,13.637,120.629,13.858,120.679,14.271,120.992,14.525,120.693,14.757,120.564,14.396,120.07,14.971,119.921,15.406,119.884,16.364,120.286,16.035,120.39,17.599,120.716,18.505,121.321,18.504,121.938,18.219,122.246,18.479,122.337,18.225],[122.038,11.416,121.884,11.892,122.484,11.582,123.12,11.584,123.101,11.166,122.638,10.741,122.003,10.441,121.967,10.906,122.038,11.416],[125.503,12.163,125.783,11.046,125.012,11.311,125.033,10.976,125.277,10.359,124.802,10.135,124.76,10.838,124.459,10.89,124.303,11.495,124.891,11.416,124.878,11.794,124.267,12.558,125.227,12.536,125.503,12.163]]],["马来西亚",[[100.086,6.464,100.26,6.643,101.076,6.205,101.154,5.691,101.814,5.811,102.141,6.222,102.371,6.128,102.962,5.524,103.381,4.855,103.439,4.182,103.332,3.727,103.429,3.383,103.502,2.791,103.855,2.515,104.248,1.631,104.229,1.293,103.52,1.226,102.574,1.967,101.391,2.761,101.274,3.27,100.695,3.939,100.557,4.767,100.197,5.312,100.306,6.041,100.086,6.464],[117.882,4.138,117.015,4.306,115.866,4.307,115.519,3.169,115.134,2.821,114.621,1.431,113.806,1.218,112.86,1.498,112.38,1.41,111.798,0.904,111.159,0.976,110.514,0.773,109.83,1.338,109.663,2.006,110.396,1.664,111.169,1.851,111.37,2.697,111.797,2.886,112.996,3.102,113.713,3.894,114.204,4.526,114.66,4.008,114.87,4.348,115.347,4.317,115.406,4.955,115.451,5.448,116.221,6.143,116.725,6.925,117.13,6.928,117.643,6.422,117.689,5.987,118.348,5.709,119.182,5.408,119.111,5.016,118.44,4.967,118.618,4.478,117.882,4.138]]],["文莱",[[115.451,5.448,115.406,4.955,115.347,4.317,114.87,4.348,114.66,4.008,114.204,4.526,114.6,4.9,115.451,5.448]]],["斯洛文尼亚",[[13.806,46.509,14.632,46.432,15.137,46.659,16.012,46.684,16.202,46.852,16.371,46.841,16.565,46.504,15.769,46.238,15.672,45.834,15.324,45.732,15.328,45.452,14.935,45.472,14.595,45.635,14.412,45.466,13.715,45.5,13.938,45.591,13.698,46.017,13.806,46.509]]],["芬兰",[[28.592,69.065,28.446,68.365,29.977,67.698,29.055,66.944,30.218,65.806,29.544,64.949,30.445,64.204,30.036,63.553,31.516,62.868,31.14,62.358,30.211,61.78,28.07,60.504,28.07,60.504,28.07,60.504,26.255,60.424,24.497,60.057,22.87,59.846,22.291,60.392,21.322,60.72,21.545,61.705,21.059,62.607,21.536,63.19,22.443,63.818,24.731,64.902,25.398,65.111,25.294,65.534,23.903,66.007,23.566,66.396,23.539,67.936,21.979,68.617,20.646,69.106,21.245,69.37,22.356,68.842,23.662,68.891,24.736,68.65,25.689,69.092,26.18,69.825,27.732,70.164,29.016,69.766,28.592,69.065]]],["斯洛伐克",[[22.558,49.086,22.281,48.825,22.086,48.422,21.872,48.32,20.801,48.624,20.474,48.563,20.239,48.328,19.769,48.203,19.661,48.267,19.174,48.111,18.777,48.082,18.697,47.881,17.857,47.758,17.488,47.867,16.98,48.123,16.88,48.47,16.96,48.597,17.102,48.817,17.545,48.8,17.886,48.903,17.914,48.996,18.105,49.044,18.17,49.272,18.4,49.315,18.555,49.495,18.853,49.496,18.91,49.436,19.321,49.572,19.825,49.217,20.416,49.431,20.888,49.329,21.608,49.47,22.558,49.086]]],["捷克",[[15.017,51.107,15.491,50.785,16.239,50.698,16.176,50.423,16.719,50.216,16.869,50.474,17.555,50.362,17.649,50.049,18.393,49.989,18.853,49.496,18.555,49.495,18.4,49.315,18.17,49.272,18.105,49.044,17.914,48.996,17.886,48.903,17.545,48.8,17.102,48.817,16.96,48.597,16.499,48.786,16.03,48.734,15.253,49.039,14.901,48.964,14.339,48.555,13.596,48.877,13.031,49.307,12.521,49.547,12.415,49.969,12.24,50.266,12.967,50.484,13.338,50.733,14.056,50.927,14.307,51.117,14.571,51.002,15.017,51.107]]],["厄立特里亚",[[36.43,14.422,36.323,14.822,36.754,16.292,36.853,16.957,37.167,17.263,37.904,17.428,38.41,17.998,38.991,16.841,39.266,15.923,39.814,15.436,41.179,14.491,41.735,13.921,42.277,13.344,42.59,13.0,43.081,12.7,42.78,12.455,42.352,12.542,42.01,12.866,41.599,13.452,41.155,13.773,40.897,14.119,40.026,14.52,39.341,14.532,39.099,14.741,38.513,14.505,37.906,14.959,37.594,14.213,36.43,14.422]]],["日本",[[141.885,39.181,140.959,38.174,140.976,37.142,140.6,36.344,140.774,35.843,140.253,35.138,138.976,34.668,137.218,34.606,135.793,33.465,135.121,33.849,135.079,34.597,133.34,34.376,132.157,33.905,130.986,33.886,132.0,33.15,131.333,31.45,130.686,31.03,130.202,31.418,130.448,32.319,129.815,32.61,129.408,33.296,130.354,33.604,130.878,34.233,131.884,34.75,132.618,35.433,134.608,35.732,135.678,35.527,136.724,37.305,137.391,36.827,138.858,37.827,139.426,38.216,140.055,39.439,139.883,40.563,140.306,41.195,141.369,41.379,141.914,39.992,141.885,39.181],[144.613,43.961,145.321,44.385,145.543,43.262,144.06,42.988,143.184,41.995,141.611,42.679,141.067,41.585,139.955,41.57,139.818,42.564,140.312,43.333,141.381,43.389,141.672,44.772,141.968,45.551,143.143,44.51,143.91,44.174,144.613,43.961],[132.371,33.464,132.924,34.06,133.493,33.945,133.904,34.365,134.638,34.149,134.766,33.806,134.203,33.201,133.793,33.522,133.28,33.29,133.015,32.705,132.363,32.989,132.371,33.464]]],["巴拉圭",[[-58.166,-20.177,-57.871,-20.733,-57.937,-22.09,-56.882,-22.282,-56.473,-22.086,-55.798,-22.357,-55.611,-22.656,-55.518,-23.572,-55.401,-23.957,-55.028,-24.001,-54.653,-23.84,-54.293,-24.021,-54.293,-24.571,-54.429,-25.162,-54.625,-25.739,-54.789,-26.622,-55.696,-27.388,-56.487,-27.548,-57.61,-27.396,-58.618,-27.124,-57.634,-25.604,-57.777,-25.162,-58.807,-24.771,-60.029,-24.033,-60.847,-23.881,-62.685,-22.249,-62.291,-21.052,-62.266,-20.514,-61.786,-19.634,-60.044,-19.343,-59.115,-19.357,-58.183,-19.868,-58.166,-20.177]]],["也门",[[52.0,19.0,52.782,17.35,53.109,16.651,52.385,16.382,52.192,15.938,52.168,15.597,51.173,15.175,49.575,14.709,48.679,14.003,48.239,13.948,47.939,14.007,47.354,13.592,46.717,13.4,45.878,13.348,45.625,13.291,45.406,13.027,45.144,12.954,44.99,12.7,44.495,12.722,44.175,12.586,43.483,12.637,43.223,13.221,43.251,13.768,43.088,14.063,42.892,14.802,42.605,15.213,42.805,15.262,42.702,15.719,42.824,15.912,42.779,16.348,43.218,16.667,43.116,17.088,43.381,17.58,43.792,17.32,44.063,17.41,45.217,17.433,45.4,17.333,46.367,17.233,46.75,17.283,47.0,16.95,47.467,17.117,48.183,18.167,49.117,18.617,52.0,19.0]]],["沙特阿拉伯",[[34.956,29.357,36.069,29.197,36.501,29.505,36.741,29.865,37.504,30.004,37.668,30.339,37.999,30.509,37.002,31.508,39.005,32.01,39.195,32.161,40.4,31.89,41.89,31.19,44.709,29.179,46.569,29.099,47.46,29.003,47.709,28.526,48.416,28.552,48.808,27.69,49.3,27.461,49.471,27.11,50.152,26.69,50.213,26.277,50.113,25.944,50.24,25.608,50.527,25.328,50.661,25.0,50.81,24.755,51.112,24.556,51.39,24.627,51.58,24.245,51.618,24.014,52.001,23.001,55.007,22.497,55.208,22.708,55.667,22.0,55.0,20.0,52.0,19.0,49.117,18.617,48.183,18.167,47.467,17.117,47.0,16.95,46.75,17.283,46.367,17.233,45.4,17.333,45.217,17.433,44.063,17.41,43.792,17.32,43.381,17.58,43.116,17.088,43.218,16.667,42.779,16.348,42.65,16.775,42.348,17.076,42.271,17.475,41.754,17.833,41.221,18.672,40.939,19.486,40.248,20.175,39.802,20.339,39.139,21.292,39.024,21.987,39.066,22.58,38.493,23.688,38.024,24.079,37.484,24.285,37.155,24.858,37.209,25.085,36.932,25.603,36.64,25.826,36.249,26.57,35.64,27.377,35.13,28.063,34.632,28.059,34.788,28.607,34.832,28.957,34.956,29.357]]],["北塞浦路斯土耳其共和国",[[32.732,35.14,32.802,35.146,32.947,35.387,33.667,35.373,34.576,35.672,33.901,35.246,33.974,35.059,33.866,35.094,33.675,35.018,33.526,35.039,33.476,35.0,33.456,35.101,33.384,35.163,33.191,35.173,32.92,35.088,32.732,35.14]]],["塞浦路斯",[[32.732,35.14,32.92,35.088,33.191,35.173,33.384,35.163,33.456,35.101,33.476,35.0,33.526,35.039,33.675,35.018,33.866,35.094,33.974,35.059,34.005,34.978,32.98,34.572,32.49,34.702,32.257,35.103,32.732,35.14]]],["摩洛哥",[[-2.17,35.168,-1.793,34.528,-1.733,33.92,-1.388,32.864,-1.125,32.652,-1.308,32.263,-2.617,32.094,-3.069,31.724,-3.647,31.637,-3.69,30.897,-4.86,30.501,-5.242,30.0,-6.061,29.732,-7.059,29.579,-8.674,28.841,-8.666,27.656,-8.818,27.656,-8.795,27.121,-9.413,27.088,-9.735,26.861,-10.189,26.861,-10.551,26.991,-11.393,26.883,-11.718,26.104,-12.031,26.031,-12.501,24.77,-13.891,23.691,-14.221,22.31,-14.631,21.861,-14.751,21.501,-17.003,21.421,-17.02,21.422,-16.973,21.886,-16.589,22.158,-16.262,22.679,-16.326,23.018,-15.983,23.723,-15.426,24.359,-15.089,24.52,-14.825,25.104,-14.801,25.636,-14.44,26.254,-13.774,26.619,-13.14,27.64,-13.122,27.654,-12.619,28.038,-11.689,28.149,-10.901,28.832,-10.4,29.099,-9.565,29.934,-9.815,31.178,-9.435,32.038,-9.301,32.565,-8.657,33.24,-7.654,33.697,-6.913,34.11,-6.244,35.146,-5.93,35.76,-5.194,35.755,-4.591,35.331,-3.64,35.4,-2.604,35.179,-2.17,35.168]]],["埃及",[[36.866,22,32.9,22,29.02,22,25,22,25,25.683,25,29.239,24.7,30.044,24.958,30.662,24.803,31.089,25.165,31.569,26.495,31.586,27.458,31.321,28.45,31.026,28.914,30.87,29.683,31.187,30.095,31.473,30.977,31.556,31.688,31.43,31.96,30.934,32.192,31.26,32.994,31.024,33.773,30.967,34.265,31.219,34.265,31.219,34.823,29.761,34.923,29.501,34.642,29.099,34.427,28.344,34.155,27.823,33.921,27.649,33.588,27.971,33.137,28.418,32.423,29.851,32.32,29.76,32.735,28.705,33.349,27.7,34.105,26.142,34.474,25.599,34.795,25.034,35.692,23.927,35.494,23.752,35.526,23.102,36.691,22.205,36.866,22]]],["利比亚",[[25,22,25,20.003,23.85,20,23.838,19.58,19.849,21.495,15.861,23.41,14.851,22.863,14.144,22.491,13.581,23.041,12.0,23.472,11.561,24.098,10.771,24.563,10.304,24.379,9.948,24.937,9.911,25.365,9.319,26.094,9.716,26.512,9.629,27.141,9.756,27.688,9.684,28.144,9.86,28.96,9.806,29.425,9.482,30.308,9.97,30.539,10.057,30.962,9.95,31.376,10.637,31.761,10.945,32.082,11.432,32.369,11.489,33.137,12.663,32.793,13.083,32.879,13.919,32.712,15.246,32.265,15.714,31.376,16.612,31.182,18.021,30.764,19.086,30.266,19.574,30.526,20.053,30.986,19.82,31.752,20.134,32.238,20.855,32.707,21.543,32.843,22.896,32.639,23.237,32.191,23.609,32.187,23.927,32.017,24.921,31.899,25.165,31.569,24.803,31.089,24.958,30.662,24.7,30.044,25,29.239,25,25.683,25,22]]],["埃塞俄比亚",[[47.789,8.003,44.964,5.002,43.661,4.958,42.77,4.253,42.129,4.234,41.855,3.919,41.172,3.919,40.768,4.257,39.855,3.839,39.559,3.422,38.893,3.501,38.671,3.616,38.437,3.589,38.121,3.599,36.855,4.448,36.159,4.448,35.817,4.777,35.817,5.338,35.298,5.506,34.707,6.594,34.25,6.826,34.075,7.226,33.568,7.713,32.954,7.785,33.295,8.355,33.825,8.379,33.975,8.685,33.962,9.584,34.257,10.63,34.731,10.91,34.832,11.319,35.26,12.083,35.864,12.578,36.27,13.563,36.43,14.422,37.594,14.213,37.906,14.959,38.513,14.505,39.099,14.741,39.341,14.532,40.026,14.52,40.897,14.119,41.155,13.773,41.599,13.452,42.01,12.866,42.352,12.542,42,12.1,41.662,11.631,41.74,11.355,41.756,11.051,42.314,11.034,42.555,11.105,42.777,10.927,42.559,10.573,42.928,10.022,43.297,9.54,43.679,9.184,46.948,7.997,47.789,8.003]]],["吉布提",[[42.352,12.542,42.78,12.455,43.081,12.7,43.318,12.39,43.286,11.975,42.716,11.736,43.145,11.462,42.777,10.927,42.555,11.105,42.314,11.034,41.756,11.051,41.74,11.355,41.662,11.631,42,12.1,42.352,12.542]]],["索馬利蘭",[[48.948,11.411,48.948,11.411,48.942,11.394,48.938,10.982,48.938,9.973,48.938,9.452,48.487,8.838,47.789,8.003,46.948,7.997,43.679,9.184,43.297,9.54,42.928,10.022,42.559,10.573,42.777,10.927,43.145,11.462,43.471,11.278,43.667,10.864,44.118,10.446,44.614,10.442,45.557,10.698,46.645,10.817,47.526,11.127,48.022,11.193,48.379,11.375,48.948,11.411,48.948,11.411]]],["乌干达",[[33.904,-0.95,31.866,-1.027,30.77,-1.015,30.419,-1.135,29.822,-1.443,29.579,-1.341,29.588,-0.587,29.82,-0.205,29.876,0.597,30.086,1.062,30.469,1.584,30.853,1.849,31.174,2.204,30.773,2.34,30.834,3.509,30.834,3.509,31.246,3.782,31.881,3.558,32.686,3.792,33.39,3.79,34.005,4.25,34.479,3.556,34.596,3.054,35.036,1.906,34.672,1.177,34.18,0.515,33.894,0.11,33.904,-0.95]]],["卢旺达",[[30.419,-1.135,30.816,-1.699,30.758,-2.287,30.47,-2.414,30.47,-2.414,29.938,-2.348,29.632,-2.918,29.025,-2.839,29.117,-2.292,29.255,-2.215,29.292,-1.62,29.579,-1.341,29.822,-1.443,30.419,-1.135]]],["BA",[[18.56,42.65,17.675,43.029,17.297,43.446,16.916,43.668,16.456,44.041,16.24,44.351,15.75,44.819,15.959,45.234,16.318,45.004,16.535,45.212,17.002,45.234,17.862,45.068,18.553,45.082,19.005,44.86,19.005,44.86,19.368,44.863,19.118,44.423,19.6,44.038,19.454,43.568,19.219,43.524,19.032,43.433,18.706,43.2,18.56,42.65]]],["北马其顿",[[22.381,42.32,22.881,41.999,22.952,41.338,22.762,41.305,22.597,41.13,22.055,41.15,21.674,40.931,21.02,40.843,20.605,41.086,20.463,41.515,20.59,41.855,20.59,41.855,20.717,41.847,20.762,42.052,21.353,42.207,21.577,42.245,21.917,42.304,22.381,42.32]]],["RS",[[18.83,45.909,18.83,45.909,19.596,46.172,20.22,46.127,20.762,45.735,20.874,45.416,21.484,45.181,21.562,44.769,22.145,44.478,22.459,44.703,22.706,44.578,22.474,44.409,22.657,44.235,22.41,44.008,22.5,43.643,22.986,43.211,22.605,42.899,22.437,42.58,22.545,42.461,22.381,42.32,21.917,42.304,21.577,42.245,21.543,42.32,21.663,42.439,21.775,42.683,21.633,42.677,21.439,42.863,21.274,42.91,21.143,43.069,20.957,43.131,20.814,43.272,20.635,43.217,20.497,42.885,20.258,42.813,20.34,42.899,19.959,43.106,19.63,43.214,19.484,43.352,19.219,43.524,19.454,43.568,19.6,44.038,19.118,44.423,19.368,44.863,19.005,44.86,19.005,44.86,19.39,45.237,19.073,45.522,18.83,45.909]]],["黑山",[[20.071,42.589,19.802,42.5,19.738,42.688,19.304,42.196,19.372,41.878,19.162,41.955,18.882,42.282,18.45,42.48,18.56,42.65,18.706,43.2,19.032,43.433,19.219,43.524,19.484,43.352,19.63,43.214,19.959,43.106,20.34,42.899,20.258,42.813,20.071,42.589]]],["コソボ共和国",[[20.59,41.855,20.523,42.218,20.284,42.32,20.071,42.589,20.258,42.813,20.497,42.885,20.635,43.217,20.814,43.272,20.957,43.131,21.143,43.069,21.274,42.91,21.439,42.863,21.633,42.677,21.775,42.683,21.663,42.439,21.543,42.32,21.577,42.245,21.353,42.207,20.762,42.052,20.717,41.847,20.59,41.855]]],["特立尼达和多巴哥",[[-61.68,10.76,-61.105,10.89,-60.895,10.855,-60.935,10.11,-61.77,10,-61.95,10.09,-61.66,10.365,-61.68,10.76]]],["SSD",[[30.834,3.509,29.953,4.174,29.716,4.601,29.159,4.389,28.697,4.455,28.429,4.287,27.98,4.408,27.374,5.234,27.213,5.551,26.466,5.947,26.213,6.547,25.797,6.979,25.124,7.5,25.115,7.825,24.567,8.229,23.887,8.62,24.194,8.729,24.537,8.918,24.795,9.81,25.07,10.274,25.791,10.411,25.962,10.136,26.477,9.553,26.752,9.467,27.113,9.639,27.834,9.604,27.971,9.398,28.967,9.398,29.001,9.604,29.516,9.793,29.619,10.085,29.997,10.291,30.838,9.707,31.353,9.81,31.851,10.531,32.4,11.081,32.314,11.681,32.074,11.973,32.675,12.025,32.743,12.248,33.207,12.179,33.087,11.441,33.207,10.72,33.722,10.325,33.842,9.982,33.825,9.484,33.963,9.464,33.975,8.685,33.825,8.379,33.295,8.355,32.954,7.785,33.568,7.713,34.075,7.226,34.25,6.826,34.707,6.594,35.298,5.506,34.62,4.847,34.005,4.25,33.39,3.79,32.686,3.792,31.881,3.558,31.246,3.782,30.834,3.509]]]]
const blueInk=['#6d3baa','#9447c7','#8c4dec','#aa76f5','#ef7fc0','#b174e7','#ff9abe','#ef6bac','#eca4eb']
const violet=['#b675fe','#f97dbd','#c879eb','#ff9aca','#ae78f9','#f594cf','#953edd','#ff82a7','#cf67e1']
const fullCircle=Math.PI*2
const seed=n=>{const k=Math.sin(n*13.527+1.375)*14258.345;return k-Math.floor(k)}
const smoothRise=x=>1-Math.pow(1-clamp(x),3)
const hues=Array.from({length:128},(_,i)=>{
 const z=i/127
 const palette=[[63,24,118],[116,55,204],[157,78,232],[210,93,226],[243,110,197],[254,141,183],[255,188,214]]
 const a=z*(palette.length-1),k=Math.min(palette.length-2,Math.floor(a))
 return palette[k].map((v,i)=>Math.round(mix(v,palette[k+1][i],a-k)))
})
const heat=(v,bright=1)=>'rgb('+hues[Math.round(clamp(v)*127)].map(k=>Math.min(255,Math.round(k*bright))).join(',')+')'
const mapPaths=chartMap.map(([name,polys])=>{
 const f=new Path2D()
 for(const a of polys){
  for(let i=0;i<a.length;i+=2){
   const x=240+a[i]*1.046,y=131-a[i+1]*1.02
   if(i===0)f.moveTo(x,y);else f.lineTo(x,y)
  }
  f.closePath()
 }
 return [name,f]
})
function drawPlot(canvas,type,clock,age,hover,big=false){
 const g=canvas.getContext('2d')
 const {cos,sin,PI,exp,abs,max,min}=Math
 const C=fullCircle,t=clock
 const scale=min(canvas.width/480,canvas.height/264)
 const tx=(canvas.width-480*scale)*.5,ty=(canvas.height-264*scale)*.5
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height)
 g.setTransform(scale,0,0,scale,tx,ty)
 let closest=1e7,tip=null
 const mx=hover?(hover.x*canvas.width-tx)/scale:0,my=hover?(hover.y*canvas.height-ty)/scale:0
 function track(x,y,value,index){
   if(!hover)return
   const d=(mx-x)**2+(my-y)**2
   if(d<closest){closest=d;tip={x,y,text:(index?index+'  ·  ':'')+value}}
 }
 const grow=d=>reduce?1:smoothRise((age-.29*d)/1.08)
 const gradient=(x,y,u,v,...colors)=>{
  const a=g.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>a.addColorStop(i/(colors.length-1),s));return a
 }
 const point=(x,y,r,c)=>{if(r<=0)return;g.beginPath();g.arc(x,y,r,0,C);g.fillStyle=c;g.fill()}
 function shape(vertices,c,stroke,lw=1,closed=true){
  if(!vertices.length)return
  g.beginPath();g.moveTo(...vertices[0])
  for(let i=1;i<vertices.length;i++)g.lineTo(...vertices[i])
  if(closed)g.closePath()
  if(c){g.fillStyle=c;g.fill()}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}
 }
 const stroke=(p,c,w)=>shape(p,null,c,w,false)
 function floor(x=240,y=214,rx=167,ry=20,power=.20){
  g.save();g.translate(x,y);g.scale(rx,ry)
  const stop=g.createRadialGradient(0,0,0,0,0,1)
  stop.addColorStop(0,'rgba(3,0,15,'+power+')');stop.addColorStop(1,'rgba(0,0,0,0)')
  point(0,0,1,stop);g.restore()
 }
 function box(x,y,w,h,v,deep=8){
  if(h<.2||w<=0)return
  const d=deep,dy=-d*.57
  g.fillStyle=gradient(x,y,x+w*.25,y+h,heat(v,1.23),heat(v,.92),heat(v,.55))
  g.fillRect(x,y,w,h)
  shape([[x+w-.2,y],[x+w+d,y+dy],[x+w+d,y+h+dy],[x+w-.2,y+h]],heat(v,.61))
  shape([[x,y+.3],[x+d,y+dy],[x+w+d,y+dy],[x+w,y+.3]],heat(v,1.45),'#ffffff4d',.46)
 }
 function orb3(x,y,r,v){
  if(r<.08)return
  const m=g.createRadialGradient(x-.28*r,y-.47*r,0,x,y,r)
  m.addColorStop(0,'#f3faff');m.addColorStop(.24,heat(v,1.5));m.addColorStop(.70,heat(v));m.addColorStop(1,heat(v,.6))
  g.save();g.shadowOffsetY=r*.17;g.shadowBlur=Math.min(14,r*.54);g.shadowColor='#9329bf59'
  point(x,y,r,m);g.restore()
 }
 const angle=hover?(mx-240)*.00086:0,amplitude=reduce?0:1
 const move=(i,amp=1)=>amp*amplitude*sin(i*1.51+t*1.32)
 g.lineJoin='round';g.lineCap='round'
 if(type==='voxel3D'||type==='surface'){
  const voxel=type==='voxel3D',sz=voxel?(big?112:72):38,rows=voxel?(big?69:46):29
  const yaw=.64+angle+.045*sin(t*.65),cs=cos(yaw),sn=sin(yaw)
  const coord=(x,z,h)=>[240+259*x*cs-195*z*sn,164+(259*x*sn+195*z*cs)*.348-h]
  const project=(i,j)=>{
   const x=i/sz-.5,z=j/rows-.5
   const ripple=.011*cos(t+i*.18+j*.4)
   let levels
   if(voxel){
    const env=exp(-15.5*(x*x+z*z))
    const core=exp(-185*((x+.06)**2+(z-.04)**2))+.57*exp(-98*((x-.058)**2+(z+.052)**2))
    levels=(core*.51+env*(.18+.27*seed(i*171+j))+.021*seed(j*141+i))*(.91+.11*sin(t*1.55-i*.124-j*.063))
    levels+=.054*exp(-62*((x-.28)**2+(z+.1)**2))
   }else levels=.30+.19*sin(x*8.+t*.51)*cos(7*z+.3)+.62*exp(-36*((x+.2)**2+(z+.14)**2))-.16*exp(-50*((x-.23)**2+(z-.13)**2))
   const ph=clamp(levels+(voxel?0:ripple))
   const h=3.8+ph*(voxel?142:128)*grow((i+j)/(sz+rows))
   return [coord(x,z,h),ph,h]
  }
  floor(239,177,180,76,.20)
  shape([coord(-.5,-.5,1),coord(.5,-.5,1),coord(.5,.5,1),coord(-.5,.5,1)],'#4b1c79')
  if(voxel){
   const ax=259*cs/sz,bx=-195*sn/rows,ay=259*sn*.348/sz,by=195*cs*.348/rows
   const lut=Array.from({length:64},(_,i)=>[heat(i/63,1.46),heat(i/63,.98),heat(i/63,.65)])
   const side=g.createLinearGradient(210,32,212,205)
   side.addColorStop(0,'#fff0fc');side.addColorStop(.51,'#f47ac6');side.addColorStop(1,'#5627bd')
   for(let j=0;j<rows;j++)for(let i=0;i<sz;i++){
    const [[x,y],ph,h]=project(i,j)
    const v=clamp(.01+ph*1.06+(seed(i*3.8+j*12.7)-.25)*.105+.13*cos((i-j)*.125+t))
    const [lid,face,dark]=lut[Math.round(v*63)]
    g.beginPath();g.moveTo(x+bx,y+by);g.lineTo(x+bx+ax,y+by+ay);g.lineTo(x+bx+ax,y+by+ay+h+.6);g.lineTo(x+bx,y+by+h+.5);g.closePath()
    g.fillStyle=ph>.3?side:face;g.fill()
    g.beginPath();g.moveTo(x+ax,y+ay);g.lineTo(x+ax+bx-.12,y+ay+by);g.lineTo(x+ax+bx-.12,y+ay+by+h+.4);g.lineTo(x+ax,y+ay+h+.5);g.closePath();g.fillStyle=dark;g.fill()
    shape([[x,y],[x+ax,y+ay],[x+ax+bx,y+ay+by],[x+bx,y+by]],lid)
    if(hover&&i%2===0&&j%2===0)track(x,y,Math.round(ph*1000),'X '+i+'  Y '+j)
   }
  }else{
   const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:sz+1},(_,i)=>project(i,j)))
   for(let j=1;j<=rows;j++)for(let i=1;i<=sz;i++){
    const [p,v]=grid[j][i]
    shape([grid[j-1][i-1][0],grid[j-1][i][0],p,grid[j][i-1][0]],heat(v,1.07),'#ffe1fa8a',.67)
    track(...p,Math.round(v*100),'X '+i+'  Y '+j)
   }
  }
 }else if(['pie','doughnut','radialGauge','rose','sunburst'].includes(type)){
  const rose=type==='rose',sun=type==='sunburst',gauge=type==='radialGauge'
  const squash=gauge?.91:rose?.69:.609
  const yaw=angle*.78+.07*sin(t*.57)
  const rad=(r,a,h=0)=>[240+r*cos(a+yaw),124+squash*r*sin(a+yaw)-h]
  floor(240,196,157,39,.32)
  function arc(inner,outer,a,b,h,v,thick=18){
    if(b<=a||outer<=inner)return
    const n=Math.ceil((b-a)*26)+1
    const pts=(radius,lift)=>Array.from({length:n+1},(_,i)=>rad(radius,a+(b-a)*i/n,lift))
    const cap=[...pts(outer,h),...pts(inner,h).reverse()]
    shape([...pts(outer,h-thick),...pts(inner,h-thick).reverse()],heat(v,.52))
    for(let i=0;i<n;i++){
      const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n,o=sin((p+q)*.5+yaw)>0
      const r=o?outer:inner,c=heat(v,.57+.19*cos(p+.52))
      shape([rad(r,p,h),rad(r,q,h),rad(r,q,h-thick),rad(r,p,h-thick)],c,c,.48)
    }
    for(const p of [a,b])shape([rad(inner,p,h),rad(outer,p,h),rad(outer,p,h-thick),rad(inner,p,h-thick)],heat(v,.66))
    shape(cap,gradient(140,20,315,188,heat(v,1.46),heat(v,1.09),heat(v,.85)),'#fff7',.7)
  }
  const values=[39,25,17,12,7],parts=[]
  if(gauge){
   for(let j=0;j<4;j++){
    const R=107-j*23,score=[87,66,48,73][j]
    g.beginPath();g.ellipse(240,124,R-8,(R-8)*squash,0,0,C);g.strokeStyle='#744a8b';g.lineWidth=15;g.stroke()
    const to=-PI*.5+(score*.01+.034*move(j))*C*grow(j/4)
    arc(R-16,R,-PI*.5,to,3,[.29,.51,.7,.94][j],5)
    track(...rad(R-9,to),score+'%','0'+(j+1))
   }
  }else{
   const n=rose?20:5
   let a=-1.46
   for(let i=0;i<n;i++){
    const b=a+C*(rose?1/n:values[i]/100)
    const v=rose?.45+.46*cos(i*.36):[.24,.48,.65,.86,.985][i]
    const e=grow(i/n),outer=rose?30+(40+seed(i+4)*52+14*move(i*.27))*e:sun?76:124
    const h=rose?10+(seed(i+2)*19+move(i,3))*e:10+move(i,4)
    const end=a+(b-a)*e-.012
    const center=(a+b)*.5
    parts.push([type==='pie'?0:rose?22:sun?33:64,outer,a+.012,end,h,v,rose?16:25])
    if(sun)for(let k=0;k<4;k++){
      const step=(b-a)/4
      parts.push([80,127,a+step*k+.01,a+step*(k+e)-.01,8,(v+.16*k)%1,21])
    }
    track(...rad(outer*.89,center,h),rose?Math.round(outer):values[i]+'%',String(i+1).padStart(2,'0'));a=b
   }
   parts.sort((a,b)=>sin((a[2]+a[3])*.5+yaw)-sin((b[2]+b[3])*.5+yaw)).forEach(a=>arc(...a))
  }
 }else if(type==='stream'||type==='ridge'||type==='area'||type==='line'){
  const stream=type==='stream',ridge=type==='ridge',plain=type==='line'
  const N=ridge?9:stream?7:3,pts=big?132:80
  const curves=Array.from({length:N},()=>[])
  floor(240,206,187,20,.12)
  for(let j=0;j<=pts;j++){
   const x=j/pts,values=[]
   for(let i=0;i<N;i++){
    const bell=exp(-1*((x-(.25+.064*i+.064*sin(.59*t+i)))/.16)**2)
    const value=stream?(5+15*bell+7*(1+cos(12*x+i*.9+t*.77)))*(1-.7*abs(2*x-1)**3):ridge?(5+96*bell+46*exp(-1*((x-.34-.036*sin(i))/ .12)**2)+9*sin(25*x+i*.45+t))*sin(x*PI)**.65:90+35*cos(9*x+i*2+t*.5)+17*sin(19*x+i*2.6+t*.52)+37*x-i*14
    values.push(value*grow(x*.77+i*.02))
   }
   let y=125+values.reduce((a,b)=>a+b,0)*.5
   for(let i=0;i<N;i++){
    const px=(ridge?67:46)+x*(ridge?284:388)+(ridge?(N-i-1)*7:0)
    const py=stream?y-values[i]:(ridge?150+i*9:211)-values[i]
    curves[i].push([px,py,stream?y:ridge?150+i*9:211])
    if(stream)y=py
    if(j%5===0)track(px,py,Math.round(values[i]),'系列 '+(i+1))
   }
  }
  for(let i=0;i<N;i++){
    const path=curves[i],top=path.map(([x,y])=>[x,y]),bottom=path.map(([x,y,b])=>[x,b]).reverse()
    const v=N===3?[.28,.49,.89][i]:(i+.4)/N
    const color=heat(v)
    g.save()
    if(!plain){
      const grad=stream?gradient(47,0,434,0,heat(v,.65),heat(v,1.34),heat(v,.86)):gradient(0,38,0,220,color+'',violet[i%8]+(ridge?'d9':'97'),violet[(i+2)%8]+(ridge?'5e':'13'))
      shape([...top,...bottom],grad)
    }
    g.shadowBlur=plain?6:3;g.shadowColor=violet[i%8]+'66';g.shadowOffsetY=2
    stroke(top,stream?'#fff6ff88':plain?color:heat(v,1.12),stream?1.1:plain?4.4:ridge?1.65:2.9)
    if(plain)for(let j=0;j<=pts;j+=10){point(...top[j],4.8,color);point(...top[j],2.3,'white')}
    g.restore()
  }
 }else if(type==='radar'){
  const N=7,axis=(i,r)=>[240+123*r*cos(C*i/N-PI/2),127+98*r*sin(C*i/N-PI/2)]
  for(let k=1;k<=5;k++)shape(Array.from({length:N},(_,i)=>axis(i,k/5)),null,'#b46bcc',1.1)
  for(let i=0;i<N;i++)stroke([[240,127],axis(i,1)],'#995aba',1.1)
  for(let j=0;j<3;j++){
    const a=Array.from({length:N},(_,i)=>axis(i,(.29+.57*seed(i+4*j)+.11*move(i+j))*grow(i/N)))
    shape(a,[ '#8b40fa88','#fb76c572','#af48c499'][j],violet[j],2.8)
    a.forEach((q,i)=>{point(...q,4.4,violet[j]);track(...q,Math.round(100*Math.hypot((q[0]-240)/123,(q[1]-127)/98)),'维度 '+(i+1))})
  }
 }else if(type==='map'){
  for(let i=0;i<mapPaths.length;i++){
   const [name,path]=mapPaths[i],v=seed(i+183)
   const on=hover&&g.isPointInPath(path,mx*scale+tx,my*scale+ty)
   g.fillStyle=on?'#f9c1ea':heat((v+.05*move(i))*grow(v),.96)
   g.globalAlpha=on?1:.15+.85*grow(v)
   g.fill(path);g.lineWidth=.65;g.strokeStyle='#f8fbff';g.stroke(path)
   if(on)tip={x:mx,y:my,text:name+'  '+Math.round(100*v)}
  }
  g.globalAlpha=1
 }else if(type==='treemap'){
  const split=(x,y,w,h,k,n)=>{
   if(n===0){
    const v=seed(k),lift=(5+13*v+3*move(k))*grow(k/30)
    g.save();g.transform(1,.112,-.28,.82,43,-3)
    box(x,y-lift,w-4,h-4,v,3)
    g.restore();track(x+w*.5+6,y+h*.5,Math.round(w*h/100),'分区 '+k);return
   }
   const a=.32+.29*seed(k*19)
   if(w>h){split(x,y,a*w,h,k*2,n-1);split(x+a*w,y,w*(1-a),h,k*2+1,n-1)}
   else{split(x,y,w,h*a,k*2,n-1);split(x,y+h*a,w,h*(1-a),k*2+1,n-1)}
  };floor();split(69,44,328,200,1,4)
 }else if(type==='bubble'||type==='scatter'||type==='auraQuadrant'){
  const aura=type==='auraQuadrant',n=type==='scatter'?105:aura?13:21
  if(aura){stroke([[45,125],[435,125]],'#b3badd',1);stroke([[240,25],[240,222]],'#b3badd',1)}
  for(let i=0;i<n;i++){
   const a=seed(i*5+1),b=seed(i+11)
   const x=66+a*345,y=208-(type==='scatter'?a*95+b*73:16+b*135)*grow(a)+move(i,6)
   const r=(aura?7+17*seed(i*32):type==='bubble'?7+21*seed(i+2):3+3*seed(i+4))*grow(b)
   if(aura&&r>0){
    const col=violet[i%9],glow=g.createRadialGradient(x,y,0,x,y,2.35*r)
    glow.addColorStop(0,col);glow.addColorStop(.4,col+'68');glow.addColorStop(1,col+'00')
    point(x,y,r*2.35,glow);point(x,y,3.8,col);point(x,y,1.8,'white')
   }else orb3(x,y,r,seed(i+32))
   track(x,y,Math.round((210-y)*.58),'X '+Math.round(a*100))
  }
 }else if(type==='funnel'){
  floor(240,218,122,20,.21)
  for(let i=4;i>=0;i--){
   const cy=61+33*i,rr=119-18*i+move(i,3),r=rr*grow(i/5),f=.20
   if(r<=0)continue
   const arc=(r,y)=>Array.from({length:42},(_,j)=>[240+r*cos(j*PI/41),y+r*f*sin(j*PI/41)])
   shape([...arc(r,cy),...arc(r*.86,cy+27).reverse()],gradient(240-r,0,240+r,0,heat(.23+i*.14,.59),heat(.23+i*.14,1.21),heat(.23+i*.14,.64)))
   g.beginPath();g.ellipse(240,cy,r,r*f,0,0,C);g.fillStyle=heat(.23+i*.14,1.35);g.fill()
   track(240,cy+12,Math.round(rr*10),'阶段 '+(i+1))
  }
 }else{
  const n=({histogram:33,pareto:13,combo:11,bar:7,stock:26,waterfall:9,box:7,column:12})[type]
  const dx=348/n,series=[]
  floor(240,217,199,19,.19)
  let prior=0,total=0,price=65
  for(let i=0;i<n;i++){
   const x=63+i*dx,r=i/(n-1),growth=grow(r)
   const v=.24+.69*r
   let y=(36+99*seed(i+11)+28*r+move(i,14))*growth
   if(type==='bar'){
    const w=(88+230*seed(i+7)+move(i,24))*growth
    box(69,58+i*26,w,15,v,9);track(69+w,51+i*26,Math.round(w),'0'+(i+1));continue
   }
   if(type==='histogram')y=(5+155*exp(-1*((r-.52)/.232)**2))*(.8+.2*seed(i)+move(i, .08))*growth
   if(type==='pareto'){y=(163*exp(-2.8*r)+9)*growth;total+=y;series.push([x+dx*.42,total])}
   if(type==='waterfall'){
    const delta=[57,34,-27,53,29,-34,21,28,0][i]*growth
    const next=i===n-1?0:prior+delta
    box(x,212-max(prior,next),dx*.68,abs(prior-next),delta<0?.88:.35,8)
    if(i<n-1)stroke([[x+dx*.71,212-next],[x+dx,212-next]],'#db91e7',1.1)
    track(x+dx*.45,212-max(prior,next),Math.round(i===n-1?prior:delta),'0'+(i+1));prior=next;continue
   }
   if(type==='stock'){
    const next=price+6+move(i,14)-seed(i+4)*9+8*sin(i*.45)
    const p=price*growth,q=next*growth
    stroke([[x,224-max(p,q)-16],[x,224-min(p,q)+15]],q>p?'#fe9ec2':'#b076fa',1.6)
    box(x-4,224-max(p,q),9,max(2,abs(p-q)),q>p?.36:.8,2.3);track(x,224-q,Math.round(q),'收盘');price=next;continue
   }
   if(type==='box'){
    const mid=197-(70+seed(i+9)*38+move(i,11))*growth
    const col=heat(v),h=(17+seed(i)*15)*growth
    stroke([[x+20,mid-1.8*h],[x+20,mid+1.8*h]],col,1.6)
    for(const f of [-1,1])stroke([[x+9,mid+f*h*1.8],[x+31,mid+f*h*1.8]],col,2.2)
    box(x+4,mid-h,32,h*2,v,6);stroke([[x+4,mid],[x+36,mid]],'white',2.4)
    point(x+20,mid-2.09*h,3,col);track(x+20,mid,Math.round(220-mid),'中位数');continue
   }
   const bw=dx*(type==='histogram'?.93:.69)
   box(x,214-y,bw,y,v,min(9,dx*.26))
   if(type==='combo')series.push([x+dx*.44,202-(112+37*sin(10*r+t*.34)+20*r)*growth])
   track(x+bw/2,207-y,Math.round(y),'第 '+(i+1)+' 项')
  }
  if(series.length){
   if(type==='pareto')for(const p of series)p[1]=202-164*p[1]/max(total,.1)
   stroke(series,'#ffd8ee',3.4)
   series.forEach(([x,y])=>{point(x,y,5.1,'#ffc7ed');point(x,y,2.3,'white')})
  }
 }
 if(tip){
  g.font='600 13px -apple-system, sans-serif';g.textAlign='center';g.textBaseline='middle'
  const tw=g.measureText(tip.text).width+26
  const x=min(474-tw*.5,max(6+tw*.5,tip.x)),y=tip.y<48?tip.y+28:tip.y-28
  g.fillStyle='#101333ed';g.beginPath();g.roundRect(x-tw*.5,y-14,tw,28,8);g.fill()
  g.fillStyle='#fff';g.fillText(tip.text,x,y)
 }
}

const featureAt=18,demo=el('sampleScene'),sample=el('sampleDeck'),sampleInk=el('sampleStage').getContext('2d')
const sampleWords=['余晖 · 河畔灯光节','夕阳下沉，金色倒影随波摇曳','落日缓缓沉入江心','今夜，光在水面等你']
let samplePage=-1,lastSample=-1,lastFrame=-1
el('getSample').addEventListener('click',stop)
// The sun and the text follow the same scroll coordinate in either direction.
// Only ripples, shifting clouds and starlight use the animation clock.
function riverAt(phase,now){
 if(!resultGL&&!resultUnavailable){
  try{resultGL=makeSunset();}catch(error){resultUnavailable=true}
 }
 if(!resultGL)return false
 const clock=reduce?5:10+(now-started)/1000
 resultGL(phase-ramp(clock,0,10),clock,10)
 return true
}
function sampleArtAt(now,sec,width,height){
 if(lastSample>=0&&now-lastSample<1000/28&&Math.abs(lastFrame-sec)<.004)return
 lastSample=now;lastFrame=sec
 const ratio=width/height
 const w=Math.max(1,Math.round(Math.min(1600,ratio*1250))),h=Math.round(w/ratio)
 if(sampleInk.canvas.width!==w||sampleInk.canvas.height!==h){sampleInk.canvas.width=w;sampleInk.canvas.height=h}
 const phase=frames(sec,[[0,3.92],[1.1,3.92],[3.9,.09],[6.8,.82],[10.65,1.78],[14.5,2.99],[18.1,3.92]])[0]
 const page=sec<2.15?3:sec<6.8?0:sec<10.65?1:sec<14.5?2:3
 if(samplePage!==page){
   samplePage=page
   el('sampleStage').setAttribute('aria-label',sampleWords[page])
 }
 const g=sampleInk
 const fit=Math.max(w/1600,h/900)
 if(riverAt(phase,now))g.drawImage(resultArt.canvas,(w-1600*fit)/2,(h-900*fit)/2,1600*fit,900*fit)
 else g.clearRect(0,0,w,h)
 const lines=[[3,-2,2.15],[1,6.8,10.65],[2,10.65,14.5],[3,14.5,18.5]]
 for(const [index,enter,leave] of lines){
   const opacity=reduce?Number(sec>=enter&&sec<leave):ramp(sec,enter-.37,enter+.47)*(1-ramp(sec,leave-.48,leave+.32))
   if(!opacity)continue
   const font=Math.min(h*(index===3?.066:.055),w*(index===1?.054:.071))
   g.save();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff7f1'
   g.font='580 '+font+'px "Songti SC","STSong",serif'
   g.letterSpacing=font*.115+'px'
   g.shadowColor='rgba(32,4,41,.66)';g.shadowBlur=font*.28;g.shadowOffsetY=2
   g.globalAlpha=opacity
   const shift=reduce?0:font*1.22*(1-ramp(sec,enter-.37,enter+.47)-ramp(sec,leave-.48,leave+.32))
   const cy=mix(.334,.272,ramp(sec,1.05,3.7))
   g.fillText(sampleWords[index],w*.5,cy*h+font*.03+shift)
   g.restore()
 }
}
function sampleAndCharts(now,iw,ih,sw,sh){
 const sec=t-featureAt,cam=el('camera')
 const live=sec>0&&sec<22.31,into=ramp(sec,0,3.7),out=ramp(sec,18.2,22.35)
 const userPreview=false
 if(live){
  const fromX=userPreview?iw*.5+(.19453-.5)*sw:iw*.5
  const fromY=userPreview?ih*.5+((352/1664-.4695)*1.105)*sh:ih*.5
  const fromW=userPreview?sw*(560/2560):sw
  const f=reduce?1:into
  // Cover the same 16:9 rectangle as the presenter until it is fully opaque.
  // Only then let the landscape extend to the longer viewport edge.
  const nativeH=fromW*9/16
  const z=mix(1,Math.min(iw/fromW,ih/nativeH),f)
  const fill=reduce?1:ramp(sec,1.6,3.7)
  const w=mix(fromW*z,mix(fromW,iw,f),fill),h=mix(nativeH*z,mix(nativeH,ih,f),fill)
  const x=mix(fromX,iw*.5,f),y=mix(fromY,ih*.5,f)
  cam.style.transform='translate3d('+(x-iw*.5-(fromX-iw*.5)*z)+'px,'+(y-ih*.5-(fromY-ih*.5)*z)+'px,0) scale('+z+')'
  sample.style.width=w+'px';sample.style.height=h+'px'
  sample.style.left=x+'px';sample.style.top=y+'px'
  sample.style.borderRadius=fromW*z*.022*(1-fill)+'px'
  show(demo,ramp(sec,.14,1.63))
  demo.style.setProperty('--room',ramp(sec,1.05,3.28))
  demo.style.setProperty('--night',out)
  const copy=ramp(sec,2.22,3.55)*(1-ramp(sec,17.64,18.97))
  show(el('sampleText'),copy);el('sampleText').style.translate='0 '+(reduce?0:(1-copy)*(sec<10?22:-18))+'px'
  demo.inert=copy<.62;demo.style.pointerEvents=demo.inert?'none':'auto'
  if(sec>.14)sampleArtAt(now,sec,w,h)
 }else{
  if(cam.style.transform)cam.style.transform=''
  show(demo,0);lastSample=-1
 }
 chartShow(now,sec,iw,ih)
}
// The original chart alpha remains transparent. Gradients in the silhouette
// and the drawn facets supply normals for a moving studio light.
function crystalPass(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,depth:false,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'})
 if(!gl)return null
 const p=gl.createProgram()
 const compile=(kind,source)=>{
  const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(p,shader)
 }
 compile(gl.VERTEX_SHADER,`
 attribute vec2 position;
 uniform vec4 box;
 varying vec2 uv;
 void main(){
   uv=position;
   vec2 v=box.xy+position*box.zw;
   gl_Position=vec4(2.*v.x-1.,1.-2.*v.y,0.,1.);
 }`)
 compile(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 uv;
 uniform sampler2D paint;
 uniform float time;
 uniform vec2 stepUV;
 float strength(vec4 p){return p.a*.63+dot(p.rgb,vec3(.20,.33,.13))*p.a;}
 // Sample the artwork as a refracted image inside the original glass.
// The front grows from the chart to the exact rounded rectangle of its tile.
uniform sampler2D material;
uniform float turn;
uniform vec2 cellSize;
uniform vec2 insetRatio;
uniform float radius;
float rectBorder(vec2 p,vec2 r,float b){
 vec2 q=abs(p)-r+b;
 return length(max(q,0.))+min(max(q.x,q.y),0.)-b;
}
vec4 exchange(vec2 local,vec4 chart){
 vec2 p=uv-.5;
 float border=rectBorder(p*cellSize,cellSize*.5,radius);
 float mask=1.-smoothstep(-.76,.57,border);
 float surge=sin(turn*3.14159265);
 float len=length(p);
 float stretch=1.-.08*surge;
 float ratio=cellSize.x/cellSize.y*(9./16.);
 vec2 fill=vec2(min(ratio,1.),min(1./ratio,1.));
 vec2 st=.5+p*fill*stretch;
 float shape=length(p*vec2(1.,.94));
 float band=shape+surge*(.056*sin(p.y*7.+p.x*3.1)+.045*sin(p.x*6.3-p.y*4.));
 float ray=band-mix(-.16,.97,turn);
 float edge=exp(-abs(ray)*29.)*surge;
 vec2 bend=normalize(p+vec2(.0001))*(edge*.043);
 vec3 art=texture2D(material,st-bend).rgb;
 float spray=1.-smoothstep(-.064,.052,ray-chart.a*.18*surge);
 float frost=smoothstep(.02,.64,turn)*.74;
 chart.rgb=mix(chart.rgb,(art+.15*vec3(1.,.58,.97))*chart.a,frost);
 vec4 layer=mix(chart,vec4(art,1.),spray);
 layer.rgb+=edge*vec3(.62,.39,.68)*layer.a*.57;
 return layer*mask;
}

float sq(float x){return exp(-x*x);}
 void main(){
  vec2 local=uv;
  if(turn>0.){
    vec2 z=uv-.5;
    float spread=sin(3.14159265*turn);
    float front=length(z)-turn*.81;
    z*=1.-.17*spread*(1.+.52*exp(-abs(front)*14.));
    z.y+=sin(z.x*7.+turn*5.)*spread*.03;
    local=.5+z*insetRatio;
  }
  vec4 raw=texture2D(paint,local);
  if(raw.a<.007||abs(local.x-.5)>.5||abs(local.y-.5)>.5){
    gl_FragColor=turn>0.?exchange(local,vec4(0.)):vec4(0.);
    return;
  }
  vec2 d=stepUV;
  vec4 l=texture2D(paint,local-vec2(d.x,0.)),r=texture2D(paint,local+vec2(d.x,0.));
  vec4 u=texture2D(paint,local-vec2(0.,d.y)),b=texture2D(paint,local+vec2(0.,d.y));
  vec2 n=vec2(strength(l)-strength(r),strength(u)-strength(b));
  vec2 edge=vec2(l.a-r.a,u.a-b.a);
  float rim=clamp(length(n)*1.24,0.,1.);
  vec3 light=normalize(vec3(-.53,-.68,.49));
  vec3 normal=normalize(vec3(n*2.25,.61));
  float top=max(dot(normal,light),0.);
  vec2 ref=local+normal.xy*vec2(.019,.026);
  vec4 refract=texture2D(paint,ref);
  vec3 within=mix(raw.rgb,refract.rgb,.19*refract.a);
  float sweep=local.x+.17*local.y+.085*normal.x+.028*sin(2.*local.y+time*.86);
  float shine=sq((sweep-.49-.28*sin(time*.69))/.078);
  float contour=sq((sweep-.212-.082*sin(time*.91))/.013);
  float spec=pow(max(0.,dot(normal,normalize(vec3(-.47,-.57,.68)))),8.);
  float fres=pow(1.-max(normal.z,0.),1.32);
  vec3 ice=vec3(.86,.74,1.);
  vec3 c=pow(within,vec3(1.11,1.24,1.09)) * vec3(1.16,.95,1.14);
  c+=vec3(.036,.012,.054)+ice*shine*.155+vec3(.94,.69,.86)*contour*.117;
  c+=spec*vec3(1.,.73,.92)*.74;
  c+=ice*(rim*.13+.24*fres)*(.56+.44*top);
  c+=vec3(.78,.96,1.)*max(0.,-edge.y)*.33;
  c+=vec3(.075,.11,.24)*shine*(1.-rim);
  float a=raw.a*(.86+.14*rim);
  if(raw.a<.28)a*=.55;
  if(max(raw.r,max(raw.b,raw.g))<.235&&raw.a>.85)c*=.46;
  vec4 outputPixel=vec4(clamp(c,0.,1.)*a,a);
  gl_FragColor=turn>0.?exchange(local,outputPixel):outputPixel;
 }`)
 gl.linkProgram(p)
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
 gl.useProgram(p);const index=gl.getAttribLocation(p,'position')
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,2,gl.FLOAT,false,0,0)
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.BLEND)
 const uniforms=Object.fromEntries(['time','box','stepUV','paint','turn','insetRatio','cellSize','radius','material'].map(k=>[k,gl.getUniformLocation(p,k)]))
 const textures=new Map()
 gl.uniform1i(uniforms.paint,0)
 function begin(w,h){
  const k=Math.min(devicePixelRatio,1.7,2048/w,1512/h)
  const W=Math.round(w*k),H=Math.round(h*k)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H)}
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
 }
 // Only the nine visible gallery cells are uploaded, at the animation
 // atlas frame rate. No recording or extra network source is needed.
 const artTextures=new Map()
 let composites=location.protocol!=='file:'
 gl.uniform1i(uniforms.material,1)
 gl.activeTexture(gl.TEXTURE1)
 const blank=gl.createTexture()
 gl.bindTexture(gl.TEXTURE_2D,blank)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST)
 gl.activeTexture(gl.TEXTURE0)
 function artInput(tile){
   let turn=tile&&composites?tile.turn:0
   if(turn>0){
     gl.activeTexture(gl.TEXTURE1)
     const src=tile.card.ctx.canvas
     if(!artTextures.has(src)){
       const tex=gl.createTexture()
       artTextures.set(src,{tex,frame:null})
       gl.bindTexture(gl.TEXTURE_2D,tex)
       for(const e of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,e,gl.LINEAR)
       for(const e of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,e,gl.CLAMP_TO_EDGE)
     }
     const obj=artTextures.get(src)
     gl.bindTexture(gl.TEXTURE_2D,obj.tex)
     if(obj.frame!==lastAtlas){
       try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);obj.frame=lastAtlas}
       catch(error){composites=false;turn=0;gl.bindTexture(gl.TEXTURE_2D,blank)}
     }
     gl.activeTexture(gl.TEXTURE0)
     gl.uniform2f(uniforms.insetRatio,tile.scaleX,tile.scaleY)
     gl.uniform2f(uniforms.cellSize,tile.box.width,tile.box.height)
     gl.uniform1f(uniforms.radius,Math.min(16,Math.max(6,innerWidth*.01)))
   }
   gl.uniform1f(uniforms.turn,turn)
 }
 function draw(source,x,y,w,h,elapsed,update,tile){
  artInput(tile)
  if(!textures.has(source)){
    textures.set(source,gl.createTexture())
    gl.bindTexture(gl.TEXTURE_2D,textures.get(source))
    for(const e of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,e,gl.LINEAR)
    for(const e of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,e,gl.CLAMP_TO_EDGE)
    update=true
  }else gl.bindTexture(gl.TEXTURE_2D,textures.get(source))
  if(update)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source)
  gl.uniform4f(uniforms.box,x,y,w,h)
  gl.uniform1f(uniforms.time,reduce?0:elapsed)
  gl.uniform2f(uniforms.stepUV,1.2/480,1.2/264)
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 }
 return {begin,draw,get composites(){return composites}}
}
function createCrystal(id,fallback){
 const canvas=el(id)
 let pass
 try{pass=crystalPass(canvas)}catch(e){console.warn(e.message)}
 if(!pass)return null
 fallback.classList.add('polished')
 canvas.addEventListener('webglcontextlost',()=>fallback.classList.remove('polished'))
 return pass
}
const chartStage=el('plotGallery'),wall=el('plotWall'),plotPanel=el('plotDialog')
let chartOn=false,largeIndex=0,largeOrigin=0,largeHover=null,recentBeat=0
let glassPlots,glassDetail,travelTime=0,lastMove=0,inspectedAt=0,lastScrollAt=-500
const relativePoint=(e,canvas)=>{
 const b=canvas.getBoundingClientRect()
 return {x:(e.clientX-b.x)/b.width,y:(e.clientY-b.y)/b.height}
}
// Staggered rails are independently wrapped. Each chart exists once, so
// a full cycle has no duplicated stops or invisible keyboard controls.
const rails=[
 [1,6,3,2,11,13,20,9,18],
 [0,10,14,8,17,21,15,23],
 [4,5,7,12,16,19,22,24,25]
]
const galleryTiles=rails.flatMap((list,row)=>list.map((index,slot)=>{
 const canvas=document.createElement('canvas'),link=document.createElement('button'),name=document.createElement('span')
 const type=plotKinds[index]
 const item={link,canvas,name,slot,row,index,type,length:list.length,hover:null,on:false,begin:0,next:0}
 link.type='button';link.className='floatPlot';link.setAttribute('aria-label','放大'+chartNames[type])
 canvas.setAttribute('aria-hidden','true')
 name.textContent=chartNames[type]
 link.append(canvas,name);wall.append(link)
 link.onpointermove=e=>{if(e.pointerType!=='touch'){item.hover=relativePoint(e,canvas);item.hoverUntil=performance.now()+1200}}
 link.onpointerleave=()=>{item.hover=null}
 link.onfocus=()=>{if(link.matches(':focus-visible'))item.hover={x:.5,y:.45}}
 link.onblur=()=>{item.hover=null}
 link.onclick=()=>{stop();openLarge(index)}
 return item
}))
const railSpacing=(iw,ih)=>Math.max(iw*.15,Math.min(iw*(iw/ih<.84?.54:.261),ih*.372))
// Only a tap opens a figure. Native page scrolling stays available over
// both the moving figures and the enlarged detail, including on touchscreens.
function dismissPlot(){if(plotPanel.open)plotPanel.close()}
addEventListener('scroll',()=>{
 if(Math.abs(scrollY-inspectedAt)>1)dismissPlot()
 if(!auto)lastScrollAt=performance.now()
},{passive:true})
addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>0&&!e.ctrlKey)dismissPlot()},{passive:true})
plotPanel.addEventListener('touchmove',dismissPlot,{passive:true})
function openLarge(i){
 largeIndex=(i+26)%26;largeHover=null
 largeOrigin=performance.now();recentBeat=0
 el('largeTitle').textContent=chartNames[plotKinds[largeIndex]]
 el('largeNumber').textContent=String(largeIndex+1).padStart(2,'0')+' / 26'
 if(!plotPanel.open){inspectedAt=scrollY;plotPanel.showModal()}
 invalidate()
}
el('closePlot').onclick=()=>plotPanel.close()
el('largeBack').onclick=()=>openLarge(largeIndex-1)
el('largeNext').onclick=()=>openLarge(largeIndex+1)
el('restartPlot').onclick=()=>openLarge(largeIndex)
plotPanel.addEventListener('close',()=>{recentBeat=0;lastMove=performance.now();invalidate()})
plotPanel.addEventListener('click',e=>{if(e.target===plotPanel){const b=plotPanel.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)plotPanel.close()}})
document.addEventListener('keydown',e=>{
 if(!plotPanel.open)return
 if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.code)){dismissPlot();return}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();openLarge(largeIndex+(e.code==='ArrowRight'?1:-1))}
 if(e.code!=='Escape')e.stopPropagation()
},true)
const largeCanvas=el('largePlot')
for(const key of ['pointerdown','pointermove'])largeCanvas.addEventListener(key,e=>{largeHover=relativePoint(e,largeCanvas);recentBeat=0;invalidate()})
largeCanvas.onpointerleave=()=>{largeHover=null;recentBeat=0;invalidate()}
el('browsePlots').onclick=()=>{stop();openLarge(1)}
function chartShow(ms,sec,iw,ih){
 const up=ramp(sec,18.92,22.31)
 const visible=sec<meltEnd?up:0
 show(chartStage,visible)
 const alignment=ramp(sec,dockStart,dockEnd)
 const docking=sec>=dockStart
 if(visible){
  chartStage.classList.toggle('docking',docking)
  el('plotCopy').inert=docking||sec<21.4
  chartStage.style.setProperty('--lift',ramp(sec,19.65,22.08)*(1-ramp(sec,dockStart,dockStart+1.96)))
  chartStage.style.setProperty('--enter',reduce?1:up)
  chartStage.style.setProperty('--sky',1-alignment)
  chartStage.style.setProperty('--shadow',1-ramp(sec,dockEnd-.28,meltStart+.82))
  const drift=reduce?0:.072*(.5-clamp((sec-22.31)/(dockStart-22.31)))*(1-alignment)
  chartStage.style.setProperty('--drift',drift*ih+'px')
  if(docking){chartStage.inert=true;chartStage.style.pointerEvents='none'}
 }
 if(!visible){chartOn=false;if(plotPanel.open)plotPanel.close();return}
 const layout=wallGeometry(iw,ih)
 if(glassPlots===undefined)glassPlots=createCrystal('crystalField',wall)
 if(!chartOn){
  chartOn=true;lastMove=ms;recentBeat=0
  for(const o of galleryTiles){o.on=false;o.hover=null}
 }
 if(plotPanel.open){
  if(ms-recentBeat<33)return
  recentBeat=ms
  if(glassDetail===undefined)glassDetail=createCrystal('crystalDetail',plotPanel)
  const secs=(ms-largeOrigin)*.001
  drawPlot(largeCanvas,plotKinds[largeIndex],reduce?2:secs,secs,largeHover,true)
  if(glassDetail){
   glassDetail.begin(1350,742);glassDetail.draw(largeCanvas,0,0,1,1,secs,true)
  }
  return
 }
 const dt=Math.min(.074,(ms-lastMove)*.001);lastMove=ms
 if(!reduce&&!galleryTiles.some(o=>o.hover&&(o.hoverUntil>ms||o.link.matches(':focus-visible'))))travelTime+=dt*(1-ramp(sec,dockStart-1.45,dockStart))
 const compact=iw/ih<.84
 const step=railSpacing(iw,ih)
 const centers=compact?[.305,.50,.695]:[.278,.50,.722]
 const speed=[.365,.430,.385],offset=[-.12,.54,-.53]
 if(glassPlots)glassPlots.begin(iw,ih)
 for(const item of galleryTiles){
   const {slot,row,length,index,canvas,link,type}=item
   const amp=reduce?0:1
   const now=ms*.001
   const phase=offset[row]+(slot<length/2?slot:slot-length)+speed[row]*travelTime
   const cell=((phase+length*.5)%length+length)%length-length*.5
   // Nearest integer cell is stable once the horizontal motion has eased
   // to a stop. Work in the same pixel coordinates as the 5×5 wall.
   const col=Math.round(cell),tileX=col+2,tileY=row+1
   const box=layout.rect(tileX,tileY)
   const central=Math.abs(col)<=1
   const turn=central?materialAt(sec,tileX,tileY):0
   const approach=reduce?Number(docking):ramp(sec,dockStart+.12*row,dockEnd-.15*(2-row))
   const size=.887+.135*seed(index*6.2)+.022*Math.sin(now*1.05+index)*amp
   const dockWidth=Math.min(box.width*.93,box.height*1.71)
   const w=mix(step*size,dockWidth,approach),h=w*.55
   const lift=.012*Math.sin(index*37.283+1.2)+amp*.006*Math.sin(now*.92+2*index)
   const x=mix(iw*.5+cell*step,box.x+box.width*.5,approach)-w*.5
   const y=mix(ih*(centers[row]+lift+(reduce?0:(1-ramp(sec,18.92+row*.41,21.4+row*.41))*.112)),box.y+box.height*.5,approach)-h*.5
   const on=turn>0||(x<iw&&x+w>0&&y<ih&&y+h>0)
   if(!on||turn>=.998){
     if(item.on||!link.hidden)link.hidden=true
     item.on=false;item.hover=null;continue
   }
   if(!item.on){
    item.begin=ms-(docking?1600:travelTime<.3?430:110)
    item.next=0;item.on=true;link.hidden=false
   }
   link.style.width=w+'px';link.style.height=h+'px'
   link.style.transform='translate3d('+x+'px,'+y+'px,0)'
   const desired=Math.max(320,Math.min(656,Math.round(step*devicePixelRatio/24)*24))
   if(canvas.width!==desired){canvas.width=desired;canvas.height=Math.round(desired*.55);item.next=0}
   const repaint=item.next===0||(ms>=item.next&&ms-lastScrollAt>110)
   if(repaint){
     drawPlot(canvas,type,reduce?2:now+index*.273,(ms-item.begin)*.001,null)
     item.next=ms+(type==='voxel3D'||type==='map'?82:50)
   }
   const composite=glassPlots?.composites&&turn>0
   // For file URLs a tile might be unavailable as a texture. In that
   // case its existing 2D silhouette and the gallery's own mask take over.
   canvas.style.opacity=!composite&&turn>0?'1':''
   link.style.opacity=composite?'1':String(1-turn)
   if(composite){
     const card=cards[tileY*5+tileX]
     glassPlots.draw(canvas,box.x/iw,box.y/ih,box.width/iw,box.height/ih,now+index*.47,repaint,{box,card,turn,scaleX:box.width/w,scaleY:box.height/h})
   }else if(glassPlots&&turn===0)glassPlots.draw(canvas,x/iw,y/ih,w/iw,h/ih,now+index*.47,repaint)
 }
}

function render(now){
 const seconds=(now-started)/1000,L=reduce||!first?6:Math.max(seconds,6*ramp(t,0,.96))
 const camera=el('camera')
 if(t<featureAt+3.4&&camera.hasAttribute('data-sleep'))camera.removeAttribute('data-sleep')
 let iw=innerWidth,ih=innerHeight,w=win.offsetWidth,h=w/1.7
 const compact=iw/ih<.8
 const chrome=ramp(L,3.7,5.26)
 if(t<3.3){
  texture(reduce?0:seconds)
  const shrink=ramp(t,.06,2.28),alpha=1-ramp(t,1.66,2.68)
  show(intro,alpha)
  const tw=mix(iw,w,shrink),th=mix(ih,w*9/16,shrink)
  intro.style.width=tw+'px';intro.style.height=th+'px'
  intro.style.transform='translate('+((iw-tw)/2)+'px,'+((ih-th)/2)+'px)'
  openingArt(now,L,tw,th)
  const text=ramp(L,2.56,4.68)
  const hdr=$('h1')
  show(hdr,text)
  const displaySize=Math.min(iw*(compact?.106:.092),ih*.097,124)
  hdr.style.fontSize=mix(displaySize,th*titleRatio,shrink)+'px'
  const captionLift=th*(-(compact?.186:iw<=780?.196:.214)*(1-ramp(t,.09,1.62))+.017*(1-text))
  hdr.style.transform='translateY('+captionLift+'px) scale('+(mix(.96,1,text))+')'
  hdr.style.filter=text>=1?'none':'blur('+(1-text)*10+'px)'
  show(bg,ramp(L,1.38,4.95));show($('.shade'),ramp(L,1.36,4.89))
  bg.style.transform='translateY('+((1-ramp(L,1.29,4.93))*18)+'%) scale('+(1.02+(1-ramp(L,1.32,4.93))*.51)+')'
  bg.style.maskImage=L>=4.93?'none':'linear-gradient(0deg,#000 '+(ramp(L,1.32,4.93)*155-50)+'%,transparent '+(ramp(L,1.32,4.93)*155+24)+'%)'
 }else show(intro,0)
 show(el('back'),ramp(t,.15,2.5)*(1-ramp(t,17.5,20)))
 if(t>1.52&&t<featureAt+1.63)paintFilm(now,seconds)
 show(win,ramp(t,1.52,2.62)*(1-ramp(t,19.16,21.31)))
 if(t>=featureAt+3.4&&!camera.hasAttribute('data-sleep'))camera.setAttribute('data-sleep','')
 exhibits(now,iw,ih)
 frameWidth=w;frameHeight=w*9/16
 sampleAndCharts(now,iw,ih,frameWidth,frameHeight)
 renderMCP(t+62)
 const done=ramp(t,114.18,117.55)
 const finished=done>.92
 const lift=clamp((t-storyStart)/5.5)
 const replay=finished&&!auto&&(t<storyStart||t>=storyFinish+5.3)
 if(play.hidden!==replay){play.hidden=replay;el('again').hidden=!replay}
 el('get').hidden=finished&&lift<.96
 el('chapter').hidden=finished
 show(el('moreStudio'),ramp(done,.55,1))
 show(el('end'),done*(1-ramp(lift,.05,.65)))
 el('end').style.transform='translate3d(0,'+(reduce?0:-12*ramp(lift,0,.82))+'%,0) scale('+(reduce?1:.88+.12*done)+')'
 scrollStory(now,lift)
 el('end').inert=done<.7||lift>=.25
 let idx=chapters.findLastIndex(c=>t>=c[0]-.02)
 if(idx!==lastChapter){
   lastChapter=idx
   el('chapter').textContent=idx?chapters[idx][1]:''
 }
 const fade=1
 const headerIn=ramp(t,heroExit,editorReady)
 for(const action of headerActions){
   show(action,headerIn)
   if(action.inert!==(headerIn<.5))action.inert=headerIn<.5
 }
 show(el('top'),chrome*fade)
 const hasCaption=t<1.52||(t>featureAt+41.7&&t<featureAt+52.35)||Number(el('voice-note')?.style.opacity)>.01
 el('bar').classList.toggle('with-caption',hasCaption)
 show(el('bar'),chrome);el('bar').style.textShadow='0 1px 8px #000b';const cue=el('scroll'),hint=ramp(L,3.57,4.69)*(1-ramp(t,0,.72))
 show(cue,hint)
 cue.inert=hint<.5
 cue.style.pointerEvents=cue.inert?'none':'auto'
 el('progress').style.transform='scaleX('+fraction(t)+')'
 if(auto!==wasPlaying){play.classList.toggle('running',auto);play.lastElementChild.textContent=auto?'暂停':'自动播放';wasPlaying=auto}
}
// A frame is requested only for visible continuous work or a state change.
// A page in the background holds no scheduled frames, decoder or CSS animation.
let frameHandle=0,dirty=true,pausedAt=null,surfaceDirty=false,wasIdle=true,loopNow=0
const privateScreen=false
function schedule(){
 if(!frameHandle&&pausedAt===null&&!document.hidden)frameHandle=requestAnimationFrame(tick)
}
function invalidate(){
 dirty=true
 schedule()
}
function pageSleep(){
 if(pausedAt!==null)return
 pausedAt=performance.now()
 document.documentElement.classList.add('pageAsleep')
 stop()
 
 cancelAnimationFrame(frameHandle);frameHandle=0
 wasIdle=true
}
function pageResume(){
 if(document.hidden)return
 const now=performance.now()
 if(pausedAt!==null){
  const gap=now-pausedAt
  started+=gap
  if(front>=0)entered+=gap
  if(plotPanel.open)largeOrigin+=gap
  pausedAt=null
 }
 document.documentElement.classList.remove('pageAsleep')
 previous=now
 invalidate()
}
document.addEventListener('visibilitychange',()=>document.hidden?pageSleep():pageResume())
addEventListener('pagehide',pageSleep)
addEventListener('pageshow',pageResume)
document.addEventListener('freeze',pageSleep)
document.addEventListener('resume',pageResume)
function liveDrawing(){
 if(reduce)return false
 const at=t-featureAt
 if(t>storyStart&&t<end)return true
 if(at>0&&at<meltEnd)return true
 if(at>73.04&&at<85.05&&weave&&!weaveFailed)return true
 return t<featureAt+.14 
}
// Bypass the editor, page chrome, chapter positioning and all nonparticipating
// scenes while only the current illustration or video texture is changing.
let frameWidth=1,frameHeight=1
function animateVisible(now){
 if(t>storyStart){
   scrollStory(now,clamp((t-storyStart)/5.5))
   return
 }
 const sec=t-featureAt
 if(sec>=dockStart&&sec<85.05)exhibits(now,innerWidth,innerHeight)
 if(sec>0&&sec<meltEnd){
   sampleAndCharts(now,innerWidth,innerHeight,frameWidth,frameHeight)
   return
 }
 if(sec<=0)render(now)
}
function tick(now){
 frameHandle=0
 if(document.hidden||pausedAt!==null)return
 let dt=wasIdle?1/60:Math.max(0,Math.min(.09,(now-previous)/1000))
 previous=now
 wasIdle=false
 const changed=dirty||auto||goal!==t||wasPlaying!==auto
 dirty=false
 const fresh=surfaceDirty
 surfaceDirty=false
 if(changed){
 if(auto){
  const rate=t>=storyStop&&t<storyFinish?reading.rate:t>featureAt+3.7&&t<featureAt+18.5?.63:t>=featureAt+22.31&&t<featureAt+31.75?.54:1
  if(!(first&&t===0&&!reduce&&now-started<5530)){goal=t=Math.min(end,t+dt*rate);scrollTo(0,fraction(t)*duration())}
  if(t>=demoStop||t>=end)stop()
 }else{
  let delta=goal-t
  const inGallery=t>=featureAt+18.8&&t<=featureAt+38.5
  const step=delta*(1-Math.exp(-dt*(inGallery?27:10)))
  const railMove=t<storyStart&&!inGallery&&(t<3.3||t>17.8&&t<138.8)&&Math.abs(delta)<9
  const next=railMove?Math.sign(step)*Math.min(Math.abs(step),dt*(t<3.3?2.24:4.6)):step
  t=reduce||Math.abs(delta)<.00008?goal:t+next
 }

  render(now)
  loopNow=now
 }else if(fresh||(liveDrawing()&&now-loopNow>=(t>=featureAt+18.92&&t<featureAt+meltEnd?15:24))){
  loopNow=now
  animateVisible(now)
 }
 if(dirty||surfaceDirty||auto||goal!==t||wasPlaying!==auto||liveDrawing())schedule()
 else wasIdle=true
}

addEventListener('resize',retainFrame)
for(const img of [markSource,sky,poster])img.addEventListener("load",()=>{invalidate()})
const anchors={morph:51.6,docked:53.23,materialize:54.71,unfold:48.25,focus:19.83,sample:23.25,sample2:26.58,sample3:30.22,sample4:34.4,nightfall:38.15,charts:41.5,chart2:42.2,chart3:43.2,chart4:49.2,intro:0,result:4,sunset:6,river:11.2,twilight:14.4,city:17.4,night:17.4,wall:57.5,grid4:63,grid5:68.25,creative:54.5,sources:75.8,author:86,sdk:93.78,edit:93.65,mcp:108.45,agents:108.45,download:118,story:storyStop,storynight:130.5,community:138.8}
function openScene(){
 const name=location.hash.slice(1)
 if(Object.hasOwn(anchors,name)){jump(anchors[name]);if(name==='unfold'&&!reduce){auto=true;demoStop=featureAt+39.85}if(name==='edit')demoStop=100.46;if((name==='edit'||name==='creative')&&!reduce)auto=true}
 else jump(0)
}
sizeStory()
addEventListener('hashchange',openScene)
openScene()
schedule()
