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
const logo=el('openMark')
const gradient=['#ffbedb','#fff1dc','#f3c7ff','#bfc5ff','#ff99df']
const imageIDs=[1069,110,1039,1015,106,133]
const images=imageIDs.map(id=>{
 const uri='media/drift/'+id+'.jpg'
 const wallPhoto=document.querySelector('#driftPlane img[src="'+uri+'"]')
 if(wallPhoto?.naturalWidth)return wallPhoto
 const im=new Image()
 im.decoding='async'
 im.onerror=()=>{im.onerror=null;im.src=uri+'?retry=1'}
 im.src=uri
 im.onload=()=>{if(reduce)invalidate()}
 return im
})
if(movie)window.warmEnding=()=>Promise.all(images.map(m=>m.decode()))
let seed=13141
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const count=1330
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
    const spread=(s>.9?21:4)*(v-.5)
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
const targets=[light,unlocked,windows,ring,ecosystem,ecosystem,radiance,parcel,doors]
const points=new Float32Array(count*3),starts=new Float32Array(count*3)
let state=-1,at=0,age=0,from=-1,priorAge=0
function mixPoint(i,arr,sample,q){
 const offset=i*3
 for(let j=0;j<3;j++)points[offset+j]=mix(arr[offset+j],sample[j],q)
}
function halo(x,y,size,col){
 const mat=c.createRadialGradient(x,y,0,x,y,size)
 mat.addColorStop(0,col+'89');mat.addColorStop(.32,col+'4a');mat.addColorStop(1,col+'00')
 c.fillStyle=mat;c.fillRect(x-size,y-size,2*size,2*size)
}
function icon(x,y,width,a=1){
 if(!logo.complete||!logo.naturalWidth||width<1)return
 c.save();c.globalAlpha*=a
 halo(x,y,width*1.23,'#ed8ce9')
 c.shadowColor='#ffd2ee90';c.shadowBlur=surface.width*.028
 c.drawImage(logo,x-width/2,y-width/2,width,width);c.restore()
}
function beam(x1,y1,x2,y2,phase,alpha){
 c.save();c.globalAlpha*=alpha
 const route=curve([x1,y1],[mix(x1,x2,.45),y1-70],[mix(x1,x2,.55),y2+25],[x2,y2])
 c.beginPath()
 for(let j=0;j<=44;j++){const p=route(j/44);if(j)c.lineTo(...p);else c.moveTo(...p)}
 c.lineWidth=2;c.strokeStyle='#ffcef8a1';c.stroke()
 for(let j=0;j<4;j++){
    const a=(phase+j*.25)%1
    const [x,y]=route(a)
    c.drawImage(sprites[j],x-18,y-18,36,36)
 }
 c.restore()
}
function photo(im,x,y,w,a){
 if(!im.complete||!im.naturalWidth)return
 c.save();c.translate(x,y);c.rotate(a)
 const h=w*.66
 c.shadowColor='#44134688';c.shadowBlur=surface.width*.022
 rectPaint(c,-w/2,-h/2,w,h,w*.105,'#e8d5ff')
 c.clip();c.shadowBlur=0
 c.drawImage(im,-w/2,-h/2,w,h)
 rectPaint(c,-w/2,-h/2,w,h,w*.105,null,'#ffffffe0',2);c.restore()
}
function trail(k,t,v){
 c.save();c.globalAlpha*=v
 if(k===0){
   for(let i=0;i<6;i++){
     const dir=i<3?-1:1,j=i%3
     const l=ramp(t,.08*i,.08*i+1.16)
     const x=dir*mix(470,j===1?338:243,l),y=(j-1)*115+9*Math.sin(t*1.25+i*3)
     beam(x,y,0,-23,t*.6+i*.27,.66*l)
     photo(images[i],x,y,132+18*l,.136*dir*(j-1)+.043*Math.sin(t+i))
   }
 }else if(k===1){
   halo(0,52,119,'#ffbbc2')
 }else if(k===2){
   for(let j=0;j<4;j++){
     const d=(j%2?-1:1),n=1+(j>>1),f=ramp(t,.06*j,.76+.06*j)
     c.save();c.globalAlpha*=f*(.76-.21*n);c.translate(d*120*n*f,-18*n+4*Math.sin(t));c.rotate(d*.082*n*f)
     rectPaint(c,-166,-115,332,235,24,'#53255b4a','#ffdbff',2.5)
     c.fillStyle='#f6cfff';c.fillRect(-165,-70,330,1.7)
     for(let i=0;i<3;i++)circlePaint(c,-139+19*i,-92,5,'#fff2ee')
     c.restore()
   }
 }else if(k===3){
   for(let i=0;i<5;i++){
     const a=i*tau/5-.45+t*.17
     const x=Math.cos(a)*257,y=Math.sin(a)*136
     beam(0,0,x,y,t*.49+i*.2,.68)
     const colors=['#eeb5ff5e','#9abcff64','#ffb1b754']
     circlePaint(c,x,y,41,colors[i%3]);c.lineWidth=1.5;c.strokeStyle='#ffe9fdb8';c.stroke()
     symbol(c,['image','chart','bulb','panel','shapes'][i],x,y,40,'#fff6ff',1.52)
   }
 }else if(k===4||k===5){
   const back=k===5
   const names=english?['Designer','Biology teacher','Engineer']:['设计师','生物学老师','工程师']
   for(let i=0;i<3;i++){
     const h=ramp(t,-.2+(back?0:i*.44),.48+(back?0:i*.44))
     const x=(i-1)*290
     halo(x,-8,127,['#d360b9','#9266d6','#698aea'][i])
     if(i){
       const x1=x-185,x2=x-105
       beam(back?x2:x1,-8,back?x1:x2,-8,t*.8,h)
     }
     c.save();c.globalAlpha*=h
     c.shadowBlur=11;c.shadowColor='#17092e'
     label(c,names[i],x,147,english?28:31,560,'#fff9fd','center')
     c.restore()
   }
 }else if(k===7){
   halo(0,20,143,'#ff8ec9')
   const scatter=(t*.42)%1
   for(let i=0;i<84;i++){
     const [a,b,d,r]=seeds[i],p=(scatter+a)%1
     const x=(b-.5)*570*p,y=44-270*p*(.5+d*.6)+65*p*p
     const w=(13+19*r)*Math.sin(Math.PI*p)
     c.drawImage(sprites[i%5],x-w/2,y-w/2,w,w)
   }
 }else if(k===8){
   c.save()
   const m=c.createLinearGradient(0,-175,0,155)
   m.addColorStop(0,'#ffb4f25d');m.addColorStop(.7,'#fffff437');m.addColorStop(1,'#ffbcf5a6')
   c.beginPath();c.arc(0,-53,124,Math.PI,tau);c.lineTo(124,154);c.lineTo(-124,154);c.closePath()
   c.fillStyle=m;c.fill()
   halo(0,145,123,'#fff9de')
   c.scale(1,.075);halo(0,1906,342,'#ffd1ff');c.restore()
 }
 c.restore()
}
function motif(k,t,j,i){
 const [x,y,z]=targets[k][i]
 const [a,b,h,d,s]=seeds[i]
 const spin=t*.56+a*tau
 let X=x,Y=y,Z=z
 if(k===0){
   const join=ramp(t,.25*d,1.5+1.12*h)
   X=mix((a-.5)*772,x,join)
   Y=mix(255*(b-.5)+60*Math.cos(spin),y,join)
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
   const r=-t*.19
   X=x*Math.cos(r)-y*Math.sin(r);Y=x*Math.sin(r)+y*Math.cos(r)
 }else if(k===7&&y<0){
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
function effectPose(k,time){
 if(k===3)return [0,0,139]
 if(k===6)return [0,0,188]
 if(k===7)return [0,57-100*ramp(time,.34,1.31),112]
 if(k===8)return [0,-10,108+52*ramp(time,.44,1.8)]
 return [0,0,0]
}
let fromLogo=[0,0,0]
window.storyAfterCredits=(now,k,exit)=>{
 if(k<0||k>=targets.length||exit>=.54){
   state=-1;surface.hidden=true;return
 }
 const activeTime=movie?(now-frameData[phaseRecords[k+firstWork+6]].ms)*.001:0
 if(state!==k){
   from=state;priorAge=age;state=k;starts.set(points)
   fromLogo=lastIcon.slice()
   at=now
 }
 age=reduce?3.42:movie?Math.max(0,activeTime-(k===0?1.86:0)):Math.max(0,(now-at)*.001-(k===0?.36:0))
 const time=reduce?1:now*.001
 const turn=reduce?1:ramp(age,.02,.81)
 const opacity=(1-ramp(exit,.02,.47))*(from<0?ramp(age,.025,.59):1)
 if(opacity<.001){surface.hidden=true;return}
 surface.hidden=false;surface.style.opacity=opacity
 const width=surface.clientWidth
 const d=movie?devicePixelRatio:Math.min(2,devicePixelRatio,1480/width)
 const W=Math.round(width*d)
 if(surface.width!==W){surface.width=W;surface.height=Math.round(W/2)}
 c.setTransform(W/960,0,0,surface.height/480,W/2,surface.height/2)
 c.clearRect(-481,-241,962,482)
 const lift=k===8?-28:k===7?10:0
 const y=mix(from===8?-28:from===7?10:0,lift,turn)
 c.save()
 c.translate(0,y)
 halo(0,0,k<2?227:255,'#471550')
 if(from>=0&&turn<1)trail(from,priorAge+age,1-turn)
 trail(k,age,turn)
 const ct=reduce?0:.1*Math.sin(time*.8)
 const blink=.16*Math.cos(time*1.16)
 for(let i=0;i<count;i++){
    const [a,b,h,v,q]=seeds[i],j=i*3
    let pos=motif(k,age,time,i)
    if(turn<1&&from>=0){
      const p=reduce?1:ramp(age,.03+.19*v,.54+.245*h)
      mixPoint(i,starts,pos,p)
      const ease=p*(1-p)*4
      points[j]+=Math.sin(tau*a)*17*ease;points[j+1]+=Math.cos(tau*b)*21*ease
      points[j+2]+=38*Math.sin(h*11)*ease
    }else{
      points[j]=pos[0];points[j+1]=pos[1];points[j+2]=pos[2]
    }
    const rx=points[j],ry=points[j+1],rz=points[j+2]+rx*ct
    const focus=1070/(1070-rz)
    const w=(12+12*v+(q>.975?14:0))*focus
    const color=ry<-50?i%2===0?1:2:rx>100?i%2===0?3:2:i%2===0?0:4
    c.globalAlpha=clamp(.68+blink*.25+.25*Math.cos(time*2+q*26.4)+rz*.002)
    c.drawImage(sprites[color],rx*focus-w/2,ry*focus-w/2,w,w)
 }
 c.globalAlpha=1
 const dest=effectPose(k,age)
 lastIcon=dest.map((value,i)=>mix(fromLogo[i],value,turn))
 icon(...lastIcon)
 c.restore()
}
})()
