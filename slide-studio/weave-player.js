// The website and the downloadable SDK asset use the same fragment source.
function makeWeave(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,depth:false,antialias:false,preserveDrawingBuffer:false})
  if(!gl)return null
  const shader=(type,source)=>{
    const s=gl.createShader(type)
    gl.shaderSource(s,source)
    gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    return s
  }
  const program=gl.createProgram()
  gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'))
  gl.attachShader(program,shader(gl.FRAGMENT_SHADER,weaveAsset.source))
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const b=gl.createBuffer(),attr=gl.getAttribLocation(program,'a')
  gl.bindBuffer(gl.ARRAY_BUFFER,b)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,-1,3,3,-1]),gl.STATIC_DRAW)
  gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0)
  gl.enableVertexAttribArray(attr)
  const [size,clock,speed,pointer,warmth]=['resolution','time','speed','pointer','warmth'].map(n=>gl.getUniformLocation(program,'u_'+n))
  let cursor=[.5,.5],target=[.5,.5],elapsed=4.2,last=0
  const slider=document.getElementById('warmth')
  canvas.addEventListener('pointermove',e=>{
    const r=canvas.getBoundingClientRect()
    target=[(e.clientX-r.x)/r.width,1-(e.clientY-r.y)/r.height]
  })
  canvas.addEventListener('pointerleave',()=>{target=[.5,.5]})
  return (ms,frozen)=>{
    if(ms===last)return
    const ratio=Math.min(1.5,devicePixelRatio,Math.sqrt(680000/Math.max(1,canvas.clientWidth*canvas.clientHeight)))
    const width=Math.max(2,Math.round(canvas.clientWidth*ratio)),height=Math.max(2,Math.round(canvas.clientHeight*ratio))
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height)}
    if(!frozen)elapsed+=Math.min(55,ms-last)*.001
    last=ms
    cursor=cursor.map((v,i)=>v+.13*(target[i]-v))
    gl.uniform2f(size,width,height)
    gl.uniform1f(clock,elapsed)
    gl.uniform1f(speed,weaveAsset.settings.speed)
    gl.uniform1f(warmth,Number(slider.value)*.01)
    gl.uniform3f(pointer,cursor[0],cursor[1],0)
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
}
