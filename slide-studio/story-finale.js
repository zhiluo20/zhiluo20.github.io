// The founder's closing sequence has one clock and one set of moving points.
// Their positions, brightness and perspective interpolate between sentences.
;(()=>{
'use strict'
const surface=document.createElement('canvas')
surface.id='storySpark';surface.setAttribute('aria-hidden','true')
el('verses').before(surface)
surface.hidden=true
const c=surface.getContext('2d'),tau=2*Math.PI
const movie=false
const gradient=['#ffbedb','#fff1dc','#f3c7ff','#bfc5ff','#ff99df']
let seed=13141
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const count=1344
const seeds=Array.from({length:count},()=>[random(),random(),random(),random(),random()])
const sprites=gradient.map((color,i)=>{
 const canvas=document.createElement('canvas');canvas.width=canvas.height=48
 const ctx=canvas.getContext('2d'),b=ctx.createRadialGradient(24,24,0,24,24,24)
 for(const [stop,col]of [[0,'#fff9f5'],[.12,color],[.19,color+'e6'],[.27,color+'67'],[.56,color+'1f'],[1,color+'00']])b.addColorStop(stop,col)
 ctx.fillStyle=b;ctx.fillRect(0,0,48,48);return canvas
})
const circle=(x,y,r,a=0,b=tau,ry=r)=>u=>[x+r*Math.cos(mix(a,b,u)),y+ry*Math.sin(mix(a,b,u))]
const line=(x,y,X,Y)=>u=>[mix(x,X,u),mix(y,Y,u)]
const curve=(p,q,r,s)=>u=>{
 const v=1-u
 return [0,1].map(k=>v**3*p[k]+3*v*v*u*q[k]+3*v*u*u*r[k]+u**3*s[k])
}
function poly(...ps){
 const parts=[],len=[]
 let sum=0
 for(let i=2;i<ps.length;i+=2){
   parts.push(line(ps[i-2],ps[i-1],ps[i],ps[i+1]))
   sum+=Math.hypot(ps[i]-ps[i-2],ps[i+1]-ps[i-1]);len.push(sum)
 }
 return u=>{
   const d=sum*u
   let j=0;while(j+1<len.length&&len[j]<d)j++
   const start=j?len[j-1]:0
   return parts[j]((d-start)/(len[j]-start))
 }
}
function round(x,y,w,h,r){
 const a=x-w/2,b=y-h/2
 return [line(a+r,b,a+w-r,b),circle(a+w-r,b+r,r,-tau/4,0),line(a+w,b+r,a+w,b+h-r),
 circle(a+w-r,b+h-r,r,0,tau/4),line(a+w-r,b+h,a+r,b+h),circle(a+r,b+h-r,r,tau/4,tau/2),
 line(a,b+h-r,a,b+r),circle(a+r,b+r,r,tau/2,3*tau/4)]
}
function star(x,y,w,h=w){
 return u=>{
   const a=tau*u
   return [x+w*Math.cos(a)**3,y+h*Math.sin(a)**3]
 }
}
// Sample outlines by arc length so a long line and a corner have the same density.
function trace(paths){
 const path=[]
 for(const sample of paths){
   let a=sample(0)
   for(let j=1;j<=96;j++){
     const b=sample(j/96),n=Math.hypot(b[0]-a[0],b[1]-a[1])
     if(n>.01)path.push([a,b,n])
     a=b
   }
 }
 const total=path.reduce((v,seg)=>v+seg[2],0)
 let k=0,start=0
 return seeds.map(([u,v,z,q,s],i)=>{
    const d=total*(i+u)/count
    while(k+1<path.length&&start+path[k][2]<d)start+=path[k++][2]
    const [a,b,l]=path[k],t=(d-start)/l
    const spread=(s>.9?18:3.5)*(v-.5)
    return [mix(a[0],b[0],t)+spread,mix(a[1],b[1],t)+spread*Math.sin(q*tau),(z-.5)*38]
 })
}
const light=trace([circle(0,-45,103,2.45,tau+.692),
 curve([-79,21],[-64,46],[-42,45],[-42,88]),curve([79,21],[64,46],[42,45],[42,88]),
 line(-42,88,42,88),line(-41,107,41,107),line(-33,128,33,128),circle(0,135,16,0,Math.PI,10),star(0,-39,40,52)])
const unlocked=trace([...round(0,55,225,175,35),line(-73,-32,-73,-89),circle(0,-89,73,Math.PI,tau),
 line(73,-89,73,-83),circle(0,35,20),poly(-7,53,-12,96,12,96,7,53)])
const windows=trace([...round(-4,2,332,234,23),line(-170,-71,162,-71),...[-144,-124,-104].map(x=>circle(x,-92,4.8)),
 poly(-48,-25,-95,20,-48,65),poly(48,-25,95,20,48,65),line(-15,76,15,-36)])
const ring=trace([circle(0,0,258,0,tau,136),circle(0,0,323,.12,Math.PI-.12,170),circle(0,0,323,Math.PI+.12,tau-.12,170)])
const ecosystem=trace([circle(-290,-8,105),circle(0,-8,105),circle(290,-8,105)])
const radiance=trace([star(0,0,236,170),circle(0,0,137),circle(0,0,157,-1.47,1.12),circle(0,0,157,1.7,4.18)])
const parcel=trace([poly(-128,15,-128,150,128,150,128,15,-128,15),line(-18,17,-18,150),line(18,17,18,150),
 ...round(0,-86,292,42,9),curve([0,-108],[-105,-240],[-128,-99],[0,-108]),curve([0,-108],[105,-240],[128,-99],[0,-108])])
const doors=trace([circle(0,-53,126,Math.PI,tau),line(-126,-53,-126,155),line(126,-53,126,155),line(-208,155,208,155),
 poly(-126,-53,-221,-93,-221,193,-126,155),poly(126,-53,221,-93,221,193,126,155)])
// Each glyph is a collection of paths, with no text or raster icons.
const half=tau/2
const turnPath=(paths,cx=0,cy=0,k=1,angle=0)=>paths.map(path=>u=>{
 const [x,y]=path(u)
 return [cx+k*(x*Math.cos(angle)-y*Math.sin(angle)),cy+k*(x*Math.sin(angle)+y*Math.cos(angle))]
})
const box=(x=0,y=0,w=262,h=174,r=14)=>round(x,y,w,h,r)
const pages=[...box(0,0,165,224,11),line(-52,-58,15,-58),line(-52,-20,52,-20),line(-52,15,52,15),line(-52,50,24,50)]
const answer=[curve([-46,-57],[-45,-122],[52,-120],[53,-62]),curve([53,-62],[53,-8],[0,-26],[0,34]),circle(0,77,7)]
const picture=[...box(),circle(51,-41,20),poly(-130,52,-55,-27,8,35,38,0,125,80)]
const chip=[...box(0,0,177,177,20),star(0,0,51,58)]
for(const i of [-56,-18,18,56]){
 for(const dir of [-1,1]){
   chip.push(line(i,dir*90,i,dir*118),line(90*dir,i,118*dir,i))
 }
}
const helix=[u=>[63*Math.sin(2*tau*u),248*u-124],u=>[-63*Math.sin(2*tau*u),248*u-124]]
for(let j=1;j<20;j++){
 const width=57*Math.sin(2*tau*j/20)
 if(Math.abs(width)>1)helix.push(line(-width,j*12.4-124,width,j*12.4-124))
}
const lectern=[...box(0,-25,275,167,13),line(0,59,0,99),line(-70,100,70,100),poly(-95,17,-49,-33,-8,-9,37,-57,85,-37)]
const chat=[poly(-110,-83,109,-83,109,49,14,49,-48,98,-48,49,-110,49,-110,-83),...[-47,0,47].map(x=>circle(x,-14,5))]
const query=[chat[0],...turnPath(answer,0,-13,.57)]
const comparison=[line(-128,90,128,90),...box(-62,25,57,130,4),...box(60,-7,57,194,4)]
const graph=[poly(-122,62,-73,0,-23,30,38,-70,106,-17)]
for(const [x,y] of [[-122,62],[-73,0],[-23,30],[38,-70],[106,-17]])graph.push(circle(x,y,10))
const pointerArrow=poly(-34,-68,66,12,22,17,53,72,28,83,-4,27,-34,59,-34,-68)
const select=[...graph,...turnPath([pointerArrow],64,-17,.64)]
const spread=[line(-109,83,110,83),line(-109,83,-109,-89)]
for(let j=0;j<22;j++){
 const x=-85+(j*67%172),y= -x*.5+34*Math.sin(j*137.7)
 spread.push(circle(x,y,j%5?5:9))
}
const eye=[curve([-136,0],[-35,-105],[35,-105],[136,0]),curve([-136,0],[-35,105],[35,105],[136,0]),circle(0,0,50),circle(0,0,19)]
const playShape=[circle(0,0,104),poly(-26,-55,60,0,-26,55,-26,-55)]
const code=[poly(-54,-64,-117,0,-54,64),poly(54,-64,117,0,54,64),line(24,-97,-24,97)]
const timer=[line(-76,-103,76,-103),line(-76,103,76,103),curve([-65,-100],[-65,13],[65,-7],[65,100]),curve([65,-100],[65,13],[-65,-7],[-65,100]),line(-49,-58,49,-58),poly(-46,78,0,47,46,78)]
const calendar=[...box(0,6,219,193),line(-109,-34,109,-34),line(-56,-114,-56,-69),line(56,-114,56,-69)]
for(let y of [0,36,72])for(let x of [-68,-23,23,68])calendar.push(line(x-6,y,x+6,y))
const deck=[...box(),line(-99,-51,20,-51),line(-99,-16,-6,-16),line(-99,11,-27,11),line(-99,38,-40,38),...box(57,0,92,106,5),poly(12,34,55,4,103,45),circle(77,-28,12)]
const nib=[poly(-88,98,-52,-44,43,-87,97,-33,55,63,-88,98),circle(0,12,18),line(-87,98,-14,25),line(-48,-43,54,62)]
const stack=[...box(20,18,220,139,9),poly(-102,63,-109,63,-109,-73,93,-73),poly(-125,40,-125,-93,72,-93),star(20,18,45,47)]
const prism=[poly(0,-117,104,-61,104,60,0,117,-104,60,-104,-61,0,-117),poly(-104,-61,0,-2,104,-61),line(0,-2,0,117)]
const house=[poly(0,-112,128,-53,0,6,-128,-53,0,-112),poly(-110,-30,0,20,110,-30),poly(-101,-22,-101,65,0,111,101,65,101,-22)]
for(let i=-4;i<=4;i++)house.push(line(i*20,20-Math.abs(i)*9,i*20,110-Math.abs(i)*9))
const sliders=[]
for(let i=-1;i<=1;i++){
 const x=i===0?-43:i*47+36
 sliders.push(line(-115,i*68,x-16,i*68),circle(x,i*68,16),line(x+16,i*68,115,i*68))
}
const wrench=[poly(-107,72,-76,103,41,-18),poly(-107,72,10,-42),curve([10,-42],[-2,-96],[36,-124],[74,-111]),poly(74,-111,39,-72,70,-42,109,-81),curve([109,-81],[122,-36],[84,-4],[41,-18]),circle(-76,73,8)]
const person=[circle(0,-52,46),curve([-97,93],[-95,-13],[95,-13],[97,93]),line(-97,93,97,93)]
const heart=[curve([0,-41],[-64,-158],[-190,-13],[0,105]),curve([0,-41],[64,-158],[190,-13],[0,105])]
const idea=[star(0,0,85,99),star(83,-65,25,31),star(-86,73,19,26)]
const manuscript=[...pages.slice(0,8),...turnPath(code,0,0,.52)]
const projects=[...box(),...turnPath(comparison,0,0,.56)]
const sentence=[...chat.slice(0,1),...turnPath(idea,0,-13,.54)]
const beforeShow=[
 [helix,chip],[lectern,query],[comparison,spread],[select,spread],[eye,playShape],
 [code,timer],[sentence,picture],[calendar,projects],[pages,stack],[pages,deck],
 [code,house],[query,idea],[manuscript,playShape],[graph,prism],[sentence,sliders],
 [idea,house],[eye,picture],[nib,wrench],[picture,person]
]
// Keep the horizon between paired illustrations open. Corresponding point
// indices remain on their own bank as the drawings change.
const paired=beforeShow.map(([lhs,rhs])=>{
 const a=trace(lhs),b=trace(rhs)
 return seeds.map((_,i)=>{
   const side=i%2?1:-1,p=(side<0?a:b)[i]
   return [side*248+p[0]*.88,p[1]*.88,p[2]]
 })
})
const mark=trace(house)
const blank=seeds.map(()=>[0,0,0])
const openGift=parcel.map((p,i)=>i%4?p:mark[i].map((n,k)=>k===1?n*.39+55:n*.39))
const comeIn=doors.map((p,i)=>i%3?p:mark[i].map((n,k)=>k===1?n*.58-14:n*.58))
const targets=[...paired,...Array(6).fill(blank),light,unlocked,windows,ring,ecosystem,ecosystem,mark,openGift,comeIn]
function closingPoint(k,t,j,i){
 const [x,y,z]=targets[25+k][i]
 const [a,b,h,d,s]=seeds[i]
 const spin=t*.56+a*tau
 let X=x,Y=y,Z=z
 if(k===0){
   const join=ramp(t,.25*d,1.5+1.12*h)
   X=x+Math.sin(23*a)*42*(1-join)
   Y=y+40*Math.sin(spin)*(1-join)
   Z+=40*(1-join)*Math.cos(spin)
 }else if(k===1&&y<=-33){
   const q=ramp(t,.11,.99)
   X=-73+(x+73)*Math.cos(q*1.02)
   Z+=(x+73)*Math.sin(q*1.02)
   Y=y+48*(1-q)
 }else if(k===3){
   Z+=Math.sin(spin)*24
 }else if(k===4||k===5){
   const m=Math.round(x/290)
   if(i%4!==1){
     if(m===-1){
       X=-290+(a-.5)*166
       Y=-9+Math.sin((a-.5)*4.4+t*1.54+h*.89)*44+(h-.5)*18
       Z=46*Math.cos(a*6+t*1.33)+15*b
     }else if(m===0){
       const radius=(k===4?12+68*ramp(t,.6,2.85):80)*Math.sqrt(b)
       X=Math.cos(spin+h*.65)*radius;Y=-8+Math.sin(spin+h*.65)*radius
       Z=40*Math.cos(h*tau+a*5+t)
     }else{
       const u=(a-.5)*111,vv=(b-.5)*111,face=Math.floor(h*3)
       const cx=face===0?-55.5:u,cz=face===1?55.5:vv,cy=face===2?-55.5:face===0?u:vv
       const r=.6+.31*Math.sin(t*.86)
       X=290+cx*Math.cos(r)+cz*Math.sin(r)
       Y=-8+cy*.9+(cz*Math.cos(r)-cx*Math.sin(r))*.37
       Z=cz*Math.cos(r)-cx*Math.sin(r)
     }
   }
   if(k===5&&i%6===0){
      const f=(t*.33+a)%1
      X=290-f*580;Y=-8-150*Math.sin(f*Math.PI)+10*(d-.5)
      Z=38*Math.sin(f*6.28)
   }
 }else if(k===6){
   const r=.045*Math.sin(t*.8)
   X=x*Math.cos(r)-y*Math.sin(r);Y=x*Math.sin(r)+y*Math.cos(r)
 }else if(k===7&&y<0&&i%4!==0){
   const r=-ramp(t,.26,1.36)*.36
   X=x*Math.cos(r)-(y+86)*Math.sin(r)-92*ramp(t,.26,1.36)
   Y=x*Math.sin(r)+(y+86)*Math.cos(r)-22-121*ramp(t,.26,1.36)
 }else if(k===8&&Math.abs(x)>126){
   const q=ramp(t,0,1.08)
   X= Math.sign(x)*(126+(Math.abs(x)-126)*q)
 }
 const wave=k===4||k===5?1.7:2.5
 return [X+wave*Math.sin(j*1.72+h*21),Y+wave*Math.cos(j*1.74+b*29),Z+7*Math.sin(spin)]
}
let lastIcon=[0,0,0]
let state=-1,epoch=0,age=0,from=-1
const points=new Float32Array(count*4),starts=new Float32Array(count*4)
function glow(x,y,r,hex){
 const grad=c.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,hex+'61');grad.addColorStop(.7,hex+'22');grad.addColorStop(1,hex+'00')
 c.fillStyle=grad;c.fillRect(x-r,y-r,r*2,r*2)
}
// The display and the particle paths are measured in the same space. Keep
// the bright, readable text of the credit panel clear at every aspect ratio.
function boundsFor(k){
 const node=k<23?el('driftWall'):el('sourceMovie')
 const m=surface.getBoundingClientRect()
 if(!node||node.hidden||!m.width)return {x:0,y:0,rx:310,ry:175}
 const b=node.getBoundingClientRect(),s=960/m.width
 return {x:(b.x+b.width/2-m.x-m.width/2)*s,y:(b.y+b.height/2-m.y-m.height/2)*s,rx:b.width*.5*s,ry:b.height*.5*s}
}
function floating(i,t,k,bounds){
 const [a,b,h,d,v]=seeds[i]
 const card=k>=23
 const phase=t*(.13+.17*v)*(h>.46?-1:1)+tau*a
 const drift=(.4+.6*Math.sin(t*.76+tau*b))
 // Stream at three depths, behind the photo seams and in front of the
 // feathered outside edge. The center of the native panel stays clear.
 const r=card?1.04+.24*b+.08*drift:.67+.65*b+.12*drift
 const x0=Math.cos(phase),y0=Math.sin(phase)
 const x=card?Math.sign(x0)*Math.pow(Math.abs(x0),.53):x0
 const y=card?Math.sign(y0)*Math.pow(Math.abs(y0),.53):y0
 const span=Math.min(bounds.ry,175)
 return [bounds.x+x*(bounds.rx*.93+10)*r,bounds.y+y*(bounds.ry*.94+7)*r+Math.cos(phase*4+h*7)*span*.043,
    38*Math.sin(phase+tau*d),(v>.90?.92:v>.71?.49:.1)*(.74+.26*Math.sin(t*1.45+tau*h))]
}
function pointFor(k,t,time,i,field){
 const [a,b,h,d,s]=seeds[i]
 if(field)return floating(i,time,k,field)
 const [x,y,z]=targets[k][i]
 let X=x,Y=y,Z=z,A=1
 if(k<19){
   const dir=i%2?1:-1,dx=x-dir*248
   const r=.20*Math.sin(time*.64+dir*.47)
   X=dir*248+dx*Math.cos(r)-z*Math.sin(r)
   Y=y+Math.sin(time*.96+dir)*5
   Z=z*Math.cos(r)+dx*Math.sin(r)
   if(k===0&&dir<0){
     const u=(y+109)/218
     const theta=u*2*tau
     const edge=55*Math.sin(theta)
     const rel=Math.max(-1,Math.min(1,dx/(Math.abs(edge)<3?3:edge)))
     const twist=theta+.16*Math.sin(time*.72)
     X=-248+55*rel*Math.sin(twist)
     Z=24*rel*Math.cos(twist)
   }
   if(k===2||k===3){
     if(dir>0&&dx>-84&&y<62){
       const f=ramp(t,.22+.41*h,.99+.62*h)
       X=248+dx*f;Y=mix(4,Y,f);Z+=Math.sin(t+a*tau)*14
     }
   }
   if(k===14&&dir>0&&Math.abs(dx)<96&&Math.abs(Math.abs(y)-60)<19)X+=9*Math.sin(1.55*t)
   if(k===16){X+=dir*(1-ramp(t,0,.95))*22}
   // A few of the same lights carry the thought between the two drawings.
   // Their route dips under the sun and dims in the reflection.
   if(i%18===0){
     const f=(time*.29+b)%1
     X=mix(-142,142,f)
     Y=44+31*Math.sin(tau*f+time*.48)+22*(h-.5)
     Z=15*d;A=.64*Math.sin(Math.PI*f)
   }
 }else{
   const body=closingPoint(k-25,t,time,i)
   X=body[0];Y=body[1];Z=body[2]
   if(k===28&&i%3===0){
     const px=mark[i];X=.72*px[0];Y=.72*px[1];Z=px[2]
   }
   if(k===32&&i%4===0)Y-=111*ramp(t,.34,1.3)
   const size=k===33?.80:k===32?.85:k===25?.87:k===29||k===30?1:.92
   X*=size;Y=Y*size+(k===33?-56:k===32?-15:k===25?21:0)
 }
 return [X+1.45*Math.sin(time*1.63+11*d),Y+1.9*Math.cos(time*1.42+h*17),Z,A]
}
let fadeOut=0
window.storyAfterCredits=(now,k,exit,lift)=>{
 if(k<0||k>=targets.length||exit>=.5||lift<.5){
   state=-1;surface.hidden=true;return
 }
 if(state!==k){
   from=state;state=k
   starts.set(points)
   epoch=movie?frameData[phaseRecords[k]].ms:now
 }
 age=reduce?4:Math.max(0,(now-epoch)*.001-(k===25?.38:0))
 const time=reduce?2:now*.001
 const turn=reduce?1:ramp(age,.01,.84)
 const initial=from<0?(movie&&k===0?1:ramp(age,0,.63)):1
 const opacity=ramp(lift,.5,.97)*(1-ramp(exit,.015,.42))*initial
 if(k===25&&age===0){surface.hidden=true;return}
 if(opacity<.001){surface.hidden=true;return}
 surface.hidden=false
 const vw=surface.clientWidth,vh=surface.clientHeight
 if(!vw||!vh)return
 const d=movie?devicePixelRatio:Math.min(2.35,devicePixelRatio,Math.sqrt(1430000/(vw*vh)))
 const W=Math.round(vw*d),H=Math.round(vh*d)
 if(surface.width!==W||surface.height!==H){surface.width=W;surface.height=H}
 surface.style.opacity=opacity
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)
 c.setTransform(W/960,0,0,W/960,W/2,H/2)
 const field=k>=19&&k<=24?boundsFor(k):null
 if(!field){
   c.globalAlpha=turn
   if(k<19){glow(-248,0,166,'#4e2969');glow(248,0,166,'#4e2969')}
   else glow(0,-8,211,'#491b51')
 }
 const height=H*480/W
 for(let i=0;i<count;i++){
   const [a,b,h,v,q]=seeds[i],j=i*4
   const sample=pointFor(k,age,time,i,field)
   if(turn<1&&from>=0){
      const p=ramp(age,.02+.18*v,.59+.245*h),arc=p*(1-p)*4
      for(let n=0;n<4;n++)points[j+n]=mix(starts[j+n],sample[n],p)
      points[j]+=Math.sin(tau*a)*23*arc
      points[j+1]+=(Math.cos(tau*b)*19+16)*arc
      points[j+2]+=45*Math.sin(h*11)*arc
   }else{
      for(let n=0;n<4;n++)points[j+n]=sample[n]
   }
   const rx=points[j],ry=points[j+1],rz=points[j+2],focus=1130/(1130-rz)
   const x=rx*focus,y=ry*focus
   const dim=ramp(height-Math.abs(y),0,28)*ramp(480-Math.abs(x),0,30)
   let alpha=dim*points[j+3]*(.68+.24*Math.cos(time*2+q*26.4)+rz*.002)
   if(field&&k>=23){
     const bx=Math.abs(x-field.x)/field.rx,by=Math.abs(y-field.y)/field.ry
     alpha*=ramp(Math.max(bx/.81,by/.85),.98,1.15)
   }
   if(alpha<.028)continue
   const w=(10+10*v+(q>.97?14:0))*focus
   const color=y<-50?i%3===0?1:2:x>100?i%3===0?3:2:i%3===0?0:4
   c.globalAlpha=clamp(alpha)
   c.drawImage(sprites[color],x-w/2,y-w/2,w,w)
 }
 c.globalAlpha=1
}
})()
