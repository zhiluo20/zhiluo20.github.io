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
function show(obj,f,passive=false){
 const value=String(clamp(f))
 if(obj.style.opacity!==value)obj.style.opacity=value
 if(obj.tagName==='SECTION'||obj.id==='intro'||obj.id==='ambient'){
  if((value==='0')!==obj.hasAttribute('data-sleep'))obj.toggleAttribute('data-sleep',value==='0')
 }
 if(obj.tagName==='SECTION'){
  const events=!passive&&f>.7?'auto':'none'
  if(obj.style.pointerEvents!==events)obj.style.pointerEvents=events
  if(obj.inert!==(passive||f<.7))obj.inert=passive||f<.7
 }
}
// Follow the browser until the visitor picks a language for this site.
const words={"画布":"Canvas","智能补全":"Autocomplete","AI 创作":"Creating","舞台":"Stage","观众席":"Audience","演讲者":"Presenter","Slide Studio · 下一代演示文稿是什么样的？":"Slide Studio · What’s next for presentations?","素材来源":"Asset credits","Slide Studio《余晖》":"Slide Studio · Afterglow","余晖 · 河畔灯光节":"Afterglow · Riverside Light Festival","向下滚动":"Scroll down","下一代演示文稿":"What’s next for","是什么样的？":"presentations?","AI 生成示例":"AI example","余晖河畔灯光节示例预览":"Preview of Afterglow, a riverside light festival","《余晖》河畔灯光节":"Afterglow · Riverside Light Festival","含完整 AI 指令和四页讲稿":"Includes the full AI prompt and notes for all four slides in Chinese","下载 AI 生成示例":"Download the AI example","交互图表画廊":"Interactive chart gallery","交互图表":"Interactive charts","把数据做成会动的图表。":"Bring your data to life.","轻点图表看细节，现场回应提问。":"Tap a chart to answer questions as they come up.","浏览 26 种图表":"Explore 26 charts","创意中心":"Creative Center","把网页和动效放进演示文稿。":"Put live web pages and animations on your slides.","现场翻相册、点按钮，边讲边互动。":"Flip through photos or use a button as you present.","浏览创意素材":"Browse assets","9 件素材":"9 assets","创意中心素材来源":"Creative Center sources","动效、控件、照片，一处选用。":"Motion, controls and photos in one place.","切换 React Bits 相册预览":"Switch React Bits gallery previews","切换相册动效":"Try another gallery","切换日间与夜间":"Switch between day and night","试试昼夜开关":"Try the day and night switch","翻看下一张 Unsplash 照片":"Next Unsplash photo","纽约的城市天际线":"New York City skyline","佩特拉的砂岩立面":"Sandstone façade in Petra","纽约熨斗大厦":"Flatiron Building in New York","翻看摄影作品":"Next photo","查看素材署名":"See artist credits","素材作者与来源":"Creators and sources","背景动效预览":"Animated background preview","查看素材作者":"Meet the creator.","和使用许可":"Check the license.","在 Slide Studio 里可查看署名和原作链接。":"Slide Studio keeps the creator’s name and the link to the original with each asset.","在 React Bits 查看原作":"View on React Bits","许可":"License","←　返回创意中心":"← Back to Creative Center","流光织幕，使用 Slide Studio SDK 打包的实时光带":"Luminous Weave, a live animation built with the Slide Studio SDK","拨动滑块，编辑素材":"Slide to edit","冷暖":"Warmth","恢复默认光色":"Reset the color","恢复素材默认光色":"Reset the original color","实时调整流光织幕的冷暖":"Adjust the warmth of Luminous Weave","把代码做成可编辑的动效。":"Turn code into an editable animation.","在幻灯片上拖动滑块，实时调整光色。":"Drag the slider on the slide to change the light in real time.","下载当前动效":"Download this effect","开发文档":"Developer docs","下载 SDK":"Get the SDK","为你的 Agent Harness 接入 10 个演示工具":"Give your agent harness 10 presentation tools.","选择创作示例":"Choose a workflow","用 Codex 把一份大纲做成可编辑的演示文稿。":"Use Codex to turn an outline into editable slides.","在支持 MCP 的客户端里，用 DeepSeek 把数据做成图表。":"Use DeepSeek in an MCP client to turn data into charts.","查看 MCP 接入指南":"Read the MCP guide","下载 Slide Studio":"Download Slide Studio","继续下滑，了解 Slide Studio 的创作故事":"Scroll down for the story behind Slide Studio","我为什么做":"Why I built ","「意映工坊」":"Slide Studio","你好，我是罗志，":"Hi, I’m Zhi Luo, ","一名分子生物学家，也是一名 AI 工程师。":"a molecular biologist and AI engineer.","我想带你一起，一边静静欣赏落日，一边听听我的故事。":"Join me for a quiet sunset while I tell you my story.","做科研汇报时，我一直希望能有一张接得住现场提问的幻灯片。":"When I present my research, I’ve always wanted a slide that could keep up with questions from the audience.","比如，我刚讲到两组数据之间的差异，台下有人问：「这是大多数样本的共同变化，还是少数几个极端值拉高了平均数？」":"Say I’ve just shown a difference between two groups. Someone asks, “Did most samples change, or did a few outliers pull up the average?”","这时候，我希望只需要在折线图上轻轻一点，每个样本的原始数据就能在大家眼前逐一展开。":"I want to tap the line chart and let everyone see the raw data unfold, one sample at a time.","我能想象出这个画面，却未必知道该怎样制图、怎样设计动画。":"I could picture it, even if I didn’t know how to draw the chart or animate it.","后来我想，AI 都能写代码了，为什么我的想法还得等 PowerPoint 里多出一个按钮？":"Then it struck me. If AI can write code, why should I wait for PowerPoint to add a button for my idea?","如果我能把脑海中的画面用一句话描述给 AI，它就能帮我实现，该有多好！":"What if I could describe what I saw in my head in a single sentence and have AI build it?","又比如，到了年底，需要做一份年度项目汇报。":"Then there’s the annual project presentation.","明明手头已经有了一份详尽的文字报告，我却还要花上大把时间整理大纲、寻找素材、设计版式。":"I already had a detailed written report. Yet I still spent hours outlining the talk, finding visuals and laying out slides.","如果能直接把报告交给 AI，让它理解我的工作，挑选合适的素材，设计出一份有审美、有逻辑、还能让我随心修改的演示文稿，那该多省心啊！":"Imagine handing the report to an AI that understands my work, finds the right visuals and designs a clear, beautiful deck I can still edit any way I like.","带着这些想法，我用 Vibe Coding 做出了 Slide Studio。":"Those ideas led me to build Slide Studio through vibe coding.","我试着从一个问题出发：":"I started with a question.","如果演示文稿诞生在 AI 时代，":"If presentations were invented in the age of AI,","它应该是什么样子？":"what would they look like?","为此，我重新设计了演示文稿的底层架构，跳出传统 XML 文稿格式的框框，让每一页幻灯片都能直接运行代码。":"I redesigned how a presentation works under the hood. Moving beyond traditional XML documents meant every slide could run code directly.","复杂的动效、交互式数据可视化，甚至一个可以现场操作的产品原型，都能成为演示文稿的一部分。":"A slide can hold complex motion, an interactive data visualization or even a product prototype you can demo live.","你可以把想法告诉 AI，让它用代码实现，再亲手调整到满意为止。":"Describe your idea to AI, let it write the code, then fine-tune the result yourself until it feels right.","我给它取了个中文名字，叫「意映工坊」。":"I gave it a Chinese name, Yìyìng Gōngfáng.","「意映」，是把心中所想映成眼前所见。":"“Yìyìng” means turning what you imagine into something you can see.","「工坊」，是给你留一个可以动手尝试、反复打磨创意的地方。":"“Gōngfáng” means a workshop, a place to try things out and keep refining your ideas.","让好作品被看见，":"Celebrating the work ","也让创作者被看见":"and the people behind it","在制作 Slide Studio 的过程中，我接触到了许多令人惊艳的开源作品。":"While building Slide Studio, I came across some extraordinary open-source projects.","每当看到一个精妙的交互设计，或是一段漂亮的光影动画，我都会忍不住感叹，原来还可以这样做！":"A clever interaction or a beautiful play of light would stop me in my tracks. I didn’t know you could do that!","但我也时常在想，一件作品经过无数次分享和使用之后，还有多少人知道最初创造它的人是谁？":"But after a piece of work has been shared and reused countless times, how many people still know who made it?","因此，在整理和收录这些素材时，我逐一核对了原创设计师和作品出处，并通过专门设计的 Slide Studio SDK 素材协议，将创作者署名、作品来源和许可信息与素材绑定在一起。":"I checked the original designer and source of each asset. I designed the Slide Studio SDK asset format so the credit, source and license travel with the work.","我希望，哪怕一件作品辗转到了第十个人、第一百个人手里，最初创造它的人依然能够被看见。":"Whether you’re the tenth person to use something or the hundredth, I want you to see who created it.","这是我对原创设计师的一份敬意。":"That’s my way of thanking the original designers.","我也希望通过这样的方式，让素材的分享和使用更加规范，让普通人不必再花费大量时间四处寻找资源，还能在欣赏优秀作品的过程中，偶然遇见属于自己的创作灵感。":"I want sharing and reuse to feel straightforward. Instead of spending hours hunting down assets, you might find inspiration in someone else’s work.","为什么选择免费？":"Why make it free?","在 AI 时代，复刻一款软件的门槛或许会越来越低。":"As AI improves, it may get easier and easier to reproduce a piece of software.","但我真正想建立的，是一个围绕未来演示文稿的创作生态。":"What I want to build is a community of people shaping the future of presentations.","我期待有一天，一位设计师创作的粒子动效，被一位生物学老师用来讲解分子扩散，又被一位工程师用来展示产品原型。":"Imagine a designer’s particle animation helping a biology teacher explain molecular diffusion, then helping an engineer show a prototype.","素不相识、来自不同行业的人，因为一个小小的创意产生了联系，而他们都能找到最初的那位设计师。":"One small idea connects people in different fields who have never met. Each of them can find the designer who started it.","这才是我心中「意映工坊」最有意思的样子。":"That’s what excites me most about Slide Studio.","所以，我选择让 Slide Studio 对个人免费开放，包括个人商业演示。":"That’s why Slide Studio is free for individuals, including for their own commercial presentations.","我不希望收费成为大家尝试它、使用它，或参与这个生态的第一道门槛。":"I don’t want a price tag to stop anyone from trying it, using it or joining the community.","GitHub、赞助与合作":"GitHub, sponsorship and partnerships","GitHub 项目、赞助与合作":"GitHub projects, sponsorship and partnerships","GitHub 项目":"On GitHub","获取最新版本、模板与开发工具。":"Releases, templates and tools.","在 GitHub 查看 Slide Studio 发布与素材库":"View Slide Studio releases and assets on GitHub","在 GitHub 查看 Slide Studio SDK":"View the Slide Studio SDK on GitHub","赞助作者":"Sponsor Zhi","支持罗志继续开发 Slide Studio。":"Help Zhi keep building Slide Studio.","在爱发电赞助":"Sponsor on Afdian","寻求合作":"Partner with us","产品集成、内容共创与品牌合作。":"Integrations, creative projects and more.","联系团队":"Contact the team","支持与条款":"Help and policies","支持":"Support","隐私政策":"Privacy","用户协议":"Terms","重播图表动画":"Replay chart animation","关闭图表":"Close chart","移动指针或轻触图表，查看示例数据":"Hover or tap to explore the data","上一种图表":"Previous chart","下一种图表":"Next chart","回到开场":"Back to the opening","下载":"Download","自动播放":"Autoplay","重看演示":"Replay","请启用 JavaScript 观看演示。":"Enable JavaScript to watch the presentation.","开场":"Opening","余晖":"Afterglow","作者与许可":"Credits","创作故事":"Our story","项目与合作":"Community","暂停":"Pause","夕阳下沉，金色倒影随波摇曳":"The sun sinks. Gold ripples across the river.","落日缓缓沉入江心":"The sun slips into the river.","今夜，光在水面等你":"Tonight, light awaits you on the water.","河畔灯光节":"Riverside Light Festival","用 Slide Studio 意映工坊制作演示文稿。在幻灯片中展示交互图表、网页和动效，下载《余晖》示例与完整 AI 指令和四页讲稿。":"Create presentations with interactive charts, live web pages and animations. Explore Slide Studio and download the four-slide Afterglow example.","Slide Studio 意映工坊":"Slide Studio","下一代演示文稿是什么样的？":"What’s next for presentations?","柱形图":"Column","条形图":"Bar","折线图":"Line","面积图":"Area","饼图":"Pie","圆环图":"Doughnut","散点图":"Scatter","气泡图":"Bubble","组合图":"Combo","雷达图":"Radar","股价图":"Stock","曲面图":"Surface","矩形树图":"Treemap","旭日图":"Sunburst","直方图":"Histogram","帕累托图":"Pareto","箱形图":"Box plot","瀑布图":"Waterfall","漏斗图":"Funnel","填充地图":"Filled map","环形进度":"Radial gauge","玫瑰图":"Rose chart","发光峰峦":"Glowing ridges","3D 体素峰":"3D voxel peak","光晕象限":"Glow quadrant","河流光波":"Streamgraph"}
const languageInput=document.getElementById('language')
const languageStorage='slide-studio-language'
const locales=['auto','zh','en']
let selectedLanguage='auto'
try{
 const saved=localStorage.getItem(languageStorage)
 if(locales.includes(saved))selectedLanguage=saved
}catch{}
const preset=new URLSearchParams(location.search).get('lang')
if(locales.includes(preset))selectedLanguage=preset
const browserLanguage=()=>/^zh(?:-|$)/i.test(navigator.languages?.[0]||navigator.language||'en')?'zh':'en'
let english=(selectedLanguage==='auto'?browserLanguage():selectedLanguage)==='en'
const tr=original=>english?(words[original]??original):original
const languageBindings=[]
const walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT)
while(walker.nextNode()){
 const node=walker.currentNode
 if(node.parentElement.closest('script,style,svg,#heroName span,#languages'))continue
 const original=node.data,term=original.trim()
 if(!term||!Object.hasOwn(words,term))continue
 languageBindings.push(()=>{node.data=english?original.replace(term,words[term]):original})
}
for(const element of document.querySelectorAll('[aria-label],[alt],[title],meta[content]')){
 for(const key of ['aria-label','alt','title','content']){
  const original=element.getAttribute(key)
  if(original&&Object.hasOwn(words,original))languageBindings.push(()=>element.setAttribute(key,tr(original)))
 }
}
const originalRegions={"斐济":"Fiji","TZ":"Tanzania","ESH":"W. Sahara","加拿大":"Canada","美国":"United States of America","哈萨克斯坦":"Kazakhstan","乌兹别克斯坦":"Uzbekistan","巴布亚新几内亚":"Papua New Guinea","印度尼西亚":"Indonesia","阿根廷":"Argentina","智利":"Chile","CD":"Dem. Rep. Congo","索马里":"Somalia","肯尼亚":"Kenya","苏丹":"Sudan","乍得":"Chad","海地":"Haiti","DO":"Dominican Rep.","俄罗斯":"Russia","BS":"Bahamas","FK":"Falkland Is.","ノルウェー":"Norway","格陵兰":"Greenland","TF":"Fr. S. Antarctic Lands","TL":"Timor-Leste","南非":"South Africa","莱索托":"Lesotho","墨西哥":"Mexico","乌拉圭":"Uruguay","巴西":"Brazil","玻利维亚":"Bolivia","秘鲁":"Peru","哥伦比亚":"Colombia","巴拿马":"Panama","哥斯达黎加":"Costa Rica","尼加拉瓜":"Nicaragua","洪都拉斯":"Honduras","萨尔瓦多":"El Salvador","危地马拉":"Guatemala","伯利兹":"Belize","委内瑞拉":"Venezuela","圭亚那":"Guyana","苏里南":"Suriname","法國":"France","厄瓜多尔":"Ecuador","波多黎各":"Puerto Rico","牙买加":"Jamaica","古巴":"Cuba","津巴布韦":"Zimbabwe","博茨瓦纳":"Botswana","纳米比亚":"Namibia","塞内加尔":"Senegal","马里":"Mali","毛里塔尼亚":"Mauritania","贝宁":"Benin","尼日尔":"Niger","尼日利亚":"Nigeria","喀麦隆":"Cameroon","多哥":"Togo","加纳":"Ghana","CI":"Côte d'Ivoire","几内亚":"Guinea","几内亚比绍":"Guinea-Bissau","利比里亚":"Liberia","塞拉利昂":"Sierra Leone","布基纳法索":"Burkina Faso","CF":"Central African Rep.","CG":"Congo","加蓬":"Gabon","GQ":"Eq. Guinea","赞比亚":"Zambia","马拉维":"Malawi","莫桑比克":"Mozambique","斯威士兰":"eSwatini","安哥拉":"Angola","布隆迪":"Burundi","以色列":"Israel","黎巴嫩":"Lebanon","马达加斯加":"Madagascar","PS":"Palestine","冈比亚":"Gambia","突尼斯":"Tunisia","阿尔及利亚":"Algeria","约旦":"Jordan","阿拉伯联合酋长国":"United Arab Emirates","卡塔尔":"Qatar","科威特":"Kuwait","伊拉克":"Iraq","阿曼":"Oman","瓦努阿图":"Vanuatu","柬埔寨":"Cambodia","泰国":"Thailand","老挝":"Laos","缅甸":"Myanmar","越南":"Vietnam","朝鲜民主主义人民共和国":"North Korea","大韩民国":"South Korea","蒙古国":"Mongolia","印度":"India","孟加拉国":"Bangladesh","不丹":"Bhutan","尼泊尔":"Nepal","巴基斯坦":"Pakistan","阿富汗":"Afghanistan","塔吉克斯坦":"Tajikistan","吉尔吉斯斯坦":"Kyrgyzstan","土库曼斯坦":"Turkmenistan","伊朗":"Iran","叙利亚":"Syria","亚美尼亚":"Armenia","瑞典":"Sweden","白俄罗斯":"Belarus","乌克兰":"Ukraine","波兰":"Poland","奥地利":"Austria","匈牙利":"Hungary","摩尔多瓦":"Moldova","罗马尼亚":"Romania","立陶宛":"Lithuania","拉脱维亚":"Latvia","爱沙尼亚":"Estonia","德国":"Germany","保加利亚":"Bulgaria","希腊":"Greece","土耳其":"Turkey","阿尔巴尼亚":"Albania","克罗地亚":"Croatia","瑞士":"Switzerland","卢森堡":"Luxembourg","比利时":"Belgium","荷兰":"Netherlands","葡萄牙":"Portugal","西班牙":"Spain","爱尔兰":"Ireland","新喀里多尼亚":"New Caledonia","SB":"Solomon Is.","新西兰":"New Zealand","澳大利亚":"Australia","斯里兰卡":"Sri Lanka","中华人民共和国":"China","中华民国":"Taiwan","意大利":"Italy","丹麦":"Denmark","英国":"United Kingdom","冰岛":"Iceland","阿塞拜疆":"Azerbaijan","格鲁吉亚":"Georgia","菲律宾":"Philippines","马来西亚":"Malaysia","文莱":"Brunei","斯洛文尼亚":"Slovenia","芬兰":"Finland","斯洛伐克":"Slovakia","捷克":"Czechia","厄立特里亚":"Eritrea","日本":"Japan","巴拉圭":"Paraguay","也门":"Yemen","沙特阿拉伯":"Saudi Arabia","南极洲":"Antarctica","北塞浦路斯土耳其共和国":"N. Cyprus","塞浦路斯":"Cyprus","摩洛哥":"Morocco","埃及":"Egypt","利比亚":"Libya","埃塞俄比亚":"Ethiopia","吉布提":"Djibouti","索馬利蘭":"Somaliland","乌干达":"Uganda","卢旺达":"Rwanda","BA":"Bosnia and Herz.","北马其顿":"North Macedonia","RS":"Serbia","黑山":"Montenegro","コソボ共和国":"Kosovo","特立尼达和多巴哥":"Trinidad and Tobago","SSD":"S. Sudan"}
function setLanguage(choice,persist=false){
 selectedLanguage=choice
 english=(choice==='auto'?browserLanguage():choice)==='en'
 document.documentElement.lang=english?'en':'zh-Hans'
 if(persist){
  try{if(choice==='auto')localStorage.removeItem(languageStorage);else localStorage.setItem(languageStorage,choice)}catch{}
  const u=new URL(location.href)
  if(u.searchParams.has('lang')){u.searchParams.delete('lang');try{history.replaceState(null,'',u)}catch{}}
 }
 languageBindings.forEach(apply=>apply())
 languageInput.value=choice
 languageInput.setAttribute('aria-label',english?'Language':'语言')
 languageInput.options[0].textContent=english?'System default':'跟随系统'
 el('activeLocale').textContent=english?'EN':'中文'
 studioEffects.label()
 const links=Array.from(document.querySelectorAll('#siteLinks a'))
 for(const [i,name]of ['support','privacy','terms'].entries())links[i].href=(english?'en/':'')+name+'/'
 links[3].href=english?'support/':'en/support/'
 links[3].textContent=english?'中文支持':'English support'
 links[3].lang=english?'zh-Hans':'en'
 document.querySelector('.devLinks a').href='https://github.com/zhiluo20/slide-studio-sdk/blob/main/'+(english?'README.md':'README.zh-CN.md')
 document.querySelector('.partnerInfo a').href='mailto:support@mecury.co.uk?subject='+encodeURIComponent(english?'Slide Studio partnership':'Slide Studio 合作洽谈')
 for(const {link,type,name} of galleryTiles){
   name.textContent=tr(chartNames[type])
   link.setAttribute('aria-label',(english?'Enlarge ':'放大')+name.textContent)
 }
 if(plotPanel.open)el('largeTitle').textContent=tr(chartNames[plotKinds[largeIndex]])
 cards.forEach(({b},i)=>b.setAttribute('aria-label',works[i][0]+' · '+works[i][1]+(english?' · View source':' · 查看来源')))
 pick(picked);chooseMotion(motionIndex);choosePhoto(photoIndex)
 previousWarmth=-1
 updateColor(+warmth.value)
 shownAgent=''
 chooseAgent(pinnedAgent||(t+62<170.8?'codex':'deepseek'))
 play.lastElementChild.textContent=tr(auto?'暂停':'自动播放')
 lastChapter=-1
 samplePage=-1;lastSample=-1;previousResult=-1;recentBeat=0
 invalidate()
}
languageInput.addEventListener('change',()=>setLanguage(languageInput.value,true))
addEventListener('languagechange',()=>{if(selectedLanguage==='auto')setLanguage('auto')})

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const intro=el('intro'),win=el('window'),bg=el('sunset'),glow=bg.getContext('2d',{alpha:false}),sky=studioBoot.assets.sky
// Localized headings for the scroll timeline.
const cuts=[
 ['studio',1.62,3.8,11.95,'从一张画布开始','Start with a canvas','打开新文稿，遇见你的 AI 助手。','Meet your AI assistant as you open a new deck.'],
 ['agent',3.8,6.0,11.70,'智能补全','AI autocomplete','说出你的想法，让 AI 补全创作指令。','Describe the idea. Let AI finish the prompt.'],
 ['build',6.0,8.6,13.58,'从想法到幻灯片','From idea to slides','看 AI 把一场日落写进四页幻灯片。','Watch AI build a sunset across four slides.'],
 ['stage',8.6,11.9,20.62,'走进舞台','On stage','跟着讲述的节奏，看余晖落入江心。','Watch the sun sink into the river as the story unfolds.'],
 ['audience',11.9,14.6,17.04,'从观众席到讲台','From the audience','沿过道走上舞台，来到演讲者身边。','Follow the aisle to the lectern in one continuous shot.'],
 ['presenter',14.6,18,20.2,'演讲者视角','Presenter view','查看讲稿、语音识别和 AI 复盘示例。','Follow the notes, live transcription and a sample AI review.']
]
const reel=el('reel'),screenBay=el('screenBay'),playScene=el('playScene')
// Controls are separate transparent, native-resolution UI assets. The text,
// prediction, cursor, submission and folding geometry share the scroll clock.
const mediaBase='media/motion/'
const economical=matchMedia('(max-width: 840px), (pointer: coarse)').matches||navigator.connection?.saveData
const uiArt={},glassPane=el('glassPane'),inkPane=el('promptPen')
const surfaceUI=el('scrub'),drawUI=surfaceUI.getContext('2d',{alpha:false})
const shortSide=economical?1032:1720
let currentUI='',liveGlass
// Dimensions may be known before an image can be drawn or uploaded to GL.
const texturesReady=new WeakSet()
function imageReady(image){
 return !!image&&image.complete&&image.naturalWidth>0&&texturesReady.has(image)
}
function artwork(name){
 if(!uiArt[name]){
  const img=new Image()
  img.decoding='async'
  img.onload=async()=>{
   const src=img.src
   try{await img.decode()}catch{if(!img.complete||!img.naturalWidth)return}
   if(img.src!==src||!img.complete)return
   texturesReady.add(img)
   if(name==='albedo'||name==='surface')scheduleVenue()

   currentUI=''
   invalidate()
  }
  img.onerror=()=>{if(!img.dataset.retry){img.dataset.retry='1';img.src=mediaBase+name+'.webp?retry=1'}}
  img.src=mediaBase+name+'.webp'
  uiArt[name]=img
 }
 return uiArt[name]
}
function warmScene(at){
 if(at>(navigator.connection?.saveData?3.33:.54)&&at<14.6)loadVenue()
 // Prepare each large shader once, ahead of its first visible frame.
 if(at>2.16&&at<5.90&&!resultGL&&!resultUnavailable&&!warmScene.queued){
   warmScene.queued=true
   const prepare=()=>{
    warmScene.queued=false
    if(document.hidden||resultGL||resultUnavailable||t>6.4)return
    try{resultGL=makeSunset()}catch{resultUnavailable=true}
   }
   if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:740})
   else setTimeout(prepare,150)
 }
}
function sizeUI(w,h){
 const width=economical?Math.min(w,Math.max(1216,Math.round(innerWidth*2.4))):Math.min(2432,Math.max(w,Math.round(innerWidth*1.32)))
 const height=Math.round(h*width/w)
 if(surfaceUI.width!==width||surfaceUI.height!==height){surfaceUI.width=width;surfaceUI.height=height;currentUI=''}
 drawUI.setTransform(width/w,0,0,height/h,0,0)
 surfaceUI.hidden=false
}

// The supplied Refract lens is applied to the live scene texture. All type,
// the avatar and controls are independent, unwarped foreground elements.
function applySpring(pose, position, velocity, target, rate, delta) {
    const offset = pose[position] - target;
    const damped = rate * 0.81;
    const frequency = rate * 0.58643;
    const decay = Math.exp(-damped * delta);
    const sine = Math.sin(frequency * delta);
    const cosine = Math.cos(frequency * delta);
    const tangent = (pose[velocity] + damped * offset) / frequency;
    pose[position] = target + decay * (offset * cosine + tangent * sine);
    pose[velocity] = decay * (pose[velocity] * cosine - (offset * frequency + damped * tangent) * sine);
}


const refractionPose={tx:0,ty:0,x:0,y:0,vx:0,vy:0,press:0,pressVelocity:0,down:0,stamp:-1,previous:-1,position:-1}
function aimGlass(event,down=refractionPose.down){
 if(t<2.97||t>=8.44)return
 const r=shellClip.getBoundingClientRect()
 const dx=(event.clientX-r.left)/r.width-.5,dy=(event.clientY-r.top)/r.height-.5
 const reach=1-ramp(Math.max(Math.abs(dx),Math.abs(dy)),.54,1.3)
 const pose=refractionPose
 pose.tx=reach*dx;pose.ty=reach*dy;pose.down=down*reach;pose.stamp=performance.now()
}
addEventListener('pointermove',event=>aimGlass(event),{passive:true})
addEventListener('pointerdown',event=>aimGlass(event,1),{passive:true})
for(const name of ['pointerup','pointercancel','blur'])addEventListener(name,()=>{refractionPose.down=0},{passive:true})
function composeLens(){
 const gl=glassPane.getContext('webgl',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true,powerPreference:'low-power'})
 if(!gl)return null
 const program=linkGPU(gl,'attribute vec2 xy;void main(){gl_Position=vec4(xy,0.,1.);}',`precision highp float;
uniform sampler2D layer;
uniform sampler2D defocused;
uniform vec2 resolution;
uniform vec2 center;
uniform vec2 direction;
uniform vec3 motion;
uniform vec4 glass;
uniform float curvature;
uniform vec2 extents;
uniform float focus;

float lensDistance(vec2 offset, vec2 halfSize, float roundness) {
    vec2 rectangle = abs(offset) - halfSize + roundness;
    return min(max(rectangle.x,rectangle.y),0.0) + length(max(rectangle,0.0)) - roundness;
}

vec2 normalAt(vec2 offset, vec2 halfSize, float roundness) {
    vec2 corner = abs(offset) - halfSize + roundness;
    vec2 edge = max(corner,0.) * sign(offset);
    float hit = length(edge);
    return edge / max(.0001,hit);
}

vec3 pixelAt(vec2 point) {
    vec2 uv=clamp(point,vec2(0.),vec2(1.));
    vec3 color=texture2D(layer,uv).rgb;
    vec3 blur=texture2D(defocused,uv).rgb;
    return mix(blur,color,.035+.965*focus);
}

void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    vec2 aspect = vec2(resolution.x / resolution.y,1.);
    vec2 local = (uv - center) * aspect;
    mat2 turn = mat2(direction.x, -direction.y, direction.y, direction.x);
    mat2 reverseTurn = mat2(direction.x, direction.y, -direction.y, direction.x);
    vec2 offset = turn * local;
    float pixel = 1. / resolution.y;
    float speed = min(length(motion.xy), 2.);
    float size = glass.x;
    vec2 halfSize = extents;
    float radius = curvature * min(halfSize.x,halfSize.y);
    float gap = lensDistance(offset,halfSize,radius);
    float footprint = lensDistance(offset - vec2(.046,-.126)*size,halfSize,radius);
    float shade=.46*exp(-max(footprint,0.)/(.172*size+.0001));
    float penumbra=1.-smoothstep(.18*size,.5*size,gap);
    vec3 glint=vec3(.065,.086,.15)*exp(-abs(gap)/(.065*size+.0001));
    vec4 outside=vec4(glint*penumbra,shade*penumbra);
    if(gap>1.5*pixel){gl_FragColor=outside;return;}
    float inside = max(-gap,0.);
    float bevel = min(size*.242,max(5.*pixel,radius*.47));
    float roll = 1. - smoothstep(.0,bevel,inside);
    vec2 edge = reverseTurn * normalAt(offset,halfSize,radius);
    vec2 tilt = clamp(motion.xy,vec2(-1.),vec2(1.));
    vec2 lens = local / halfSize * .105 + tilt * .024;
    float angle = roll * 1.27;
    float stripe=exp(-pow(abs((offset.x/halfSize.x-.38*tilt.x)/.68),2.));
    vec3 normal = normalize(vec3(edge * sin(angle) + lens, cos(angle)));
    vec3 view = vec3(0.,0.,1.);
    vec3 transmitted = refract(-view,normal,.665);
    vec3 reflected = reflect(-view,normal);
    float thickness = size * (glass.y + .20 * motion.z);
    vec2 displacement = thickness * transmitted.xy / max(.21, -transmitted.z);
    displacement -= local * (.094 + .041 * focus + .035 * motion.z);
    vec2 sampleUV = uv + displacement / aspect;
    vec2 split = edge * (glass.z * size * (.003+.039*roll)) / aspect;
    vec3 liquid = vec3(pixelAt(sampleUV + split).r, pixelAt(sampleUV).g, pixelAt(sampleUV - split).b);
    vec2 fog=vec2(1./aspect.x,1.)*(.0045 + .0045*(1.-focus))*(1.-roll);
    vec3 soft=(pixelAt(sampleUV+fog)+pixelAt(sampleUV-fog)+pixelAt(sampleUV+vec2(-fog.x,fog.y))+pixelAt(sampleUV+vec2(fog.x,-fog.y)))*.25;
    liquid=mix(liquid,soft,.65-.4*roll);
    float perimeter = exp(-inside / (.064 * size));
    float fresnel = pow(1. - clamp(normal.z,.0,1.),3.);
    vec2 sheet = offset / halfSize;
    float shimmer = sheet.x * .42 + sheet.y - .42 * tilt.x + .32 * tilt.y;
    float upper = smoothstep(.2,1.1,shimmer);
    float lower = smoothstep(.1,1.4,-shimmer);
    vec3 transmittedLight = liquid * vec3(.90,.956,1.) * (1. - .28 * roll) * mix(.70,.82,focus) + vec3(.052,.042,.064);
    vec3 illuminated = transmittedLight + vec3(.014,.023,.045) + vec3(.03,.04,.06) * lower;
    illuminated += vec3(.125,.139,.159) * upper * upper;
    illuminated += vec3(.08,.094,.14) * exp(-13. * abs(shimmer-.76));
    float key = dot(normalize(vec3(-.55 + tilt.x*.43,.76 + tilt.y*.28,.47)),reflected);
    float overhead = dot(normalize(vec3(.7 - tilt.x*.21,-.84 + tilt.y*.36,.1)),reflected);
    float gleam = pow(max(key,0.),46.) + .87 * pow(max(overhead,0.),27.);
    float rimAxis = .5 + .5 * dot(edge,normalize(vec2(-.57,.83) + .16 * tilt));
    float ridge = exp(-abs(inside - .023*size) / (.0054*size + .35*pixel));
    float trim = 1.-smoothstep(.3*pixel,2.4*pixel,inside);
    float edgeLine = (.24 + .70 * pow(abs(2.*rimAxis-1.),3.)) * (trim + .65 * ridge);
    vec3 ribbon = pixelAt(center - .91 * local / aspect + reflected.xy*.09);
    illuminated = mix(illuminated, ribbon, .54 * fresnel);
    illuminated += glass.w * (vec3(.78,.93,1.) * (edgeLine + .16 * perimeter + .72 * gleam) +
        vec3(.67,.64,.71) * pow(max(0.,reflected.y),14.) * (.4+.6*rimAxis)*(.22+.78*stripe));
    illuminated += vec3(.067,.068,.085) * exp(-abs(inside-.036*size) / (.025 * size));
    float coverage = 1. - smoothstep(-.66 * pixel,.66 * pixel,gap);
    gl_FragColor = mix(outside,vec4(illuminated,1.),coverage);
}`)
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(program,'xy');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 const u=Object.fromEntries('resolution layer defocused center direction motion glass curvature extents focus'.split(' ').map(name=>[name,gl.getUniformLocation(program,name)]))
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
 for(const p of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR)
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
 gl.uniform1i(u.layer,0)
 const blurLayer=makeSurface(86,46)
 blurLayer.imageSmoothingQuality='high'
 gl.activeTexture(gl.TEXTURE1)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
 for(const p of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,86,46,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
 gl.uniform1i(u.defocused,1)
 gl.activeTexture(gl.TEXTURE0)
 glassPane.addEventListener('webglcontextlost',e=>{e.preventDefault();liveGlass=null;invalidate()})
 glassPane.addEventListener('webglcontextrestored',()=>{liveGlass=undefined;invalidate()})
 return (ms,rect)=>{
  const w=surfaceUI.width,h=surfaceUI.height
  if(glassPane.width!==w||glassPane.height!==h){glassPane.width=w;glassPane.height=h;gl.viewport(0,0,w,h)}
  const focus=ramp(t,3.51,3.9)*(1-ramp(t,5.90,6.012))
  const q=refractionPose,dt=clamp((ms-q.previous)/1000)
  if(q.previous<0||dt>.15||Math.abs(t-q.position)>.36||reduce){q.x=q.y=q.vx=q.vy=q.press=q.pressVelocity=q.down=0;q.stamp=-5000}
  const hand=reduce?0:Math.exp(-Math.pow(Math.max(0,(ms-q.stamp)/1000-.5),2)*2.1)
  const speed=dt>.001&&dt<.12?(t-q.position)/dt:0
  const phase=ms*.001
  const flow=reduce?0:1-hand
  applySpring(q,'x','vx',q.tx*hand+.15*Math.sin(phase*.86+.65)*flow,15,dt)
  applySpring(q,'y','vy',q.ty*hand+.08*Math.cos(phase*.71)*flow-.04*Math.tanh(speed),15,dt)
  applySpring(q,'press','pressVelocity',Math.max(q.down,Math.sin(Math.PI*ramp(t,5.585,5.72))*.9),19,dt)
  q.previous=ms;q.position=t
  if(focus<1){
   gl.activeTexture(gl.TEXTURE1)
   blurLayer.drawImage(surfaceUI,0,0,86,46)
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,blurLayer.canvas)
   gl.activeTexture(gl.TEXTURE0)
  }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,surfaceUI)
  gl.uniform2f(u.resolution,w,h)
  gl.uniform2f(u.center,rect.x/1720,1-rect.y/920)
  gl.uniform2f(u.extents,rect.w/1840,rect.h/1840)
  gl.uniform2f(u.direction,1,0)
  gl.uniform3f(u.motion,q.x*1.72+q.vx*.09,-q.y*1.86-q.vy*.14,q.press)
  gl.uniform1f(u.focus,focus)
  gl.uniform1f(u.curvature,Math.min(1,rect.r*2/Math.min(rect.w,rect.h)))
  gl.uniform4f(u.glass,Math.min(rect.w,rect.h)/1840,.43,.72,.48+.31*focus)
  gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
  const mx=rect.h*.26+4
  gl.enable(gl.SCISSOR_TEST)
  gl.scissor(Math.floor((rect.x-rect.w/2-mx)*w/1720),Math.floor((920-rect.y-rect.h/2-mx)*h/920),Math.ceil((rect.w+mx*2)*w/1720)+2,Math.ceil((rect.h+mx*2)*h/920)+2)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}

const svgKeys={
 mic:'<rect x="8" y="1.5" width="8" height="14" rx="4"/><path d="M4 10v1a8 8 0 0016 0v-1M12 19v4M8 23h8"/>',
 history:'<path d="M2 11a10 10 0 11 3.5 8.5M.4 7l1.5 5 4-3M12 6v6l3 3"/>',
 clip:'<path d="M17 9L7 19a3 3 0 01-4.3-4.3L14 3.4a5 5 0 017 7L9.6 21.8a7 7 0 01-9.8-10L10 1.6" transform="translate(2 1) scale(.89)"/>',
 wand:'<path d="M4 5l15 15 2-2L6 3z M9 8l-2 2"/><path fill="white" stroke="none" d="M17 0l1 4 4 1-4 1-1 4-1-4-4-1 4-1zM5 12l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>',
 puzzle:'<path d="M2 2h6a3.5 3.5 0 0 0 7 0h5v6a3.5 3.5 0 1 1 0 7v6H2v-6a3.6 3.6 0 1 0 0-7z"/><circle cx="20" cy="3" r="3.8" fill="#63ff9d" stroke="none"/>',
 shield:'<path fill="#ffbd52" stroke="none" d="M12 0l10 4v8q0 7-10 12Q2 19 2 12V4z"/><path stroke="none" fill="#47314d" d="M11 4l-4 9h5l-1 8 7-12h-5l3-5z"/>',
 up:'<path d="M12 21V3m-8 8 8-8 8 8" stroke-width="2.4"/>',chevron:'<path d="M4 9l8 8 8-8" stroke-width="3"/>'}
for(const n of inkPane.querySelectorAll('[data-symbol]'))n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+svgKeys[n.dataset.symbol]+'</svg>'
const shellClip=el('agentClip'),launcher=el('agentLauncher'),dialogFace=el('agentDialog')
const orbSkin=el('nativeOrb'),orbPaint=orbSkin.getContext('2d')
const requestCN='帮我设计一张封面，再做成四页的《余晖》河畔灯光节开场秀。让粉紫色的晚霞缓缓流动，一轮落日从江面沉入夜色，第二页配文「夕阳下沉，金色倒影随波摇曳 」，第三页配文「落日缓缓沉入江心」最后只留一句「今夜，光在水面等你」。每页配一句讲稿。要求画面效果拟真前后衔接流畅。'
const nativeBreaks=['紫色的晚霞','下沉，金色','只留一句','拟真前后'].map(word=>requestCN.indexOf(word))
function breakPrompt(s){
 if(english)return s
 return nativeBreaks.reduceRight((v,i)=>v.length>i?v.slice(0,i)+'\n'+v.slice(i):v,s)
}
const requestEN='Design a cover and turn it into four slides for Afterglow, the opening of a riverside light festival. Let the pink and violet clouds drift as the sun sinks into the river. On slide two, show the golden reflection dancing with the waves. On slide three, the sun slips below the horizon. End with “Tonight, the light waits for you on the water.” Write one line of speaker notes for each slide. Keep it realistic and seamless.'
function agentTiming(t,x1,y1,x2,y2){
 const axis=(p,a,b)=>3*(1-p)*(1-p)*p*a+3*(1-p)*p*p*b+p*p*p
 if(t<=0||t>=1)return clamp(t)
 let lo=0,hi=1
 for(let i=0;i<15;i++){const m=(lo+hi)*.5;if(axis(m,x1,x2)<t)lo=m;else hi=m}
 return axis((lo+hi)*.5,y1,y2)
}
function setCopy(node,text){if(node.textContent!==text)node.textContent=text}
// The same damped response and distances as StudioAgentGaze.
// Sample in scroll time, including on reverse scroll. No frame cache.
const looks=[[0,-106,104],[.68,162,70],[1.42,-184,28],[1.96,-172,-90],[2.46,-232,-20],[3.12,-80,168],[3.48,150,112],[3.95,236,2],[4.45,120,100],[4.8,35,0]]
function gazeAt(time){
 const pose=[0,0,0],velocity=[0,0,0]
 for(let j=0;j<looks.length;j++){
   const [start,x,y]=looks[j]
   if(time<start)break
   const dt=Math.max(0,Math.min(time,looks[j+1]?.[0]??time)-start)
   const radius=Math.hypot(x,y),scale=.94*ramp(radius/112,.2,1.88)/radius
   const aim=[x*scale,y*scale,1-ramp(radius/112,.38,.76)]
   const e=Math.exp(-21*dt)
   for(let i=0;i<3;i++){
     const dx=pose[i]-aim[i],s=velocity[i]+21*dx
     pose[i]=aim[i]+(dx+s*dt)*e
     velocity[i]=(velocity[i]-s*21*dt)*e
   }
 }
 return pose
}
const auraDay=['#8cd1ff','#4259d1','#917dff','#e3edff','#ffbd8c','#917dff','#4259d1','#8cd1ff']
const auraWork=['#8cd1ff','#e3edff','#8cd1ff','#4259d1','#917dff','#8cd1ff','#e3edff','#917dff','#8cd1ff']
function drawAssistant(g,seconds,pose,openness,working,phase){
 const [x,y,smile]=pose
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height)
 const scale=g.canvas.width/208
 g.setTransform(scale,0,0,scale,g.canvas.width/2,g.canvas.height/2)
 g.save()
 const pulse=reduce?1:1+.055*(.5+.5*Math.sin(seconds*3.2))
 g.scale(pulse,pulse)
 const ring=g.createConicGradient(phase,0,0),colors=working?auraWork:auraDay
 colors.forEach((c,i)=>ring.addColorStop(i/(colors.length-1),c))
 const cover=fill=>{g.fillStyle=fill;g.fillRect(-110,-110,220,220)}
 cover(ring)
 const core=g.createRadialGradient(0,0,0,0,0,58.24)
 for(const [a,o] of [[0,1],[.35,.96],[.56,.71],[.82,.28],[.95,.08],[1,0]])core.addColorStop(a,'rgba(10,16,47,'+o+')')
 cover(core)
 const flare=(rot,off,sx,sy,r,c,opacity)=>{
   g.save();g.rotate(rot);g.translate(0,off);g.scale(sx,sy)
   const glow=g.createRadialGradient(0,0,0,0,0,r)
   glow.addColorStop(0,'rgba('+c+','+opacity+')');glow.addColorStop(1,'rgba('+c+',0)')
   cover(glow);g.restore()
 }
 flare(phase*.84,-44.8,1.14,.66,48.16,'255,255,255',.59)
 flare(-phase*.64,40.32,1.14,.59,63.28,'0,122,255',.35)
 const outer=g.createRadialGradient(0,0,0,0,0,92.38)
 for(const [a,o] of [[0,1],[.35,1],[.495,.98],[.57,.55],[.7,.22],[.82,.045],[1,0]])outer.addColorStop(a,'rgba(255,255,255,'+o+')')
 g.globalCompositeOperation='destination-in';cover(outer);g.restore()
 // Keep the eyes sharp and unscaled by the breathing light.
 g.save();g.translate(x*21.84,y*19.04);g.rotate(x*7*Math.PI/180)
 g.lineCap='round';g.shadowColor='#0005';g.shadowBlur=1.5*scale
 g.fillStyle='white';g.strokeStyle='white'
 for(const sign of [-1,1]){
   const cx=sign*10.752,cy=-5.6*smile
   const h=22.96*openness*(1-.7*smile)
   g.globalAlpha=1-smile;g.beginPath();g.roundRect(cx-4.312,cy-h/2,8.624,h,4.312);g.fill()
   g.globalAlpha=smile;g.lineWidth=5.152
   g.beginPath();g.arc(cx,cy,6.16,Math.PI*1.06,Math.PI*1.94);g.stroke()
 }
 g.lineWidth=3.696;g.beginPath();g.arc(0,3.024,8.4,.2*Math.PI,.8*Math.PI);g.stroke()
 g.restore()
}
function panelOrb(at,ms,p,busy){
 const s=reduce?0:(ms-started)*.001
 const turn=ramp(at,3.21,3.5),working=busy&&at<6.28
 const blink=reduce?1:.14+.86*ramp(Math.abs((s%5.2)-3.4),0,.135)
 drawAssistant(orbPaint,s,[working?-.15:.089*turn,working?-.024:.04*turn,1-turn],blink,working,working?s*1.6:s*.32+1.96)
}

// Recorded window times, in seconds. All interaction is sampled from
// these cues, so reversing the scroll retraces the same geometry.
const editKeys=[[0,3.149],[1.7,3.165],[2.2,3.323],[3.47,3.334],[5.3,3.45],[5.85,3.59],[6.36,3.77],[6.86,4.12],[8.79,4.58],[9.04,4.79],[17.99,5.61],[18.3,5.66],[19.2,5.85],[21.65,6.018],[22.05,6.075],[22.47,6.27],[26,6.35],[28.04,6.42],[30.76,6.96],[32.18,7.34],[33.74,7.67],[36.58,7.97],[38.2,8.10],[41.5,8.44]]
function nativeEdit(position){
 let i=0
 while(i+2<editKeys.length&&position>editKeys[i+1][1])i++
 const [a,x]=editKeys[i],[b,y]=editKeys[i+1]
 return mix(a,b,clamp((position-x)/(y-x)))
}
const progressText=[
 [22.24,3,'读取幻灯片详细结构','Read slide structure'],
 [22.79,4,'查询 Slide Studio 全部原生编辑能力','Check native editing tools'],
 [23.02,5,'查询原生能力 · setTransition, copySlideAfter, edit…','Check transition and layout tools'],
 [26.29,6,'应用原生编辑 (4 步 · setSlideBackground, delete…)','Apply four native edits'],
 [26.75,7,'截取第 1 页画布预览','Preview slide 1'],
 [28.39,8,'应用原生编辑 (14 步 · setTransition, setSpeaker…)','Apply transitions and speaker notes'],
 [28.72,9,'读取幻灯片详细结构','Read slide structure'],
 [28.99,10,'读取幻灯片详细结构','Read slide structure'],
 [30.66,11,'读取幻灯片详细结构','Read slide structure'],
 [31.12,12,'读取画布元素详细属性','Read element properties'],
 [32.48,13,'应用原生编辑 (7 步 · addCodeAnimation, editCo…)','Apply seven animation edits'],
 [33.12,14,'截取第 1 页画布预览','Preview slide 1'],
 [35.58,15,'截取第 1 页画布预览','Preview slide 1'],
 [35.72,16,'截取第 2 页画布预览','Preview slide 2'],
 [36.43,17,'截取第 3 页画布预览','Preview slide 3']
]
function runningTitle(sec){
 const cue=progressText.findLast(row=>sec>=row[0])
 if(!cue)return english?'Thinking…':'正在思考'
 return english?'Step '+cue[1]+' · '+cue[3]:'第 '+cue[1]+' 步 · '+cue[2]
}
function activityState(s,amount,fold,request){
 const panel=el('agentHistory')
 panel.hidden=amount===0||fold<.4
 if(panel.hidden)return
 panel.style.opacity=String(ramp(amount,.22,.94)*ramp(fold,.76,.98))
 setCopy(el('historyBypass'),english?'Bypass':'免审批')
 setCopy(el('historyRequest'),request)
 setCopy(el('historyTime'),english?'Working · 20s':'正在执行 · 20 秒')
 setCopy(el('historyCount'),english?'Edit slides · 1 action':'编辑幻灯片 1 次')
 setCopy(el('historyTask'),english?'Read current document structure':'读取当前文稿结构')
}

function agentLayer(at,ms,box){
 const sec=nativeEdit(at)
 const history=ramp(sec,21.03,21.39)
 const open=agentTiming((at-3.165)/.158,.22,1,.36,1)
 const shut=agentTiming((at-6.075)/.195,.32,0,.2,1)
 const p=open*(1-shut)
 const compose=ramp(at,3.51,3.9),working=ramp(sec,18.33,19.2)
 const near=compose*(1-ramp(at,5.90,6.012))
 const spawn=ramp(at,3.013,3.145)
 const busy=sec>=18.54&&sec<36.93
 const request=english?requestEN:requestCN
 const a=english?6:4,b=english?14:8
 const typed=at<3.77?0:at<4.58?Math.floor(a*ramp(at,3.77,4.12)):at<4.79?a+Math.round((b-a)*ramp(at,4.58,4.79)):b+Math.floor((request.length-b)*clamp((at-4.79)/.811))
 const tail=clamp((at-4.79)/.81)
 const lines=english?1+ramp(tail,.04,.08)+ramp(tail,.17,.21)+ramp(tail,.30,.34)+ramp(tail,.43,.47)+ramp(tail,.56,.60)+ramp(tail,.69,.73)+ramp(tail,.82,.86)+ramp(tail,.945,.985):ramp(tail,.15,.19)+ramp(tail,.39,.43)+ramp(tail,.63,.67)+ramp(tail,.86,.90)
 const inputH=english?235+42*lines:235+8*ramp(sec,7.64,7.78)+34*ramp(sec,11.48,11.68)+42*ramp(sec,13.06,13.25)+42*ramp(sec,14.29,14.48)
 const dh=mix(inputH,540,working)+358*history
 activityState(sec,history,p,request)
 // SwiftUI StudioMorphingGlassShell. In the application's 2x coordinates
 // only the continuous shell interpolates. Both layouts keep intrinsic size.
 const w=mix(mix(88,1080,spawn),1354,p),h=mix(88,dh,p),r=mix(44,60,p)
 const scale=mix(1014/2380,(english?1370:1465)/1354,near)
 const cx=mix(651,860,spawn),bottom=mix(20+1388*(1014/2380),460+dh*scale*.5,near)
 const rect={x:cx,y:bottom-h*scale*.5,w:w*scale,h:h*scale,r:r*scale}
 const mainScale=box.ww/1720
 inkPane.style.transform='scale('+mainScale+') translate(-50%,-50%)'
 Object.assign(shellClip.style,{width:w+'px',height:h+'px',borderRadius:r+'px',left:(cx-w*.5)+'px',top:(bottom-h)+'px',transform:'scale('+scale+')'})
 const opacityDialog=clamp((p-.14)/.54),opacityLauncher=clamp(1-p*2.4)
 const activeState=p>.36
 const insertion=ramp(open,.17,.68)
 dialogFace.style.height=dh+'px'
 dialogFace.style.opacity=String(opacityDialog*ramp(p,.31,.66))
 dialogFace.style.bottom=String(-12*(1-insertion))+'px'
 launcher.style.opacity=String(opacityLauncher*ramp(spawn,.68,1))
 // Single text node and leading controls. Remove the launcher glyphs before
 // allowing the second row through the clip; no duplicate symbol can appear.
 launcher.style.visibility=activeState?'hidden':'visible'
 dialogFace.style.visibility=activeState?'visible':'hidden'
 const edit=el('agentInput')
 const placeholder=english?'Describe what you’d like to create…':'描述要完成的任务…'
 const phrase=working>.5?(english?'Add a direction while I work…':'随时输入调整方向 (即时纠偏) …'):typed?breakPrompt(request.slice(0,typed)):placeholder
 setCopy(el('typedText'),phrase)
 setCopy(el('completion'),typed===a&&at<4.79?request.slice(a,b):'')
 edit.classList.toggle('empty',!typed||working>.5)
 edit.style.left=(149-103*working)+'px'
 edit.style.top=mix(36,dh-192,working)+'px'
 edit.style.opacity=String((1-4*working*(1-working))*ramp(p,.68,.91))
 edit.style.fontSize=english?'29px':'32px'
 el('caret').style.opacity=typed&&at<5.65?String(.55+.45*Math.cos(ms*.009)):'0'
 el('dialogIcons').style.top=mix(44,dh-193,working)+'px'
 el('dialogIcons').lastElementChild.style.display=working>.5?'none':''
 el('agentSend').style.transform='scale('+(1-.18*Math.sin(Math.PI*ramp(at,5.59,5.72)))+')'
 dialogFace.classList.toggle('busy',busy);launcher.classList.toggle('busy',busy)
 setCopy(el('thinkingMode'),english?'Med':'中')
 setCopy(el('agentTools').querySelector('b span'),english?'Bypass':'免审批')
 setCopy(el('workingText').lastElementChild,english?'Thinking':'正在思考')
 el('workingText').style.opacity=String(working*ramp(p,.74,.94)*(1-ramp(history,0,.22)))
 el('agentSend').classList.toggle('inactive',!typed&&!busy)
 el('agentTools').style.opacity=String(ramp(p,.58,.92))
 el('agentSend').style.opacity=String(ramp(p,.49,.78))
 el('agentInput').style.width=english?'1001px':'1018px'
 el('workingText').querySelectorAll('i').forEach((e,i)=>e.style.opacity=String(.48+.34*Math.sin(ms*.006-i)))
 const copy=busy?runningTitle(sec):sec<18.54?(english?'Ask AI…':'询问 AI…'):(english?'Ask a follow-up…':'继续提问…')
 setCopy(launcher.firstElementChild,copy)

 const span=mix(85,mix(mix(137,254,working),116,history),p)
 const x=mix(44,mix(mix(80,677,working),63,history),p),y=mix(44,mix(mix(81,130,working),69,history),p)
 Object.assign(orbSkin.style,{width:span+'px',height:span+'px',left:x+'px',top:y+'px',opacity:String(ramp(at,3.11,3.163))})
 panelOrb(at,ms,p,busy)
 const menu=el('modelChoices'),menuIn=ramp(sec,3.48,3.7)*(1-ramp(sec,5.28,5.51))
 menu.hidden=menuIn===0
 menu.style.opacity=String(menuIn)
 menu.style.transform='translateY('+(1-menuIn)*12+'px)'
 if(liveGlass===undefined){try{liveGlass=composeLens()}catch(err){console.warn(err.message);liveGlass=null}}
 shellClip.classList.toggle('noGL',!liveGlass)
 if(liveGlass)liveGlass(ms,rect)
 const alpha=ramp(at,3.006,3.09)*(1-ramp(at,8.33,8.44))
 show(glassPane,liveGlass?alpha:0);show(inkPane,alpha)
}


function bezel(ctx,x,y,w,h,r,paint){
 ctx.save()
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.clip()
 paint();ctx.restore()
}

function label(ctx,text,x,y,size,weight=500,color='#fff',align='left'){
 ctx.font=weight+' '+size+'px "Studio Text",-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC",sans-serif'
 ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillStyle=color
 ctx.fillText(text,x,y)
}
function titleFrame(x,y,w,h){
 const g=drawUI
 g.drawImage(bg,x,y,w,h)
 g.fillStyle='rgba(9,2,19,.32)';g.fillRect(x,y,w,h)
 label(g,english?'What’s next for':'下一代演示文稿',x+w*.5,y+h*.427,h*.114,600,'white','center')
 label(g,english?'presentations?':'是什么样的？',x+w*.5,y+h*.569,h*.083,600,'#fac8eb','center')
}
// Editor chrome in the original 2380 × 1400 content coordinate system.
function rectPaint(g,x,y,w,h,r,fill,stroke,lineWidth=1){
 g.beginPath();g.roundRect(x,y,w,h,r)
 if(fill){g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=lineWidth;g.stroke()}
}
function circlePaint(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
}
const glyphs={
 screen:'M3 4h18v13H3zM7 21h10M12 17v4',
 undo:'M9 4L3 10l6 6M4 10h11a5 5 0 010 10h-2',
 redo:'M15 4l6 6-6 6M20 10H9a5 5 0 000 10h2',
 share:'M8 9H4v12h16V9h-4M12 15V2M8 6l4-4 4 4',
 panel:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M8 5v14',
 image:'M3 16V4h15v3M6 8h16v12H6zM7 18l5-6 4 4 2-2 3 3M10 11h.2',
 shapes:'M8 17a7 7 0 117-9M9 8h12v13H9z',
 table:'M2 4h20v16H2zM3 9h18M3 14h18M10 4v16',
 chart:'M2 20h20M5 17V9m4 8V4m4 13V6m4 11V9m3 8v-6',
 copy:'M15 5V3H3v13h3M8 8h13v13H8z',
 sliders:'M3 6h12m4 0h2M3 12h4m4 0h10M3 18h9m4 0h5M15 4h4v4h-4zM7 10h4v4H7zM12 16h4v4h-4z',
 bulb:'M8 16c0-3-3-4-3-8a7 7 0 0114 0c0 4-3 5-3 8zM9 19h6m-5 3h4',
 drama:'M2 5l9-2 2 8q0 7-5 7-4 0-5-6zM13 5l9 2-2 10q-3 6-7 1M5 9h1m2-1h1m6 2h1m2 1h1M6 13q2 2 4-1M14 15q2-1 4 1',
 plus:'M12 4v16M4 12h16',
 play:'M6 3l14 9-14 9z',note:'M2 4h20v16H2zM6 10h12m-12 4h7',
 full:'M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5M6 6h12v12H6z',
 sun:'M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 11-10 0 5 5 0 1110 0',
 menu:'M3 5h18M3 10h13M3 15h18M3 20h11'
}
const shapes=Object.fromEntries(Object.entries(glyphs).map(([k,v])=>[k,new Path2D(v)]))
function symbol(g,k,x,y,size,color='#f6f7ff',weight=1.8){
 g.save();g.translate(x-size*.5,y-size*.5);g.scale(size/24,size/24)
 g.strokeStyle=color;g.lineWidth=weight;g.lineCap='round';g.lineJoin='round'
 if(k==='more'){for(const a of [4,12,20])circlePaint(g,a,12,2,color)}
 else g.stroke(shapes[k])
 g.restore()
}
function pane(g,x,y,w,h,r,a=.13){
 const mat=g.createLinearGradient(x,y,x+w*.4,y+h*4)
 mat.addColorStop(0,'rgba(188,207,255,'+a+')');mat.addColorStop(1,'rgba(184,162,242,'+(a+.025)+')')
 rectPaint(g,x,y,w,h,r,mat,'#d8dfff29',.65)
}
function editorChrome(g,at,ms){
 const film=g.createLinearGradient(356,20,927,692)
 film.addColorStop(0,'#101b30');film.addColorStop(.53,'#1c2035');film.addColorStop(1,'#10121f')
 g.fillStyle='#0a0a10';g.fillRect(0,0,1720,920)
 g.fillStyle=film;g.fillRect(350,15,1020,605)
 function pool(x,y,r,c){
  const grd=g.createRadialGradient(x,y,0,x,y,r);grd.addColorStop(0,c);grd.addColorStop(1,'#100d1b00')
  g.fillStyle=grd;g.fillRect(350,16,1020,603)
 }
 pool(1040,131,521,'#6b629443');pool(808,406,433,'#ac625756')
 const acting=ramp(at,5.73,5.89)*(1-ramp(at,7.977,8.013))
 if(acting){
   g.save();g.globalAlpha=acting*(.76+.22*Math.sin(ms*.0031))
   g.translate(0,368);g.scale(1,.4);pool(833+75*Math.sin(ms*.002),612,462,'#529dffed')
   g.restore()
 }
 pane(g,358,25,56,17,9,.20);symbol(g,'screen',386,33,12,'#030914')
 pane(g,419,23,67,27,14)
 symbol(g,'undo',438,36,16);symbol(g,'redo',469,36,16,'#c3cede')
 pane(g,494,23,119,27,14)
 circlePaint(g,510,36,6,'#71f79029');circlePaint(g,510,36,2.95,'#75eea8')
 label(g,english?'Afterglow':'河畔灯光节',523,36,9.7,600)
 symbol(g,'share',600,36,14)
 pane(g,621,24,478,45,22.5,.18)
 for(const x of [629,634])for(const y of [44,49])circlePaint(g,x,y,1.75,'#dedfee99')
 for(const [j,k]of ['panel','image','text','shapes','table','chart','copy','sliders','bulb','drama','more'].entries()){
  const x=660+j*40+(j>6?13:0)
  if(k==='text')label(g,'Aa',x,47,14.5,590,'#fcfcff','center')
  else symbol(g,k,x,46.7,k==='drama'?21:18)
 }
 g.fillStyle='#e7e9ff24';g.fillRect(926,38,1,18)
 circlePaint(g,1340,38,15.5,'#c4d2ff25');symbol(g,'sun',1340,38,16)
 label(g,english?'Slides':'幻灯片',375,88,10.8,520)
 symbol(g,'copy',477,87,14,'#d3d7ea');symbol(g,'plus',505,87,14,'#e6eaf9')
 const controls=ramp(at,2.98,3.18)
 if(controls){
  g.save();g.globalAlpha=controls
  pane(g,1243,574,114,37,18.5)
  if(at>8.15)circlePaint(g,1336,592,15,'rgba(255,255,255,'+(.17*ramp(at,8.15,8.36))+')')
  for(const [i,k] of ['full','note','play'].entries())symbol(g,k,1264+36*i,592,16.7)
  g.restore()
 }
}
function moreSlide(g,y){
 circlePaint(g,502,y,7.1,'#070812a6');symbol(g,'more',502,y,8.6)
}
function notebookUI(at,ms){
 const g=drawUI
 texture((ms-started)*.001)
 editorChrome(g,at,ms)
 titleFrame(581,112,731,411)
 bezel(g,395,124,120,68,7,()=>titleFrame(395,124,120,68))
 rectPaint(g,393.75,122.7,122.6,70.2,8,null,'#398cff',1.6)
 label(g,'01',374,129,8.9,580)
 label(g,english?'What’s next?':'下一代演示文稿是什么样的？',395,203,7.4,500)
 moreSlide(g,179)
}
const previewCache=[]
function stageCard(index){
 const id=index+(english?4:0)
 if(previewCache[id])return previewCache[id]
 const g=makeSurface(640,360),holder=document.createElement('div')
 if(!resultGL&&!resultUnavailable){
    try{resultGL=makeSunset()}catch{resultUnavailable=true}
 }
 if(resultGL){
   resultGL([-.17,.37,1.09,2.32][index],12+index,10,holder,640)
   g.drawImage(holder.firstElementChild,0,0,640,360)
 }else{
   const c=g.createLinearGradient(0,0,0,360)
   c.addColorStop(0,'#231946');c.addColorStop(.61,index===3?'#7c355c':'#fb9588');c.addColorStop(1,'#281936')
   g.fillStyle=c;g.fillRect(0,0,640,360)
 }
 g.save();g.scale(.4,.4);resultTitle(g,index);g.restore()
 previewCache[id]=g.canvas
 return g.canvas
}

const slideNames=['余晖 · 河畔灯光节','金色倒影','落日沉江','水面等你']
const slideNamesEN=['Afterglow · Light Festival','Golden reflections','Sunset on the river','Lights on the water']
const notesCN=['欢迎来到《余晖》河畔灯光节，今晚的第一束光，来自天边。','请顺着那道金光望去，每一朵小浪都托着一片夕阳。','让我们静静看着，直到最后一线日光没入江心。','现在，请看向两岸，万家灯火正沿着水波向你走来。']
const notesEN=['Welcome to Afterglow. Tonight’s first light comes from the horizon.','Follow that golden path. Each ripple carries a piece of the sun.','Watch in silence as the last sliver of daylight slips into the river.','Now look to both banks. Thousands of lights follow the ripples toward you.']
function slideImage(g,page,x,y,w,h){g.drawImage(stageCard(page),x,y,w,h)}

function drawBuild(at,ms,box){
 const g=drawUI
 sizeUI(1720,920)
 const marks=[6.42,6.96,7.34,7.67,8.07]
 const local=nativeEdit(at)
 const page=at<marks[1]?0:at<marks[2]?1:at<marks[3]?2:at<marks[4]?3:0
 const appear=ramp(local,28.42,29.03),done=ramp(local,36.75,36.96)
 const anchor=frames(local,[[30.55,0],[30.79,1],[31.99,1],[32.23,2],[33.45,2],[33.72,3],[38,3],[38.38,0]])[0]
 texture((ms-started)*.001)
 editorChrome(g,at,ms)
 if(appear<1)titleFrame(581,112,731,411)
 const x=395,y=124
 for(let j=0;j<4;j++){
   const pos=y+92*j,add=j===0?1:ramp(local,28.27+.13*j,28.46+.13*j)
   if(!add)continue
   g.save();g.globalAlpha=add;g.translate(0,(1-add)*18)
   label(g,'0'+(j+1),374,pos+5,8.9,580,page===j?'#fff':'#b4bccf')
   bezel(g,x,pos,120,67.6,7,()=>{
    if(!j&&appear<1)titleFrame(x,pos,120,67.6)
    g.globalAlpha*=j===0?appear:1
    slideImage(g,j,x,pos,120,67.6)
   })
   const name=!j&&appear<.5?(english?'What’s next?':'下一代演示文稿是什么样的？'):(english?slideNamesEN:slideNames)[j]
   label(g,name,395,pos+79,7.4,500,'#f4f5fb')
   g.restore()
 }
 g.save();g.lineWidth=1.7;g.strokeStyle='#338aff'
 g.beginPath();g.roundRect(393.75,122.7+anchor*92,122.6,70.2,8);g.stroke()
 g.restore()
 moreSlide(g,179+anchor*92)

 if(appear>0){
   const phase=frames(local,[[28.45,.16],[30.76,.96],[32.18,1.9],[33.74,2.94],[35.92,3.98],[38,3.98],[38.39,.80],[41.5,.91]])[0]
   const b=box.start
   projection.style.transform='translate3d('+b.left+'px,'+b.top+'px,0) scale('+(b.width/1600)+')'
   show(projection,appear)
   if(riverAt(phase,ms,projection)){
     const k='edit'+page+english+':'+Math.round(anchor*500)+':'+Math.round(appear*100)
     if(roomIndex!==k){
       resultArt.clearRect(0,0,1600,900)
       if(local<38){
        const n=Math.floor(anchor)
        resultTitle(resultArt,n,1-(anchor-n))
        if(anchor>n)resultTitle(resultArt,n+1,anchor-n)
       }else{
        const turn=ramp(local,38.00,38.38)
        resultTitle(resultArt,3,1-turn);resultTitle(resultArt,0,turn)
       }
       roomIndex=k
     }
     const liveOutput=projection.querySelector('.skyPlane')
     if(liveOutput){
       g.drawImage(liveOutput,581,112,731,411)
       g.drawImage(titleArt,581,112,731,411)
     }
     // Mirror the rendered slide, including its lettering, in the selected
     // thumbnail. Do not advance the river clock a second time.
     if(appear===1&&Math.abs(anchor-Math.round(anchor))<.001){
       const i=Math.round(anchor),ty=124+92*i
       const live=projection.querySelector('.skyPlane')
       if(live)bezel(g,395,ty,120,67.6,7,()=>{
         g.drawImage(live,395,ty,120,67.6)
         g.drawImage(titleArt,395,ty,120,67.6)
         moreSlide(g,179+92*i)
       })
     }
   }else slideImage(g,page,581,112,731,411)
 }else show(projection,0)
}
function lines(g,txt,x,y,w,lineHeight,size,weight,color){
 const en=english
 let row=''
 g.font=weight+' '+size+'px "Studio Text",-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC",sans-serif'
 for(const next of (en?txt.split(' '):Array.from(txt))){
   const s=row+(row&&en?' ':'')+next
   if(g.measureText(s).width>w&&row){label(g,row,x,y,size,weight,color);row=next;y+=lineHeight}
   else row=s
 }
 if(row)label(g,row,x,y,size,weight,color)
}
// The lectern monitor and presenter share the same layout. Source controls
// are sampled in their own bounds. The teleprompter and navigation are live.
// One material, one segmented control, one text layout per selection.
function talkTime(position){return clamp((position-14.6)/3.4)*39}
function assistSlide(position){return ramp(talkTime(position),17.08,17.43)}
function voiceVisibility(position){
 const seconds=talkTime(position)
 return ramp(seconds,16.86,17.76)*(1-ramp(seconds,26.65,27.17))
}
function liveCaption(at){
 // The native recognizer updates its provisional text in phrases.
 const t=talkTime(at)
 const boundaries=[18.80,19.69,20.65,20.76,21.81,21.88,22.70,22.77,24.56]
 const n=boundaries.filter(value=>t>=value).length
 if(!n)return english?'Listening…':'正在收听'
 if(english)return ['Now','Now look','Now look to both banks.','Now look to both banks. Thousands','Now look to both banks. Thousands of lights','Now look to both banks. Thousands of lights follow','Now look to both banks. Thousands of lights follow the ripples','Now look to both banks. Thousands of lights follow the ripples toward',notesEN[3]][n-1]
 return '现在请看向两岸万家灯火正沿着水波向你走来'.slice(0,[2,5,7,8,10,13,14,17,20][n-1])
}
function recordSettings(g,cn){
 label(g,cn?'开始倾听，或直接输入问题。':'Start listening or type your question.',18,141,15.7,460,'#d5d4d8')
 label(g,cn?'保留本场录音':'Keep recording',20,684,15,500,'#e3e1e6')
 const start=cn?122:150
 rectPaint(g,start,672,55,25,13,'#316dd6')
 circlePaint(g,start+42,684.5,10,'#fff')
 lines(g,cn?'使用 AI 时将录音、文字及当前演讲记录发送至所选模型。':'When you use AI, the selected model receives the audio, transcript and presentation notes.',20,718,453,20,13,440,'#babac3')
 rectPaint(g,19,754,464,56,10,'#19191d8c','#ffffff24')
 label(g,cn?'输入问题':'Ask a question',33,782,16,470,'#b8b6be')
 circlePaint(g,456,782,15,'#ffffff44')
 label(g,'↑',456,782,18,570,'#181720','center')
 rectPaint(g,19,825,464,44,10,'#3075ee')
 label(g,cn?'开始记录并实时回答':'Start transcription and live answers',251,847,16,560,'white','center')
}

function liveReview(g,at,slide){
 g.save();g.translate(1116+(1-slide)*514,33)
 const p=ramp(talkTime(at),31.91,32.34)
 const record=1-ramp(talkTime(at),26.77,27.12)
 const review=p>=.5
 const cn=!english
 const path=(x,y,w,h,r,fill,stroke)=>{
  g.beginPath();g.roundRect(x,y,w,h,r)
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.lineWidth=1.25;g.strokeStyle=stroke;g.stroke()}
 }
 const tint=g.createLinearGradient(0,0,390,900)
 tint.addColorStop(0,'#1e1e21');tint.addColorStop(.48,'#302c32');tint.addColorStop(1,'#242426')
 path(1,1,501,886,31,tint,'#ffffff26')
 g.save();g.beginPath();g.roundRect(1,1,501,886,31);g.clip()
 const halo=g.createRadialGradient(458,395,0,458,395,117)
 halo.addColorStop(0,'#eaac7142');halo.addColorStop(1,'#c7af9500')
 g.save();g.translate(458,395);g.scale(.55,1.72);g.translate(-458,-395)
 g.fillStyle=halo;g.fillRect(0,0,620,888);g.restore()
 g.fillStyle='#ffffff23';g.fillRect(20,70,464,1)
 label(g,cn?'演讲助手':'Presenter Assistant',47,39,17,610)
 for(let k=0;k<5;k++){
   const h=[6,13,19,11,6][k];path(21+k*3.3,39-h*.5,1.7,h,.85,'#ffffff')
 }
 label(g,'⚙',337,39,23,500,'white','center')
 label(g,'↶',379,39,23,510,'white','center')
 label(g,'···',422,39,22,720,'white','center')
 label(g,'×',465,38,25,400,'white','center')
 g.strokeStyle='white';g.lineWidth=1.6;g.beginPath();g.roundRect(283,31,20,15,2);g.stroke()
 g.fillStyle='white';g.fillRect(294,36,6,1.4);g.fillRect(294,40,6,1.4)
 g.beginPath();g.arc(289,37,2.3,0,Math.PI*2);g.fill()
 const seg=cn?97:119
 path(19,84,(3-record)*seg,31,7,'#ffffff22')
 path(19+seg*(1-record+p),84,seg,31,6,'#397af0','#8ab4ff33')
 const tabs=cn?['问答','演讲记录','复盘']:['Q&A','Transcript','Review']
 tabs.slice(0,record>.5?2:3).forEach((v,j)=>label(g,v,19+seg*(j+.5),100,16,540,'#fff','center'))
 if(record>.5){recordSettings(g,cn);g.restore();g.restore();return}
 if(review)label(g,'ChatGPT · GPT-6.3-Astra',19,142,15.8,500,'#aaa6ab')
 const stat=cn?'1 页 · 0 问 · 0 次现场回答 · 0 条 AI 建议':'1 slide · 0 questions · 0 replies · 0 suggestions'
 label(g,stat,19,review?176:141,cn?15.5:14.1,490,'#e3e1e7')
 if(review)path(418,162,66,26,7,'#ffffff23')
 if(review)label(g,cn?'重新复盘':'Retry',451,176,13.6,580,'#fff','center')
 const motion=review?1-p:p
 // Text always has one owner. A moving selection never alpha-composites
 // two documents and the content area never waits for a timer.
 g.translate(0,8*motion)
 if(review){
   const rows=cn?[
     ['开场','“今晚的第一束光，来自天边”与封面上的落日呼应。读到“第一束光”时稍停，让听众先把视线移向天边。'],
     ['画面与讲稿','第二页先指向江面的金色倒影，再说“每一朵小浪都托着一片夕阳”。第三页读完“静静看着”，把剩下的时间留给落日沉江。'],
     ['收尾','末页灯亮后，再说“万家灯火正沿着水波向你走来”。让“今夜，光在水面等你”留在银幕上。']
   ]:[
     ['Opening','Pause after “first light” so the audience can look toward the horizon.'],
     ['Timing','Point to the reflection before you describe the ripples. Let the sun disappear in silence on slide three.'],
     ['Closing','Wait for the lights on both banks. Keep the final line on screen after you finish speaking.']
   ]
   path(19,204,464,401,15,null,'#ffffff1b')
   symbol(g,'copy',455,261,22,'#d6d6dda8')
   label(g,cn?'☷   复盘分析':'☷   Presentation review',34,230,17,640)
   for(let j=0;j<rows.length;j++){
     const y=[258,378,497][j]
     label(g,rows[j][0],34,y,20,620)
     lines(g,rows[j][1],34,y+28,419,27.8,cn?19.3:18.7,510,'#f7f6fb')
   }
 }else{
   g.translate(0,-34)
   rectPaint(g,19,231,464,129,16,null,'#ffffff16')
   label(g,cn?'角色由本机自动区分，可在发言旁的菜单里校对。':'Edit speaker labels in the menu beside each entry.',19,215,15.6,450,'#b5b3bb')
   label(g,cn?'▣  第 1 页 · 余晖 · 河畔灯光节':'▣  Slide 1 · Afterglow',23,268,18,580)
   label(g,cn?'18:19:22    演讲人':'18:19:22    Presenter',26,308,15,500,'#aaa7ae')
   lines(g,(cn?notesCN:notesEN)[0],54,341,396,28,19,480,'#fbfaff')
 }
 g.restore()
 path(19,837,cn?158:201,31,7,'#ffffff20')
 label(g,cn?'↩  返回本场演讲':'↩  Back to presentation',34,853,16.3,530)
 g.restore()
}

const roomBackdrops=new Map()
function auditoriumBackdrop(g,w,h){
 const key=w+'x'+h
 if(!roomBackdrops.has(key)){
   if(roomBackdrops.size>=2)roomBackdrops.delete(roomBackdrops.keys().next().value)
   const background=makeSurface(Math.ceil(w),Math.ceil(h))
   renderBokeh(background,w,h)
   roomBackdrops.set(key,background.canvas)
 }
 g.drawImage(roomBackdrops.get(key),0,0,w,h)
}
function renderBokeh(g,w,h){
 const bg=g.createLinearGradient(0,0,0,h)
 bg.addColorStop(0,'#020205');bg.addColorStop(.44,'#170f14');bg.addColorStop(1,'#08070e')
 g.fillStyle=bg;g.fillRect(0,0,w,h)
 function glow(x,y,r,stretch,c){
   g.save();g.translate(x,y);g.scale(1,stretch)
   const light=g.createRadialGradient(0,0,0,0,0,r)
   light.addColorStop(0,c);light.addColorStop(1,'#07060c00')
   g.fillStyle=light;g.fillRect(-r,-r,2*r,2*r);g.restore()
 }
 const unit=Math.min(w,h)
 for(const sign of [-1,1]){
   for(let i=0;i<7;i++){
     const q=i/7,dist=.48-.355*q
     glow(w*(.5+sign*dist),h*(.435-.132*q),unit*(.045-.018*q),2.7,'#edb47356')
     glow(w*(.5+sign*dist),h*(.07+.231*q),unit*.018,1,'#b4c6ff3c')
   }
   for(let i=0;i<11;i++)for(let j=0;j<6;j++){
     const x=w*.5+sign*w*(.061+.05*i+.03*seed(i*22+j*9))
     const y=h*(.48+.088*j+.052*seed(i*j+9))
     glow(x,y,.046*unit,1.31,'#080711')
     glow(x-.019*unit,y-.022*unit,.029*unit,1.3,(i+j)%3?'#39304256':'#3d526840')
   }
 }
}
function speakerChrome(g){
 const bg=g.createLinearGradient(0,0,0,616)
 bg.addColorStop(0,'#202022');bg.addColorStop(1,'#2e2d36')
 rectPaint(g,.5,.5,883,615,31,bg,'#ffffff21',1)
 const light=g.createRadialGradient(14,359,1,14,359,89)
 light.addColorStop(0,'#dc965537');light.addColorStop(1,'#261d2000')
 g.save();g.translate(0,-360);g.scale(1,2);g.fillStyle=light;g.fillRect(0,180,130,308);g.restore()
 rectPaint(g,420,7,43,5,3,'#ffffff88')
 symbol(g,'menu',35,40,20)
 label(g,english?'Notes':'演讲稿',56,40,16.5,600)
 symbol(g,'screen',english?591:622,40,16,'#b5b7bf99')
 label(g,english?'LEN S24e-10 · Full screen':'LEN S24e-10 · 全屏',english?607:639,40,13.2,470,'#acaab1')
 label(g,english?'A−':'小',789,40,13,520,'#fff','center')
 label(g,english?'A+':'大',840,40,15,520,'#fff','center')
}
function adjacentChrome(g){
 const bg=g.createLinearGradient(0,0,431,284);bg.addColorStop(0,'#302d33');bg.addColorStop(1,'#242428')
 rectPaint(g,.5,.5,432,287,27,bg,'#ffffff24',1)
}

function speakerPanel(g,at,ms,hideVoice=false){
 const side=assistSlide(at)
 const record=voiceVisibility(at)

 const left=374-260*side
 const seconds=Math.floor(33+talkTime(at))
 const sequence=[3,0,1,2,3]
 const stops=[0,2.72,7.04,10.97,14.31]
 const moment=talkTime(at)
 const n=Math.max(0,stops.findLastIndex(pos=>moment>=pos))
 const frame=sequence[n],last=sequence[Math.max(0,n-1)]
 const turn=n?ramp(moment,stops[n],stops[n]+(n===1?.40:.184)):1
 const titles=english?slideNamesEN:slideNames
 auditoriumBackdrop(g,1632,960)
 g.save()
 g.translate(left,33)
 bezel(g,0,0,884,616,32,()=>{
   speakerChrome(g)
   label(g,Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'),118,40,17.5,500,'#ecebee')
   const page=(j,a,offset)=>{
     if(a<=0)return
     g.save();g.globalAlpha=a
     bezel(g,24,73,358,201,8,()=>slideImage(g,j,24,73,358,201))
     label(g,titles[j],24,291,13,610)
     lines(g,(english?notesEN:notesCN)[j],404,91+offset,462,42,english?25:26.5,600,'#fff')
     g.restore()
   }
   page(turn<.5?last:frame,1,turn<.5?-7*turn:7*(1-turn))
 })
 for(const dir of [-1,1]){
   const x=dir<0?0:451,y=633
   const sx=dir<0?374:825
   g.save();g.translate(x,y)
   bezel(g,0,0,433,288,29,()=>{
     adjacentChrome(g)
     if(dir>0)label(g,'→',415,27,18,520,'white','right')
     if((dir<0&&frame===0)||(dir>0&&frame===3))g.globalAlpha=.54
     label(g,dir<0?(english?'←  Previous':'←  上一页'):(english?'Next':'下一页'),15,27,16,570)

     g.globalAlpha=1
     const thumb=(j,alpha)=>{
       if(alpha<=0)return
       g.save();g.globalAlpha=alpha
       const exist=j>=0&&j<4
       const focusPreview=(a,b)=>ramp(moment,a,a+.092)*(1-ramp(moment,b,b+.11))
       const dim=(dir>0?focusPreview(6.10,7.12):0)+focusPreview(9.76,11.03)+focusPreview(13.49,14.37)
       if(exist&&dim>0)g.globalAlpha*=1-.43*dim
       bezel(g,14,43,404,228,8,()=>{
         if(exist)slideImage(g,j,14,43,404,228)
         else{
           g.fillStyle='#242328';g.fillRect(14,43,404,228)
           label(g,dir<0?(english?'First slide':'已到首页'):(english?'Last slide':'已到末页'),216,157,13,510,'#a09fa5','center')
         }
       })
       if(exist)label(g,(j+1)+' · '+titles[j],english?122:93,27,15,540,'#aaa7b3')
       g.restore()
     }
     thumb((turn<.5?last:frame)+dir,1)
   });g.restore()
 }
 g.restore()
 if(side)liveReview(g,at,side)
 if(record>0&&!hideVoice){
   g.save();g.globalAlpha=record
   g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,1632,960)
   const w=1142.4,h=261.45,x=816-w/2,y=480-h/2
   g.translate(0,12*(1-record))
   g.beginPath();g.roundRect(x,y,w,h,25)
   g.shadowColor='#4271d780';g.shadowBlur=72;g.fillStyle='#1e1e1f';g.fill()
   g.shadowBlur=0;g.lineWidth=1.6;g.strokeStyle='#5778a9a6';g.stroke()
   for(let j=0;j<6;j++){
     const envelope=[.38,.74,1,.93,.71,.43][j]
     const hh=9+envelope*(24+18*(.5+.5*Math.sin(ms*.012+j*1.24)))
     g.beginPath();g.roundRect(x+51+11*j,480-hh/2,5.6,hh,3);g.fillStyle='#1889ff';g.fill()
   }
   const voice=liveCaption(at)
   label(g,voice,x+133,480,english?26:31,540)
   g.restore()
 }
}
// Shift the principal point for the caption, changing the field of view
// independently of the reference camera trajectory. All distances are metres.
function stageLens(sec,a){
 const narrow=1-ramp(a,.56,1.56)
 const ultra=Math.min(1,1.92/a)
 const focal=ultra*(1+.31*narrow+.30*narrow*ramp(sec,1.4,5.15)+.12*narrow*ramp(sec,9.3,11.8)-.42*narrow*ramp(sec,14.2,16.6))
 const center=ramp(sec,16.28,19)
 const cropX=Math.max(1,1.7/a),cropY=Math.max(1,a/1.7)
 const fx=mix(focal,cropX,center)
 const fy=fx*a/1.7
 return {fx,fy,portrait:narrow,center,cropX,cropY}
}
function fitLens(view,sec,aspect){
 const lens=stageLens(sec,aspect)
 view[7]*=lens.fx;view[11]*=lens.fy
 const offset=1-2*(.448+.092*ramp(sec,4,10.4)-.04*ramp(sec,14.5,18.7))
 view[15]=mix(view[15],offset,lens.portrait)
}
const speakerWork=makeSurface(1632,960)
function readingBounds(w,h,at){
 const side=assistSlide(at)
 const slim=w<h?1:0
 const s=slim?Math.min(w/932,h/(1320+510*side))*(1-.255*side):Math.min(w/1632,h/960)
 const shifted=374-260*side
 const overviewY=slim?h*(.52-.258*side):h/2
 const center=slim?shifted+442:816
 return {slim,s,shifted,center,originX:w*.5-center*s,originY:overviewY-480*s}
}
function displayScene(g,w,h,at,ms){
 const {slim,s,shifted,originX,originY}=readingBounds(w,h,at)
 g.fillStyle='#100d14';g.fillRect(0,0,w,h)
 const side=assistSlide(at)
 const voice=voiceVisibility(at)
 const base=speakerWork
 base.setTransform(1,0,0,1,0,0)
 speakerPanel(base,at,ms,slim===1||Math.abs(w/h-1.7)>=.015)
 const from=base.canvas
 if(!slim&&Math.abs(w/h-1.7)<.015){
   if(Math.abs(originY)>1||Math.abs(originX)>1)auditoriumBackdrop(g,w,h)
   g.drawImage(from,originX,originY,1632*s,960*s);return
 }
 auditoriumBackdrop(g,w,h)
 function panel(x,y,sw,sh,rx=originX+x*s,ry=originY+y*s,k=s,rad=30){
   bezel(g,rx,ry,sw*k,sh*k,rad*k,()=>g.drawImage(from,x,y,sw,sh,rx,ry,sw*k,sh*k))
 }
 panel(shifted,33,884,616)
 panel(shifted,666,433,288)
 panel(shifted+451,666,433,288)
 if(side>0){
   const question=1-ramp(talkTime(at),26.82,27.25)
   const height=888-256*slim*(1-question)
   const k=mix(s,Math.min(w*.935/504,(h-(originY+998*s)-h*.08)/height),slim)
   if(k>.001){
    const x=slim?(w-504*k)/2+(1-side)*w:originX+1116*s
    g.save();g.globalAlpha=side
    panel(1116,33,504,height,x,mix(originY+33*s,originY+998*s,slim),k)
    g.restore()
   }
 }
 if(voice>0)listenStrip(g,at,ms,voice,w,h,slim?safeStripScale(w,h):s)
}
function safeStripScale(w,h){return Math.min(w*.94/1142.4,h*.7/261.45)}
function listenStrip(g,at,ms,record,w,h,scale){
 g.save();g.translate(w/2,h/2);g.scale(scale,scale);g.translate(-816,-480)
 g.globalAlpha=record
 g.fillStyle='rgba(0,0,0,.62)';g.fillRect(-4000,-4000,10000,10000)
 g.translate(0,12*(1-record))
 g.beginPath();g.roundRect(244.8,349.275,1142.4,261.45,25)
 g.shadowColor='#4271d780';g.shadowBlur=52*scale;g.fillStyle='#1e1e1f';g.fill()
 g.shadowBlur=0;g.lineWidth=1.6;g.strokeStyle='#5778a9a6';g.stroke()
 for(let j=0;j<6;j++){
   const hh=9+[.38,.74,1,.93,.71,.43][j]*(24+18*(.5+.5*Math.sin(ms*.012+j*1.24)))
   g.beginPath();g.roundRect(296+11*j,480-hh/2,5.6,hh,3);g.fillStyle='#1889ff';g.fill()
 }
 const voice=liveCaption(at)
 label(g,voice,378,480,english?26:34,540)
 g.restore()
}
function viewNotes(at,ms){
 const ratio=innerWidth/innerHeight,k=Math.min(2.4,Math.max(1.45,devicePixelRatio),Math.sqrt(2080000/(innerWidth*innerHeight)))
 const w=Math.round(innerWidth*k),h=Math.round(innerHeight*k)
 const tag=(at>=16.15&&at<17.23?ms:at)+':'+english+':'+w+'/'+h
 surfaceUI.hidden=false
 if(currentUI===tag)return

 if(surfaceUI.width!==w||surfaceUI.height!==h){surfaceUI.width=w;surfaceUI.height=h}
 drawUI.setTransform(1,0,0,1,0,0)
 displayScene(drawUI,w,h,at,ms);currentUI=tag
}

const sceneView=el('walk3d')
function pauseReel(){}
// Native StudioStageGeometry instancing and the exact sampled StudioStageCamera
// basis from the original Metal production. All distances are metres.
let venueData,venueDraw,loadingVenue=false,failedVenue=false
const stageVS=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 nor;
layout(location=2) in mat4 model;
layout(location=6) in vec4 info;
layout(location=7) in vec4 detail;
uniform mat4 cameraView;
uniform float tm;
out vec3 p,l,worldNormal;
flat out vec4 data;
flat out vec2 extra;
void main(){
 l=pos;
 vec3 obj=pos;
 vec3 normal=nor;
 float seed=detail.x;
 float time=110.+tm;
 if(info.w==8.||info.w==14.){
  float a=.22*sin(time*(.38+seed)+seed*381.);
  mat2 move=mat2(cos(a),-sin(a),sin(a),cos(a));
  obj.xz=move*obj.xz;normal.xz=move*normal.xz;
  float b=.15*smoothstep(.72,1.,sin(time*.62+seed*71.));
  mat2 tilt=mat2(cos(b),-sin(b),sin(b),cos(b));
  obj.yz=tilt*obj.yz;normal.yz=tilt*normal.yz;
 }
 vec3 x=model[0].xyz,y=model[1].xyz,z=model[2].xyz;
 p=(model*vec4(obj,1.)).xyz;
 worldNormal=normalize(x*(normal.x/max(.00000000001,dot(x,x)))+y*(normal.y/max(.00000000001,dot(y,y)))+z*(normal.z/max(.00000000001,dot(z,z))));
 if(info.w==12.)p=model[3].xyz+cameraView[1].xyz*l.x*length(x)+cameraView[2].xyz*l.y*length(y);
 if(detail.y>0.){
  float breath=sin(time*(1.15+seed*.7)+seed*157.);
  float nod=smoothstep(.78,1.,sin(time*(.32+seed*.24)+seed*92.));
  p+=vec3(.025*sin(time*(.39+seed*.24)+33.*seed),breath*.008-nod*.029,.011*breath-nod*.045)*detail.y;
 }
 vec3 q=p-cameraView[0].xyz;
 float d=dot(q,cameraView[3].xyz);
 gl_Position=vec4(dot(q,cameraView[1].xyz)*cameraView[1].w+cameraView[0].w*d,dot(q,cameraView[2].xyz)*cameraView[2].w+cameraView[3].w*d,2.*(d-.06)*75./74.94-d,d);
 data=info;extra=detail.xz;
}`
const stageFS=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 p,l,worldNormal;
flat in vec4 data;
flat in vec2 extra;
uniform mat4 cameraView;
uniform sampler2D wall,laptop,bounceMap;
uniform sampler2DArray albedo,channels;
uniform vec2 dims;
uniform vec3 tint;
uniform float tm;
out vec4 color;
#define saturate(x) clamp((x),0.,1.)
vec3 notebook(vec2 uv){
 vec2 pixel=vec2(gl_FragCoord.x/dims.x,1.-gl_FragCoord.y/dims.y);
 uv.y=.4695+(uv.y-.5)*1.105;
 if(uv.y<0.||uv.y>1.)return vec3(.017);
 float ratio=dims.x/dims.y;
 vec2 cover=max(vec2(1.),vec2(1.7/ratio,ratio/1.7));
 pixel=.5+(pixel-.5)/cover;
 return texture(laptop,mix(uv,pixel,smoothstep(18.21,18.99,tm))).rgb;
}
float stageNoise(vec2 p) {
vec3 p3 = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.x + p3.y) * p3.z);
}
float poolOfLight(vec2 point, vec2 center, vec2 spread) {
vec2 uv = (point - center) / spread;
return exp(-dot(uv, uv));
}
struct StageMaterial {
vec3 albedo;
vec3 normal;
float roughness;
};
float concrete=0.,walnut=1.,leather=2.,carpet=3.,galvanized=4.,linen=5.;
StageMaterial materialAt(float finish, vec2 uv,vec3 normal, vec3 tangent, float relief){
vec3 base=texture(albedo,vec3(uv,finish)).rgb;
vec3 channel=texture(channels,vec3(uv,finish)).rgb;
vec2 bump=(channel.rg*2.-1.)*relief;
return StageMaterial(base,normalize(normal+tangent*bump.x+cross(normal,tangent)*bump.y),channel.b);
}
float coat(vec3 normal, vec3 view, vec3 incident, float roughness, float f0) {
vec3 halfway = normalize(incident + view);
float nv = max(0.01, dot(normal,view));
float nl = max(0.0, dot(normal,incident));
float nh = max(0.0, dot(normal,halfway));
float a = roughness * roughness;
float divisor = nh * nh * (a * a - 1.0) + 1.0;
float distribution = a * a / max(0.00001, 3.14159265 * divisor * divisor);
float k = (roughness + 1.) * (roughness + 1.) * 0.125;
float visibility = 0.25 / (mix(nv,1.0,k) * mix(nl,1.0,k));
float fresnel = f0 + (1. - f0) * pow(saturate(1. - dot(view, halfway)),5.0);
return distribution * visibility * fresnel * nl;
}
vec3 stageLight(vec2 uv,float lod){return textureLod(bounceMap,uv,lod).rgb;}
float luma(vec3 color){return dot(color,vec3(0.2126,0.7152,0.0722));}
vec4 shade(){
float material=floor(data.w+.5);
vec3 n=normalize(worldNormal),eye=cameraView[0].xyz;
vec3 view=normalize(eye-p),base=data.xyz;
bool presenting=false;
vec3 screen = normalize(vec3(0.,5.25,-0.1) - p);
float light = max(0.0, dot(n, screen));
float edge = pow(saturate(1. - abs(dot(n, view))), 2.5);
float grain = stageNoise(gl_FragCoord.xy) - 0.5;
float seed = extra.x;
float strength = extra.y;
vec3 c = base;
float exposure=1.;
switch (int(material)) {
case 17: case 18: case 19: case 20: case 21: case 22: case 23: case 24: case 25: {
vec3 q = l;
vec3 ray = reflect(-view,n);
vec3 key = normalize(vec3(-.35,1.,-.31));
vec3 rim = vec3(.74,.80,1.0);
vec3 honey = vec3(1.,.77,.52);
float spec = coat(n,view,key,.39,.46);
float t = .5+.5*dot(n,vec3(.5,.7,-.5));
float edgeLight = smoothstep(.76,.98,abs(ray.y));
float slope = dot(ray,vec3(.43,.53,.61));
vec3 metalTone = mix(vec3(.153,.16,.198),vec3(.53,.53,.565),t);
metalTone *= .79 + .14*slope + .05*ray.x;
metalTone += rim * (.19*pow(saturate(1.-abs(dot(n,view))),3.)+.17*edgeLight);
metalTone += honey*(.086*max(n.y,0.) + .06*spec);
metalTone += grain*.014;
if (material != 24.) {
bool upright = (material==19. || material==18. || (material==17. && seed==2.) || (material==25. && p.y>1.092 && abs(p.x)<.20));
vec2 st=upright ? q.xy:q.xz;
vec2 shape=abs(st);
vec2 d=(shape-1.0)*vec2(1.44,1.);
float rad = (material==21.?.18:(material==19.?.031:.069));
if (material==22.||material==20.)rad=.06;
float roundEdge=length(max(d+rad,0.))+min(max(d.x+rad,d.y+rad),0.)-rad;
if(roundEdge>0.) discard;
if (material==17. || material==25.){
float sheen=exp(-pow(abs(q.x*.35+.23+q.y*.14+ray.x*.48),2.)*19.);
if (upright && q.z>.94) metalTone+=vec3(.076,.089,.124)*sheen+.043*q.y;
if(!upright && n.y>.9)metalTone+=.035*abs(q.x)-.032*q.z;
c=metalTone*(material==25.?1.37:.94);
c+=smoothstep(-.013,0.,roundEdge)*(.17+.11*ray.x);
if (material==17. && !upright && abs(n.y)<.6)c*=.73;
}else if(material==18.){
c=vec3(.03,.032,.04)+edge*.075+.041*edgeLight;
c+=smoothstep(-.016,0.,roundEdge)*.072;
}else if(material==19.) {
vec2 uv=vec2(.5-q.x*.5,.5-q.y*.5);
vec3 desktop=notebook(uv);
float oblique=smoothstep(.025,.8,1.-abs(dot(n,view)));
float distanceToGlass=length(p-eye);
float shine=smoothstep(.42,.93,distanceToGlass);
c=desktop*(1.+shine*.20-oblique*.22);
c+=shine*vec3(.025,.041,.064)*(.24+oblique*1.6);
c+=rim*.037*oblique*exp(-pow(abs(q.x*.58+q.y*.15-ray.x),2.)*4.);
}else if(material==20.){
c=metalTone*.90-.015;
}else if(material==21.){
float border=smoothstep(-.145,-.036,roundEdge);
c=vec3(.07,.073,.092)+.04*edge+.025*slope+border*.06;
vec2 letter=abs(st+vec2(.15,-.03));
float g=step(letter.x,.11)*step(letter.y,.13);
vec2 bar=abs(st+vec2(.08,.07));g+=step(bar.x,.17)*step(bar.y,.025);
c+=.14*textureLod(laptop,vec2(.5-p.x*2.86,.85-(4.24-p.z)*3.5),4.).rgb; c+=.35*saturate(g)*smoothstep(.05,.28,abs(n.y))*smoothstep(.035,.35,1.-fwidth(q.x));
}else if(material==23.){
vec2 f=fract(vec2(st.x*9.,st.y*45.))-.5;
c=metalTone*(.71-.39*(1.-smoothstep(.18,.28,length(f))));
}else{c=vec3(.028,.029,.037)+.012*edge;}
} else c=base*(1.+spec*.4)+.045*edge+rim*.033*edgeLight;
break;
}
case 1: {
vec2 uv = vec2(p.x / 16.0 + 0.5, (9.75 - p.y) / 9.0);
c=texture(wall,uv).rgb;
break;
}
case 2: {
if (n.y < 0.5) return vec4(0.013,0.014,0.021,1.);
StageMaterial stone = materialAt( concrete, p.xz / vec2(4.65,4.65),
n, vec3(1.,0.,0.), 0.42);
float value = clamp(luma(stone.albedo) * 3.73, 0.45, 1.7);
float smoothness = saturate(1.16 - stone.roughness);
vec3 ray = reflect(-view, stone.normal);
vec3 hit = p + ray * (p.z / max(0.12, -ray.z));
vec2 uv = vec2(hit.x / 16. + 0.5, (9.75 - hit.y) / 9.);
float border = 1. - smoothstep(0.42,0.64,abs(uv.x - 0.5));
float reflected = border * (1. - smoothstep(1.0,1.2,uv.y));
vec3 reflection = stageLight( uv, 3.5 - smoothness * 2.6);
vec2 mirrored = vec2(abs(p.x),p.z);
vec3 bounced = stageLight( vec2(0.5 + p.x / 16.,0.8),4.2);
vec3 side = mix(vec3(0.21,0.47,0.63),tint,0.7);
float wash = poolOfLight(mirrored, vec2(9.33,0.94), vec2(1.64,2.17));
float front = poolOfLight(p.xz,vec2(0.,2.1),vec2(9.5,4.1));
vec3 neutral = vec3(0.11,0.125,0.15) * (0.48 + front);
vec3 flood = (0.11 + 0.42 * smoothness) * bounced;
vec3 grazing = mix(bounced,tint,0.48) * (0.19 + 0.29*front);
float fresnel = pow(saturate(1. - abs(dot(stone.normal,view))),3.4);
c = neutral + (flood + grazing) * border * exp(-p.z*0.4);
c += reflection * reflected * (0.12 + smoothness * 0.51 + fresnel * 0.22);
c += side * wash * (0.55 + 0.22 * smoothness);
c *= 0.50 + 0.50*value;
vec3 warm = vec3(1.,0.842,0.63);
vec3 lamp = normalize(vec3(0.,10.5,4.15) - p);
vec3 near = normalize(vec3(0.,8.4,0.55) - p);
float spot = poolOfLight(p.xz, vec2(0.,4.16), vec2(1.49,0.87));
float spill = poolOfLight(p.xz, vec2(0.,4.1), vec2(4.5,1.77));
float rough = 0.33 + 0.40 * stone.roughness;
c += warm * (0.49*spot + 0.085*spill) * (0.55 + 0.45*value) * dot(stone.normal,lamp);
c += warm * coat(stone.normal,view,near,rough,0.095) * spot * 2.2;
vec2 footprint = abs(p.xz - vec2(0.,4.15)) - vec2(0.48,0.245);
float ao = smoothstep(-0.07,0.13,length(max(footprint,0.0)));
float shade = poolOfLight(p.xz,vec2(0.,4.27),vec2(0.60,0.65));
c *= (0.38 + 0.62 * ao) * (1. - 0.47*shade);
c *= (1. - 0.6 * exp(-max(0.0,p.z) * 4.)) * (1. - 0.55*smoothstep(10.0,12.6,abs(p.x)));
float maximum = max(c.x, max(c.y,c.z));
if (maximum > 0.63) {
float peak = 0.63 + 0.32*(1. - exp((0.63-maximum)*2.4));
c *= peak/maximum;
}
c += grain * 0.007;
break;
}
case 3: {
StageMaterial facing = materialAt( galvanized, p.xy / 3.1, n, vec3(1.,0.,0.), 0.8);
vec2 uv = vec2(p.x < 0. ? 0.055 : 0.945, saturate(1. - p.y / 10.0));
vec3 reflected = stageLight( uv, 3.4);
vec3 glow = mix(vec3(0.16,0.52,0.70),mix(tint,reflected,0.50),0.72);
vec2 q = vec2(abs(p.x),p.y);
float wash = poolOfLight(q,vec2(9.38,0.5),vec2(1.30,3.06));
float cove = poolOfLight(q,vec2(8.22,5.8),vec2(0.82,4.8));
float corner = smoothstep(0.95,1.0,abs(l.x));
float grazing = exp(-abs(10.1-p.y)*3.8);
vec3 lamp = normalize(vec3(sign(p.x)*9.25,0.2,1.15) - p);
float sparkle = coat(facing.normal,view,lamp,0.47,0.32);
float v = luma(facing.albedo);
vec3 fill = reflected * (0.07 + 0.21*cove);
c = (vec3(0.027,0.035,0.046) + fill + glow*(0.12 + 0.73*wash + 0.27*grazing));
c += glow * (wash * sparkle + 0.11 * exp(-q.y*1.74));
c *= (1.0 - 0.30*corner) * (0.88 + 0.105*sin(1.53*seed)) * (0.23 + 1.1*v);
c *= 1.0 - 0.3*exp(-p.y*6.2);
break;
}
case 4: {
vec2 uv = vec2(p.y,abs(n.z) > 0.5 ? p.x : p.z) / vec2(5.1,2.2);
StageMaterial wall = materialAt( walnut, uv, n, vec3(0.,1.,0.), 0.98);
float stepHeight = max(1.0,(p.z-7.6)*0.25+1.2);
float sconce = poolOfLight(vec2(l.z,p.y),vec2(0.,stepHeight),vec2(0.66,1.82));
float cone = mod(seed,3.0) < 0.1 ? sconce : 0.;
float gap = abs(fract(p.z * 7.0) - 0.5);
float shadow = smoothstep(0.003,0.075 + min(0.14,fwidth(p.z)*4.),gap);
float groove = mix(mix(0.32,1.0,shadow),0.95,smoothstep(0.017,0.076,fwidth(p.z)));
vec3 grainColor = wall.albedo * vec3(1.39,1.05,0.87);
float rimFalloff = smoothstep(0.45,0.86,p.y / 12.0);
c = (0.041 + tint * (0.05 + 0.40 * exp(-0.172*max(p.z,0.0)))) * (0.56 + 0.56*rimFalloff);
c += vec3(0.61,0.49,0.34) * cone * (0.42 + 0.41 * wall.roughness);
c *= (0.22 + grainColor * 1.58) * groove;
c *= 1.0 - 0.58 * smoothstep(0.965,1.0,abs(l.z));
c += grain * 0.007;
break;
}
case 5: {
StageMaterial ceiling = materialAt( linen, p.xz / 1.6, n, vec3(1.,0.,0.),0.45);
float baffle = smoothstep(0.94,0.99,cos(p.x*3.59));
c = base * (0.14 + 0.052 * baffle) * (0.39 + luma(ceiling.albedo));
c += tint * 0.034 * exp(-0.1*max(p.z,0.0));
break;
}
case 6: {
vec2 uv = vec2((l.x * 0.5 + 0.5)*0.83+0.11, 0.5-l.y*0.46);
StageMaterial cover = materialAt( leather, uv,n,vec3(1.,0.,0.),0.51);
float welt = smoothstep(0.8,0.94,l.y);
vec3 cloth = mix(vec3(luma(cover.albedo)),cover.albedo,0.15);
float gloss = saturate(1.10 - cover.roughness);
float top = max(cover.normal.y,0.0);
vec3 reflection = (tint + vec3(0.12,0.14,0.17)) * (0.14 + top * 0.72);
c = base * (0.06 + 0.50 * light + 0.09 * top) * cloth * 3.1;
c += reflection * gloss * (0.13 * edge + 0.17 * welt + 0.061 * top);
c *= (0.46 + 0.54 * smoothstep(-0.3,0.88,l.y));
c += grain * 0.005;
break;
}
case 7:
case 8:
case 14:
case 15:
case 16: {
vec3 q = l;
float wrap = smoothstep(-0.47,0.74,dot(n,screen));
float top = smoothstep(-0.15,0.83,n.y);
float rim = smoothstep(-0.44,0.15,dot(n,screen)) * edge;
float distanceFade = 1.0 / (1.0 + 0.029*max(p.z-8.0,0.0));
vec3 lamp = tint * 0.67 + vec3(0.142,0.16,0.20);
vec3 rimColor = lamp * distanceFade;
vec3 indirect = vec3(0.028,0.035,0.047) + tint * (0.062 + 0.046 * top);
vec3 key = mix(lamp,vec3(0.72,0.74,0.76),0.28) * distanceFade;
vec3 fill = indirect + key * (0.18 * wrap + 0.40 * light);
vec3 bounce = rimColor * rim * 0.56;
float occlusion = 0.55 + 0.45*smoothstep(-1.0,0.7,q.y);
if (material == 8. || material == 15.) {
vec3 skin = base * fill;
if (material == 8. && q.z < 0.) {
float symmetry = abs(q.x);
float eyeMask = poolOfLight(vec2(symmetry,q.y),vec2(0.415,0.015),vec2(0.235,0.068));
float brow = poolOfLight(vec2(symmetry,q.y),vec2(0.40,0.145),vec2(0.28,0.065));
float sockets = poolOfLight(vec2(symmetry,q.y),vec2(0.40,-0.012),vec2(0.28,0.16));
float lips = poolOfLight(q.xy,vec2(0.,-0.59),vec2(0.31,0.056));
float beard = smoothstep(0.40,0.69,-q.y)*step(0.78,sin(seed*147.0));
float features = 1. - 0.74*eyeMask - 0.64*brow - 0.38*sockets - 0.42*lips - 0.38*beard;
skin *= max(0.074,features);
float nose = poolOfLight(q.xy, vec2(-0.025,-0.217),vec2(0.165,0.11));
skin += key * (nose * 0.11);
}
c = skin + bounce*0.55;
if (presenting && q.z < -0.55) {
float screenFill = smoothstep(0.76,0.99,sin(seed*212.0 + 0.52 * (tm+110.)));
c += vec3(0.064,0.108,0.18) * screenFill * max(0.0, -n.y);
}
} else if (material == 14.) {
float streak = 0.74 + 0.26*sin(83.*q.x + 4.*sin(3.*q.y + seed*12.) + 18.*q.z);
float crown = smoothstep(0.13,0.93,n.y);
float sheen = pow(saturate(dot(n,normalize(screen + view + vec3(0.0,0.31,0.004)))),7.0);
c = base * (fill + 0.06*crown) + bounce*0.94;
c += (0.04 + 0.07*abs(sin(seed*55.))) * crown * rimColor * streak;
c += 0.18*sheen*rimColor*streak;
} else {
vec2 uv = vec2(q.x*0.48+seed,q.y*0.63);
StageMaterial fabric = materialAt(linen,uv,n,vec3(1.,0.,0.),0.52);
float weave = 0.51 + 0.78*luma(fabric.albedo);
float lapel = 1.;
if (material == 16. && q.z < -0.42) {
float dist = abs(abs(q.x) - q.y * 0.38);
lapel = 1. - smoothstep(0.006,0.022,0.023-dist) * smoothstep(0.0,0.33,q.y)*0.62;
if (abs(q.x) < (q.y - 0.2)*0.31) lapel *= 1.45;
}
float hems = 0.93 + 0.07*cos(q.y*16. + q.x*6. + 4.*seed);
c = base * fill * weave * hems * lapel + bounce*0.49;
c += top*rimColor*(0.055 + 0.15*(1.-fabric.roughness));
c *= 1. - 0.63 * poolOfLight(q.xy,vec2(0.,0.92),vec2(0.37,0.28));
}
c *= occlusion;
c += grain * 0.009;
break;
}
case 9: {
vec2 uv = p.xy + vec2(p.z,0.);
StageMaterial metal = materialAt( galvanized, uv, n, vec3(1.,0.,0.),1.2);
vec3 ray = reflect(-view,metal.normal);
float bands = 0.28 + 0.19 * smoothstep(-0.4,0.75,ray.y) + 0.13*cos(ray.x*14.0);
float spec = coat(metal.normal,view,normalize(vec3(1.,4.,2.)),0.24+metal.roughness,0.84);
c = metal.albedo * (bands + (0.26 + 0.26 * light)*tint + 0.32*edge);
c += 0.23*spec + 0.15*vec3(1.,0.84,0.68)*max(0.0,n.y);
if (p.y>1.0 && n.y>0.45) {
vec2 q=abs(p.xz-vec2(0.,4.128))-vec2(.177,.121);
float shadow=1.-smoothstep(-0.003,0.017,length(max(q,0.0)));
float ao=1.-smoothstep(-.005,.047,length(max(q-.004,0.)));
c*=1.-.59*shadow-.25*ao;
c*=1.-.24*poolOfLight(p.xz,vec2(.009,4.116),vec2(.19,.14));
c*=1.-.46*exp(-distance(p.xz,vec2(.346,4.234))*24.);
c+=vec3(.04,.053,.088)*exp(-abs(p.z-4.07)*8.)*exp(-abs(p.x)*6.);
}
break;
}
case 10: {
float power = seed > 0. ? 0.42 + 0.18 * sin(seed * 65.0 + (tm+110.) * (0.44 + seed)) : 1.0;
c = base * strength * power;
if (seed > 0. && strength > 0.99) {
vec2 uv = vec2(0.5 + l.x * 0.5, 0.5 - l.y * 0.5);
c = 0.75 * stageLight(uv,3.6) + 0.15 * tint + 0.14*base;
}
if (presenting && seed > 0.) c = vec3(0.024,0.026,0.034);
break;
}
case 11: c = mix(base, tint, 0.58) * strength; break;
case 12: {
float d = dot(l.xy,l.xy);
float halo = 0.28*exp(-6.*d) + 0.82*exp(-44.*d) + 2.1*exp(-390.*d);
return vec4(base * strength * halo * exposure,1.);
}
case 13: {
float width = mix(0.94,0.046,saturate(l.y*0.5+0.5));
float t = l.x / width;
float glow = exp(-t*t*2.7) * smoothstep(-1.0,0.95,l.y);
return vec4(base * strength * glow * exposure,1.);
}
default: {
float top = max(n.y,0.0);
c = base * (0.45 + light * 0.40 + top * 0.18);
c += tint * 0.10 * light * exp(-0.13*abs(p.z));
if (p.z > 6.0 && top>0.8) {
StageMaterial rug = materialAt( carpet, p.xz / 1.46, n, vec3(1.,0.,0.),0.52);
float density = luma(rug.albedo) * 4.7;
float aisle = 1.0 - smoothstep(0.80,1.35,abs(p.x));
float stair = 1. - 0.45*smoothstep(-0.23,0.99,l.z);
c = (0.025 + aisle * 0.043 + tint * 0.118) * density * stair;
c += aisle * tint * max(0.0, dot(screen,rug.normal)) * 0.062;
float guide = poolOfLight(vec2(abs(p.x),l.z),vec2(0.96,-0.86),vec2(0.20,0.26));
c += vec3(0.33,0.15,0.055)*guide;
}
c += grain * 0.008;
break;
}
}
return vec4(saturate(c),1.);
}
void main(){color=shade();}
`
function* connectHall(binary){
 const gl=sceneView.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})
 if(!gl)throw Error('WebGL2 unavailable')
 yield
 const prog=yield* linkWhenReady(gl,stageVS,stageFS)
 yield
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 const u=Object.fromEntries(['wall','laptop','tm','cameraView','dims','bounceMap','channels','albedo','tint'].map(k=>[k,gl.getUniformLocation(prog,k)]))
 const sets=[]
 function part(v,indices,instances,kind){
  const vao=gl.createVertexArray()
  gl.bindVertexArray(vao)
  const array=(type,data)=>{
   const b=gl.createBuffer();gl.bindBuffer(type,b);gl.bufferData(type,data,gl.STATIC_DRAW)
  }
  array(gl.ARRAY_BUFFER,v)
  for(let i=0;i<2;i++){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)
  }
  array(gl.ELEMENT_ARRAY_BUFFER,indices)
  array(gl.ARRAY_BUFFER,instances)
  for(let i=0;i<6;i++){
    gl.enableVertexAttribArray(i+2);gl.vertexAttribPointer(i+2,4,gl.FLOAT,false,96,i*16);gl.vertexAttribDivisor(i+2,1)
  }
  sets.push({vao,count:indices.length,num:instances.length/24,kind})
 }
 let at=0
 const data=new DataView(binary),details=[]
 for(let k=0;k<9;k++){
  const nv=data.getUint32(at,true),ni=data.getUint32(at+4,true),np=data.getUint32(at+8,true);at+=12
  const v=new Float32Array(binary,at,nv*6);at+=nv*24
  const indices=new Uint16Array(binary,at,ni);at=(at+2*ni+3)&~3
  const objects=new Float32Array(binary,at,np*24);at+=np*96
  details.push({v,indices})
  part(v,indices,objects,k)
  if(k%3===2)yield
 }
 const computerProgram=yield* linkWhenReady(gl,mbVertex,mbFragment)
 let drawBook=laptopBytes?makeComputer(gl,computerProgram):null
 yield
 gl.useProgram(prog)
 const path=new Float32Array(binary,at),view=new Float32Array(16)
 let texStamp='';const tex=[gl.createTexture(),gl.createTexture(),gl.createTexture()]
 function upload(i,src){
   gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i])
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(i===2?u.bounceMap:i===1?u.laptop:u.wall,i)
 }
 const textureCanvas=makeSurface(1618,910), illumination=makeSurface(128,72)
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic')
 function textureSet(key,slot){
   const path=artwork(key)
   gl.activeTexture(gl.TEXTURE0+slot)
   const target=gl.TEXTURE_2D_ARRAY
   gl.bindTexture(target,gl.createTexture())
   gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE)
   gl.texImage3D(target,0,gl.RGBA8,512,512,6,0,gl.RGBA,gl.UNSIGNED_BYTE,path)
   gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
   gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   if(aniso)gl.texParameterf(target,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
   gl.generateMipmap(target)
   gl.uniform1i(slot===3?u.albedo:u.channels,slot)
 }
 textureSet('albedo',3);gl.flush();yield
 textureSet('surface',4);gl.flush();yield
 // The projected slide changes at a cue. Interpolate the room tint and
 // the small diffuse irradiance map together, independent of playback rate.
 const incident=makeSurface(128,72),previousLight=makeSurface(128,72)
 let tintNow=null,roomBlend=null
 function lightFromScreen(ms,transition=false){
    illumination.drawImage(textureCanvas.canvas,0,0,128,72)
    const bytes=illumination.getImageData(0,0,128,72).data
    const avg=[0,0,0]
    for(let j=0;j<bytes.length;j+=4){avg[0]+=bytes[j];avg[1]+=bytes[j+1];avg[2]+=bytes[j+2]}
    for(let j=0;j<3;j++)avg[j]/=128*72*255
    const peak=Math.max(.16,...avg),brightness=Math.min(1,Math.sqrt(peak)*1.14)*.94/peak
    const to=[avg[0]*brightness+.042,avg[1]*brightness+.060,avg[2]*brightness+.084]
    if(transition&&!reduce&&tintNow){
      previousLight.drawImage(incident.canvas,0,0)
      roomBlend={start:ms,from:tintNow,to}
    }else{
      roomBlend=null
      tintNow=to
      gl.uniform3fv(u.tint,to)
      incident.drawImage(illumination.canvas,0,0)
      upload(2,illumination.canvas)
    }
 }
 function updateBounce(ms){
    if(!roomBlend)return
    const {start,from,to}=roomBlend
    const q=ramp(ms-start,0,850)
    tintNow=from.map((c,j)=>mix(c,to[j],q))
    gl.uniform3fv(u.tint,tintNow)
    if(q===1){
      roomBlend=null
      incident.drawImage(illumination.canvas,0,0)
      upload(2,illumination.canvas)
      return
    }
    incident.drawImage(previousLight.canvas,0,0)
    incident.globalAlpha=q
    incident.drawImage(illumination.canvas,0,0)
    incident.globalAlpha=1
    upload(2,incident.canvas)
 }
 function paintLED(ms,front){
    if(front&&projection.querySelector('.skyPlane')){
      textureCanvas.drawImage(projection.querySelector('.skyPlane'),0,0,1618,910)
      textureCanvas.drawImage(titleArt,0,0,1618,910)
    }else if(riverAt(4,ms,projection)){
     const landscape=projection.querySelector('.skyPlane')
     textureCanvas.drawImage(landscape,0,0,1618,910)
     if(roomIndex!=='led'+english){
       resultArt.clearRect(0,0,1600,900)
       resultTitle(resultArt,3)
       roomIndex='led'+english
     }
     textureCanvas.drawImage(titleArt,0,0,1618,910)
    }else slideImage(textureCanvas,3,0,0,1618,910)
    upload(0,textureCanvas.canvas)
 }

 // The focal plane follows the display. Reject any foreground sample while
 // integrating the defocus kernel so the keyboard never smears onto the lid.
 const post=yield* linkWhenReady(gl,`#version 300 es
 out vec2 uv;
 void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,`#version 300 es
 precision highp float;
 in vec2 uv;
 uniform sampler2D scene;
 uniform highp sampler2D depth;
 uniform float focus,aperture;
 uniform vec4 shutter;
 uniform vec3 windowLens;
 out vec4 pixel;
 float distanceAt(vec2 q){float z=texture(depth,q).r;return 4.5/max(.0001,75.-z*74.94);}
 void main(){
   if(shutter.w>0.){
     // Centre-weighted samples along the actual apparent motion. Overscan
     // matches the physical frustum and keeps every tap inside the scene.
     vec2 path=(uv-windowLens.xy)*shutter.z+shutter.xy;
     vec2 drift=clamp(path,vec2(-.072),vec2(.072));
     vec3 sum=vec3(0.);float total=0.;
     for(int i=0;i<13;i++){
       float t=(float(i)-6.)/6.;
       float weight=1.-.68*t*t;
       vec2 samplePos=.5+(uv-.5+drift*t*.5)/windowLens.z;
       sum+=weight*texture(scene,samplePos).rgb;total+=weight;
     }
     pixel=vec4(sum/total,1.);return;
   }
   vec3 c=texture(scene,uv).rgb;
   float error=max(0.,1.-focus/max(.001,distanceAt(uv)));
   float blur=aperture*smoothstep(.18,.83,error);
   if(blur>.001){
     vec2 size=vec2(.0125,-.0125*float(textureSize(scene,0).x)/float(textureSize(scene,0).y))*blur;
     float weight=1.;
     vec2 d=vec2(1.,0.);
     const int count=${economical?16:32};
     for(int j=0;j<count;j++){
       d=mat2(-.737369,.67549,-.67549,-.737369)*d;
       vec2 q=uv+d*size*sqrt((float(j)+.5)/float(count));
       float len=distanceAt(q);
       vec3 v=texture(scene,q).rgb;
       float lit=smoothstep(.14,.48,max(v.x,max(v.y,v.z)));
       float w=smoothstep(1.22,1.66,len/focus)*(1.+3.1*lit);
       c+=v*w;weight+=w;
     }
     c=c/weight*(1.-.18*blur);
   }
   pixel=vec4(c,1.);
 }`)
 yield
 const lens=Object.fromEntries(['scene','depth','focus','aperture','shutter','windowLens'].map(k=>[k,gl.getUniformLocation(post,k)]))
 const depthPass=gl.createFramebuffer(),focusMaps=[gl.createTexture(),gl.createTexture()]
 // Resolve coverage before the depth-of-field pass. Antialiasing of
 // the default buffer alone does not affect offscreen depth rendering.
 const sampleCounts=fmt=>gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES)
 const depthCounts=sampleCounts(gl.DEPTH_COMPONENT24)
 const samples=Math.max(0,...Array.from(sampleCounts(gl.RGBA8)).filter(v=>v<=4&&depthCounts.includes(v)))
 const multi=gl.createFramebuffer(),surfaces=[gl.createRenderbuffer(),gl.createRenderbuffer()]
 let multisampling=false,depthWidth=-1
 function prepareFocus(sec,w,h,streak){
   if(!streak&&(sec<=10.4||sec>=18.82))return false
   gl.bindFramebuffer(gl.FRAMEBUFFER,depthPass)
   if(depthWidth!==w+h*65536){
     for(let i=0;i<2;i++){
       gl.activeTexture(gl.TEXTURE5+i)
       gl.bindTexture(gl.TEXTURE_2D,focusMaps[i])
       for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE)
       for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,i?gl.NEAREST:gl.LINEAR)
       gl.texImage2D(gl.TEXTURE_2D,0,i?gl.DEPTH_COMPONENT24:gl.RGBA8,w,h,0,i?gl.DEPTH_COMPONENT:gl.RGBA,i?gl.UNSIGNED_INT:gl.UNSIGNED_BYTE,null)
       gl.framebufferTexture2D(gl.FRAMEBUFFER,i?gl.DEPTH_ATTACHMENT:gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,focusMaps[i],0)
     }
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){gl.bindFramebuffer(gl.FRAMEBUFFER,null);return false}
     depthWidth=w+h*65536
     if(samples>1){
       gl.bindFramebuffer(gl.FRAMEBUFFER,multi)
       for(let j=0;j<2;j++){
         gl.bindRenderbuffer(gl.RENDERBUFFER,surfaces[j])
         gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,j?gl.DEPTH_COMPONENT24:gl.RGBA8,w,h)
         gl.framebufferRenderbuffer(gl.FRAMEBUFFER,j?gl.DEPTH_ATTACHMENT:gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,surfaces[j])
       }
       multisampling=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
       gl.bindRenderbuffer(gl.RENDERBUFFER,null)
     }
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,multisampling?multi:depthPass)
   return true
 }
 function composeFocus(sec,matrix,streak,overscan){
   if(multisampling){
     const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
     gl.bindFramebuffer(gl.READ_FRAMEBUFFER,multi)
     gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,depthPass)
     gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null)
   gl.useProgram(post);gl.disable(gl.DEPTH_TEST)
   gl.uniform1i(lens.scene,5);gl.uniform1i(lens.depth,6)
   const p=passage
   gl.uniform4f(lens.shutter,p.dx,p.dy,p.dz,streak?p.amount:0)
   gl.uniform3f(lens.windowLens,p.x,p.y,overscan)
   gl.uniform1f(lens.focus,Math.hypot(matrix[0],matrix[1]-1.1770421,matrix[2]-4.2867556))
   gl.uniform1f(lens.aperture,ramp(sec,10.4,14.6)*(1-ramp(sec,17.4,18.82)))
   gl.drawArrays(gl.TRIANGLES,0,3)
   gl.enable(gl.DEPTH_TEST);gl.useProgram(prog)
 }

 const screenContent=makeSurface(1632,960)
 let monitorLanguage=null
 let previousShot=-1,prevWidth=0,prevHeight=0,frontState=-1,previousPass=''
 const draw=(sec,box,ms,front=-1)=>{

  const a=innerWidth/innerHeight
  const density=Math.min(Math.max(devicePixelRatio,1.25),2.35,Math.sqrt((economical?930000:2080000)/(innerWidth*innerHeight)))
  const width=Math.round(innerWidth*density),height=Math.round(innerHeight*density)
  const lens=stageLens(sec,a)
  const fx=mix(1,lens.cropX,lens.center),fy=mix(1,lens.cropY,lens.center)
  const letter=english+'|'+fx.toFixed(4)+'|'+fy.toFixed(4)
  const fresh=width!==prevWidth||height!==prevHeight||monitorLanguage!==letter
  const pass=front<0?'ride':passage.scale.toFixed(6)+'/'+passage.amount.toFixed(5)
  if(!roomBlend&&(drawBook||!laptopBytes)&&!fresh&&previousShot===sec&&frontState===front&&pass===previousPass)return true
  previousPass=pass
  if(!texStamp||frontState!==front||(front<0&&sec<12.8))paintLED(ms,front>=0)
  if(!texStamp||frontState!==front){lightFromScreen(ms,!!texStamp);texStamp='ready'}
  updateBounce(ms)
  frontState=front
  if(monitorLanguage!==letter){
    const w=1632/fx,h=960/fy
    screenContent.setTransform(1,0,0,1,0,0)
    screenContent.fillStyle='#07060b';screenContent.fillRect(0,0,1632,960)
    screenContent.save();screenContent.translate((1632-w)/2,(960-h)/2)
    displayScene(screenContent,w,h,14.6,ms);screenContent.restore()
    upload(1,screenContent.canvas)
    monitorLanguage=letter
  }
  if(sceneView.width!==width||sceneView.height!==height){sceneView.width=width;sceneView.height=height;gl.viewport(0,0,width,height)}
  previousShot=sec;prevWidth=width;prevHeight=height
  const f=Math.max(0,Math.min(1139.999,sec*60)),i=Math.floor(f)
  for(let k=0;k<16;k++)view[k]=mix(path[16*i+k],path[16*(i+1)+k],f-i)
  fitLens(view,sec,a)
  const streak=front>=0&&passage.amount>0
  const focused=prepareFocus(sec,width,height,streak)
  const overscan=focused&&streak?1.09:1
  view[3]=0
  if(front>=0){
    view[7]*=passage.scale/overscan
    view[11]*=passage.scale/overscan
    view[3]=(2*passage.x-1)/overscan
    view[15]=(2*passage.y-1)/overscan
  }
  gl.uniformMatrix4fv(u.cameraView,false,view)
  gl.uniform1f(u.tm,sec);gl.uniform2f(u.dims,width,height)
  gl.clearColor(.012,.017,.025,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  for(const set of sets){
    if(set.kind===8)continue
    if(sec>18.7&&set.kind!==10)continue
    gl.bindVertexArray(set.vao);gl.drawElementsInstanced(gl.TRIANGLES,set.count,gl.UNSIGNED_SHORT,0,set.num)
  }
  if(!drawBook&&laptopBytes)drawBook=makeComputer(gl,computerProgram)
  if(drawBook){drawBook(view,null,sec);gl.useProgram(prog)}
  for(const set of sets)if(set.kind===8){
    gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)
    gl.bindVertexArray(set.vao);gl.drawElementsInstanced(gl.TRIANGLES,set.count,gl.UNSIGNED_SHORT,0,set.num)
    gl.disable(gl.BLEND);gl.depthMask(true)
  }
  if(focused)composeFocus(sec,view,streak,overscan)
  return true
 }
 // Allocate both render targets before starting the move. Populate each
 // thumbnail once in idle time, with the same procedural slide renderer.
 yield
 const d=Math.min(Math.max(devicePixelRatio,1.25),2.35,Math.sqrt((economical?930000:2080000)/(innerWidth*innerHeight)))
 const w=Math.round(innerWidth*d),h=Math.round(innerHeight*d)
 sceneView.width=w;sceneView.height=h;gl.viewport(0,0,w,h)
 yield
 prepareFocus(12,w,h,true);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.flush()
 yield
 for(const j of [0,1,2,3]){
   if(!previewCache[j+(english?4:0)]){
     stageCard(j)
     invalidate()
     yield
   }
 }
 textureCanvas.drawImage(stageCard(0),0,0,1618,910)
 upload(0,textureCanvas.canvas);lightFromScreen();texStamp='ready';frontState=0
 yield
 const preparedLang=english
 displayScene(screenContent,1632,960,14.6,performance.now())
 upload(1,screenContent.canvas);monitorLanguage=preparedLang+'|1.0000|1.0000'
 gl.flush()
 yield
 // Scissor the one-time pipeline validation to 4 pixels. No off-screen
 // animation loop is attached. Reserve the first full draw for the user.
 if(sceneView.hidden&&t<launchTime){
   gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,2,2)
   try{
     draw(0,shotBounds,performance.now(),0)
     if(prepareFocus(12,w,h,true))composeFocus(12,view,false,1)
   }finally{
     gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null)
     gl.useProgram(prog);previousShot=-1;previousPass='';gl.flush()
   }
   yield
 }
 return draw
}
// Work on the next scene in bounded jobs. Never compile on the animation
// callback that first makes the auditorium visible.
let buildVenue=null,prepTask=false,prepSerial=0
function idleSlice(fn){
 requestAnimationFrame(()=>{
   if(document.hidden){fn(false);return}
   if(window.requestIdleCallback)window.requestIdleCallback(()=>fn(true),{timeout:140})
   else setTimeout(()=>fn(true),1)
 })
}
function scheduleVenue(){
 if(prepTask||venueDraw||failedVenue||!venueData||document.hidden||t>=14.6)return
 if(!imageReady(artwork('albedo'))||!imageReady(artwork('surface')))return
 prepTask=true
 const serial=prepSerial
 idleSlice(ready=>{
   if(serial!==prepSerial)return
   prepTask=false
   if(!ready||document.hidden||t>=14.6)return
   try{
     buildVenue??=connectHall(venueData)
     const work=buildVenue.next()
     if(work.done){
       venueDraw=work.value;buildVenue=null
       invalidate()
     }else scheduleVenue()
   }catch(e){
     buildVenue=null;failedVenue=true;console.warn(e.message);invalidate()
   }
 })
}
function loadVenue(){
 if(document.hidden||failedVenue)return
 if(venueData){scheduleVenue();return}
 if(loadingVenue)return
 loadingVenue=true
 artwork('albedo');artwork('surface')
 streamGeometry('theatre.bin',840160).then(data=>{
    venueData=data;scheduleVenue();invalidate()
 }).catch(()=>{failedVenue=true;invalidate()})
}
sceneView.addEventListener('webglcontextlost',e=>{
 e.preventDefault();venueDraw=buildVenue=null;prepTask=false;prepSerial++
 failedVenue=true;invalidate()
})
sceneView.addEventListener('webglcontextrestored',()=>{
 failedVenue=false;loadVenue();invalidate()
})
function renderSpace(sec,ms,front=-1){
 if(!venueDraw)scheduleVenue()
 return venueDraw&&!failedVenue&&venueDraw(sec,shotBounds,ms,front)
}
function* linkWhenReady(gl,v,f){
 const ext=gl.getExtension('KHR_parallel_shader_compile')
 const pg=gl.createProgram()
 for(const [kind,text] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
   const shader=gl.createShader(kind)
   gl.shaderSource(shader,text)
   gl.compileShader(shader)
   gl.attachShader(pg,shader)
   gl.deleteShader(shader)
 }
 gl.linkProgram(pg);gl.flush()
 yield
 if(ext){
   while(!gl.getProgramParameter(pg,ext.COMPLETION_STATUS_KHR)){
     if(gl.isContextLost())throw Error('Context lost')
     yield
   }
 }
 if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg))
 return pg
}

function tour(at,ms){
 const sec=19*clamp((at-11.9)/2.7)
 const rendered=renderSpace(sec,ms)
 const entering=1-ramp(sec,0,.45)
 sceneView.hidden=!rendered
 if(rendered){
   surfaceUI.hidden=true
   sceneView.style.transform=''
   sceneView.style.opacity='1'
 }else{
   sizeUI(1632,960)
   surfaceUI.style.opacity='1'
   drawUI.setTransform(surfaceUI.width/1632,0,0,surfaceUI.height/960,0,0)
   auditoriumBackdrop(drawUI,1632,960)
   if(sec<14.5)slideImage(drawUI,3,203,70,1226,690)
   else speakerPanel(drawUI,14.6,ms)
 }
 if(entering>0){
   paintStage(ms,11.8999,shotBounds,true);show(theatre,rendered?0:entering);show(projection,entering)
 }
}

const handoff=3.18,peekTime=2.16,launchTime=8.44,stageOpen=9.12
const watch=[['studio',handoff,3.8,6.12],['agent',3.8,6,11.71],['build',6,launchTime,13.55],['stage',launchTime,11.9,38],['audience',11.9,14.6,19],['presenter',14.6,18,21.5]]
const cutAt=pos=>pos<3.8?0:pos<6?1:pos<launchTime?2:pos<11.9?3:pos<14.6?4:5
let cutIndex=-1,cutLang='',shotBounds=null
function reelRate(pos){
 if(pos<peekTime)return 1
 if(pos<handoff)return (handoff-peekTime)/6.14
 const i=cutAt(pos),[,a,b,duration]=watch[i]
 if(i===3)return pos<stageOpen?(stageOpen-launchTime)/3.55:(11.9-stageOpen)/34.4
 return (b-a)/duration
}
// Reuse the HTML preload. One uninterrupted response is the fast path.
// If it stalls, request only the bytes we have not already received.
async function streamGeometry(file,expected){
 const block=147456,out=new Uint8Array(expected)
 const url=mediaBase+file,priority=file==='portable.bin'?'auto':'low'
 let cursor=0,failures=0,whole=true
 while(cursor<expected){
  const last=Math.min(expected-1,cursor+block-1)
  const abort=new AbortController()
  let timer
  const renew=()=>{clearTimeout(timer);timer=setTimeout(()=>abort.abort(),failures?9800:5200)}
  renew()
  try{
    const headers=whole?{}:{Range:'bytes='+cursor+'-'+last}
    const response=await fetch(url,{headers,signal:abort.signal,priority,cache:failures?'reload':'default'})
    if(response.status===200){
      if(response.body?.getReader){
        const reader=response.body.getReader()
        let loaded=0
        for(;;){
          renew()
          const {done,value}=await reader.read()
          if(done)break
          if(loaded+value.length>expected){abort.abort();cursor=0;throw Error('Oversized mesh')}
          out.set(value,loaded);loaded+=value.length;cursor=Math.max(cursor,loaded)
        }
        if(loaded===expected)return out.buffer
      }else{
        const bytes=await response.arrayBuffer()
        if(bytes.byteLength===expected)return bytes
      }
      throw Error('Short mesh')
    }
    if(response.status!==206||whole||response.headers.get('content-range')!=='bytes '+cursor+'-'+last+'/'+expected)throw Error('Unexpected mesh range')
    const bytes=await response.arrayBuffer()
    if(bytes.byteLength!==last-cursor+1)throw Error('Incomplete mesh')
    out.set(new Uint8Array(bytes),cursor);cursor=last+1
    failures=0
  }catch(error){
    abort.abort()
    if(++failures>3)throw error
    whole=failures===3
    if(failures>1)await new Promise(resolve=>setTimeout(resolve,180*failures))
  }finally{clearTimeout(timer)}
 }
 return out.buffer
}
let modelPending=false
async function requestNotebook(){
 if(modelPending||laptopBytes||deviceUnavailable)return
 modelPending=true
 const keys=studioBoot.assets.keys
 if(!keys.getAttribute('src'))keys.src=mediaBase+'legends.webp'
 try{
   const bytes=await streamGeometry('portable.bin',736793)
   await readPortable(bytes)
   prepareDesk()
   invalidate()
 }catch{
   // Rendering remains available while the network recovers.
   modelPending=false
 }
}

window.addEventListener('online',()=>{
 if(!laptopBytes){deviceUnavailable=false;modelPending=false;requestNotebook()}
 if(!venueData){loadingVenue=false;failedVenue=false;if(t>.5&&t<14.6)loadVenue()}
})
function fallbackSky(time){
 const w=bg.width,h=bg.height
 glow.save()
 glow.fillStyle='#16091e';glow.fillRect(0,0,w,h)
 glow.translate(w*(.42+.05*Math.sin(time*.31)),h*.42);glow.rotate(-.64+.09*Math.sin(time*.19));glow.scale(1,.41)
 const spread=glow.createRadialGradient(0,0,0,0,0,w*.94)
 for(const [x,c] of [[0,'#f491c1'],[.18,'#be568f'],[.43,'#832160'],[.72,'#421947'],[1,'#16091e']])spread.addColorStop(x,c)
 glow.fillStyle=spread;glow.fillRect(-w*2,-h*4,w*4,h*8);glow.restore()
}
// Millimetres measured from the display and base meshes. The preview keeps
// the physical front/rear edges, key spacing and radii of the delivered model.
// The 54 perimeter vertices of the glass are preserved, including the
// non-circular corner profiles. Share the same coordinates with Canvas.
const padFace=[[-79.54785,22.42685],[-79.53154,21.71667],[-79.44452,21.02868],[-79.28136,20.35734],[-79.03119,19.72484],[-78.68311,19.14227],[-78.24803,18.62074],[-77.73136,18.18797],[-77.14943,17.84398],[-76.51311,17.58876],[-75.84416,17.42786],[-75.15346,17.34463],[-74.44644,17.32244],[0.00272,17.32244],[74.44644,17.32244],[75.15346,17.34463],[75.84416,17.42786],[76.51311,17.58876],[77.14943,17.84398],[77.73136,18.18797],[78.24803,18.62074],[78.68311,19.14227],[79.03119,19.72484],[79.28136,20.35734],[79.44452,21.02868],[79.53154,21.71667],[79.54785,22.42685],[79.54785,111.71513],[79.53154,112.42531],[79.44452,113.11884],[79.28136,113.78463],[79.03119,114.41714],[78.68311,115.00525],[78.24803,115.52124],[77.73136,115.95956],[77.14943,116.30355],[76.51311,116.55322],[75.84416,116.71967],[75.15346,116.80289],[74.44644,116.81954],[0.00272,116.81954],[-74.44644,116.81954],[-75.15346,116.80289],[-75.84416,116.71967],[-76.51311,116.55322],[-77.14943,116.30355],[-77.73136,115.95956],[-78.24803,115.52124],[-78.68311,115.00525],[-79.03119,114.41714],[-79.28136,113.78463],[-79.44452,113.11884],[-79.53154,112.42531],[-79.54785,111.71513]].map(([x,z])=>[x,3.63708,z])
const keyFootprints=[[-136.54,-97.12,26.21,16.0],[-107.74,-97.12,16.4,16.0],[-88.75,-97.12,16.4,16.0],[-69.76,-97.12,16.4,16.0],[-50.77,-97.12,16.4,16.0],[-31.78,-97.12,16.4,16.0],[-12.79,-97.12,16.4,16.0],[6.2,-97.12,16.4,16.0],[25.19,-97.12,16.4,16.0],[44.18,-97.12,16.4,16.0],[63.17,-97.12,16.4,16.0],[82.16,-97.12,16.4,16.0],[101.15,-97.12,16.4,16.0],[120.14,-97.12,16.4,16.0],[-136.54,-78.64,16.4,16.0],[-117.55,-78.64,16.4,16.0],[-98.56,-78.64,16.4,16.0],[-79.57,-78.64,16.4,16.0],[-60.58,-78.64,16.4,16.0],[-41.59,-78.64,16.4,16.0],[-22.6,-78.64,16.4,16.0],[-3.61,-78.64,16.4,16.0],[15.38,-78.64,16.4,16.0],[34.37,-78.64,16.4,16.0],[53.36,-78.64,16.4,16.0],[72.35,-78.64,16.4,16.0],[91.34,-78.64,16.4,16.0],[110.33,-78.64,26.21,16.0],[-136.54,-60.14,26.21,16.0],[-107.74,-60.14,16.4,16.0],[-88.75,-60.14,16.4,16.0],[-69.76,-60.14,16.4,16.0],[-50.77,-60.14,16.4,16.0],[-31.78,-60.14,16.4,16.0],[-12.79,-60.14,16.4,16.0],[6.2,-60.14,16.4,16.0],[25.19,-60.14,16.4,16.0],[44.18,-60.14,16.4,16.0],[63.17,-60.14,16.4,16.0],[82.16,-60.14,16.4,16.0],[101.16,-60.14,16.4,16.0],[120.14,-60.14,16.4,16.0],[-136.54,-41.66,31.0,16.0],[-103.29,-41.66,16.4,16.0],[-84.3,-41.66,16.4,16.0],[-65.31,-41.66,16.4,16.0],[-46.32,-41.66,16.4,16.0],[-27.33,-41.66,16.4,16.0],[-8.34,-41.66,16.4,16.0],[10.65,-41.66,16.4,16.0],[29.64,-41.66,16.4,16.0],[48.63,-41.66,16.4,16.0],[67.62,-41.66,16.4,16.0],[86.61,-41.66,16.4,16.0],[105.54,-41.66,31.0,16.0],[-136.54,-23.17,40.2,16.0],[-93.86,-23.17,16.4,16.0],[-74.87,-23.17,16.4,16.0],[-55.88,-23.17,16.4,16.0],[-36.89,-23.17,16.4,16.0],[-17.9,-23.17,16.4,16.0],[1.09,-23.17,16.4,16.0],[20.08,-23.17,16.4,16.0],[39.07,-23.17,16.4,16.0],[58.06,-23.17,16.4,16.0],[77.05,-23.17,16.4,16.0],[96.04,-23.17,40.5,16.0],[-136.54,-4.68,16.4,16.0],[-117.55,-4.68,16.4,16.0],[-98.56,-4.68,16.4,16.0],[-79.57,-4.68,21.3,16.0],[-55.92,-4.68,92.46,16.0],[39.04,-4.68,21.54,16.0],[63.17,-4.68,16.4,16.0],[101.15,-4.68,16.4,7.75],[82.16,3.52,16.4,7.8],[101.15,3.56,16.4,7.75],[120.14,3.52,16.4,7.8]]
function rimPoints(x0,z0,x1,z1,r,y,n=6){
 const points=[]
 for(const [q,x,z] of [[0,x1-r,z1-r],[1,x0+r,z1-r],[2,x0+r,z0+r],[3,x1-r,z0+r]]){
   for(let i=0;i<=n;i++){
     const angle=(q+i/n)*Math.PI*.5
     points.push([x+r*Math.cos(angle),y,z+r*Math.sin(angle)])
   }
 }
 return points
}
// Compact starter geometry uses the same shader, view matrix, key atlas
// and desk pass. Upload the full mesh into the same pair of GPU buffers.
function starterBody(){
 const points=[],tri=[]
 function face(loop,material,normal=[0,1,-.08],lid=0){
   const base=points.length/10
   for(const [x,y,z] of loop){
     let u=x*.00366082-z*.00000313+.499803,v=z*.00921589-x*.00000175+.895249
     if(material===9){u=(Math.abs(x)-140.885)/35.448;v=(z+96.19)/106.67}
     points.push(x,y,z,...normal,material,lid,u,v)
   }
   for(let i=1;i+1<loop.length;i++)tri.push(base,base+i,base+i+1)
 }
 function walls(a,b,material,normal){
   for(let i=0;i<a.length;i++){
     const j=(i+1)%a.length
     const dx=a[j][0]-a[i][0],dz=a[j][2]-a[i][2],length=Math.hypot(dx,dz)||1
     face([a[i],a[j],b[j],b[i]],material,normal||[dz/length,0,dx/length])
   }
 }
 const top=rimPoints(-177.568,-122,177.568,121.918,14.03,3.737,12)
 const lip=rimPoints(-177.747,-122.1,177.747,122.1,14.21,3.16,12)
 const belt=rimPoints(-177.7,-122,177.7,122,14.21,-1.94,12)
 const bevel=rimPoints(-176.1,-120,176.1,120.7,14,-6.32,12)
 const bottom=rimPoints(-169.1,-113,169.1,113,12,-8.5,12)
 face(top,23)
 walls(top,lip,23,[0,.64,-.76]);walls(lip,belt,23);walls(belt,bevel,0,[0,-.37,-.93]);walls(bevel,bottom,0,[0,-.8,-.6])
 face([[-27.26,3.74,119.55],[27.26,3.74,119.55],[26.4,1.3,122.13],[25,.02,122.14],[-25,.02,122.14],[-26.4,1.3,122.13]],0,[0,.5,-.87])
 face(rimPoints(-141,-114,141,-108,.8,4.14),1)
 face(rimPoints(-141,-117,141,14.75,4,1.45),1)
 for(const x of [-176.333,140.885])face(rimPoints(x,-96.19,x+35.448,10.481,.12,3.79,1),9)
 for(const key of keyFootprints){
   const [x,z,w,h]=key
   const rim=rimPoints(x,z,x+w,z+h,1.62,3.13,2)
   const cap=rimPoints(x+.31,z+.31,x+w-.31,z+h-.31,1.31,3.61,2)
   walls(cap,rim,4,[0,.72,-.69]);face(cap,3)
 }
 const glass=padFace
 face(glass,14)
 const groove=glass.map(([x,y,z])=>[x*1.005,3.15,67.071+(z-67.071)*1.008])
 walls(glass,groove,15)
 face(groove,15)
 face(rimPoints(-178.21,-2.69,178.21,241.506,10.7,6.94,10),0,[0,0,1],1)
 face(rimPoints(-177.926,-2.01,177.926,240.823,10.4,5.46,10),17,[0,0,1],1)
 face(rimPoints(-173.919,10.137,173.919,236.829,7.23,5.106,10),22,[0,0,1],1)
 return {points:new Float32Array(points),tri:new Uint16Array(tri)}
}
function fallbackDesk(box,at){
 // Last resort for devices without WebGL2. Perform the very same homogeneous
 // projection as mbVertex, including the tilt and depth of each base part.
 const canvas=el('standbyBook'),g=canvas.getContext('2d',{alpha:false})
 const w=innerWidth,h=innerHeight,dpr=Math.min(2.35,devicePixelRatio)
 const W=Math.round(w*dpr),H=Math.round(h*dpr)
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 const {x,y,w:a,h:b}=box
 const c=Math.cos(.18),s=Math.sin(.18)
 const project=([X,Y,Z])=>{
   const dy=Y-.160561,dz=Z+119.405761
   const k=a*1520/(346.9421*(1520-(s*dy+c*dz-5.10569)))
   return [x+a*.5+X*k,y+b*.5-(c*dy-s*dz-111.17)*k]
 }
 function surface(shape,fill,edge,stroke=1){
   const vertices=shape.map(project)
   g.beginPath();g.moveTo(...vertices[0])
   for(const v of vertices.slice(1))g.lineTo(...v)
   g.closePath();g.fillStyle=fill;g.fill()
   if(edge){g.strokeStyle=edge;g.lineWidth=stroke;g.stroke()}
 }
 g.setTransform(dpr,0,0,dpr,0,0)
 const grad=g.createRadialGradient(w*.5,y+b,1,w*.5,y+b,w*.64)
 grad.addColorStop(0,'#423345');grad.addColorStop(.54,'#171923');grad.addColorStop(1,'#060509')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 const finish=g.createLinearGradient(x,y+b,x+a,y+b)
 finish.addColorStop(0,'#74768b');finish.addColorStop(.48,'#474656');finish.addColorStop(1,'#827887')
 g.shadowColor='#000';g.shadowBlur=a*.031;g.shadowOffsetY=a*.019
 surface(rimPoints(-176,-119,176,120.7,14,-6.32),'#34333a')
 g.shadowBlur=g.shadowOffsetY=0
 surface(rimPoints(-177.7,-122,177.7,122,14,-1.94),'#434249')
 surface(rimPoints(-177.568,-122,177.568,121.918,14,3.737),finish,'#9999ae',a*.0012)
 surface(rimPoints(-140,-118,140,14.56,4,1.45),'#10101b')
 for(const left of [-176.333,140.885])surface(rimPoints(left,-96.19,left+35.448,10.481,.12,3.737,1),'#3f4051')
 for(const [left,z,width,depth] of keyFootprints)surface(rimPoints(left,z,left+width,z+depth,1.6,3.61,2),'#20202d','#494654',a*.00068)
 const glass=g.createLinearGradient(x+a*.25,0,x+a*.75,0)
 glass.addColorStop(0,'#57586c');glass.addColorStop(.55,'#4c4955');glass.addColorStop(1,'#595664')
 surface(padFace,glass,'#302f3a',a*.0017)
 surface([[-27,3.74,119.57],[27,3.74,119.57],[25,.02,122.14],[-25,.02,122.14]],'#818194')
 rectPaint(g,x-a*.0126,y-a*.0123,a*1.0252,a*.632,a*.029,'#090910','#62616e',a*.0013)
 bezel(g,x,y,a,b,a*.016,()=>g.drawImage(surfaceUI,353/1720*surfaceUI.width,20/920*surfaceUI.height,1014/1720*surfaceUI.width,596/920*surfaceUI.height,x,y,a,b))
}

const machine=el('device3d'),mist=el('skyFill'),blueHour=mist.getContext('2d',{alpha:false})
let laptopBytes,deviceDraw,deviceUnavailable=false
async function readPortable(bytes){
 if(!bytes||!window.DecompressionStream)return
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 const unpacked=await new Response(stream).arrayBuffer()
 const hdr=new Uint32Array(unpacked,0,2)
 if(hdr[0]!==62468||hdr[1]!==236676)throw Error('Unexpected device geometry')
 laptopBytes=unpacked
}
function linkGPU(gl,v,f){
 const pg=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(pg,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(pg)
 if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg))
 return pg
}
const mbVertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 xyz;
layout(location=1) in vec3 norm;
layout(location=2) in vec2 id;
layout(location=3) in vec2 coord;
out vec3 p,n,l;
out vec2 uv;
flat out int material;
flat out float lid;
uniform vec3 minimum,extent;
uniform vec4 frame;
uniform mat4 view;
uniform bool stage;
void main(){
 l=minimum+xyz*extent;
 material=int(id.x+.5);lid=id.y;uv=coord;
 bool up=lid>.5;
 float C=cos(.315),S=sin(.315);
 float c=cos(.08),s=sin(.08);
 if(stage){
   if(up){
     p=vec3(-l.x*.997426,1.06122,4.24365)+vec3(0.,C*l.z-S*l.y,S*l.z+C*l.y);
     p=vec3(-l.x*.997426,1.1770421,4.2867556)+vec3(0.,C*(l.z-.12348265)-S*(l.y-.00510569),S*(l.z-.12348265)+C*(l.y-.00510569));
   }else{
     p=vec3(-l.x,1.01,4.14)+vec3(0.,c*(l.y+.04261)+s*(-l.z-.012),-s*(l.y+.04261)+c*(-l.z-.012));
   }
   n=normalize(norm);
   vec3 q=p-view[0].xyz;
   float d=dot(q,view[3].xyz);
   gl_Position=vec4(dot(q,view[1].xyz)*view[1].w+view[0].w*d,dot(q,view[2].xyz)*view[2].w+view[3].w*d,2.*(d-.06)*75./74.94-d,d);
 }else{
   float a=cos(.18),b=sin(.18);
   if(up){
     p=vec3(l.x*.997426,(l.z-.123485)*.900277,.00510569-l.y);
     n=normalize(vec3(-norm.x,(C*norm.y+S*norm.z)/.900277,C*norm.z-S*norm.y));
   }else{
     p=vec3(l.x,a*(l.y-.000160561)-b*(l.z+.119405761)-.11117,b*(l.y-.000160561)+a*(l.z+.119405761)-.00510569);
     vec2 r=vec2(c*norm.y-s*norm.z,-s*norm.y-c*norm.z);
     n=normalize(vec3(norm.x,a*r.x-b*r.y,b*r.x+a*r.y));
   }
   float d=1.52-p.z;
   gl_Position=vec4(frame.xy*d+frame.zw*p.xy*1.52,-p.z*3.5,d);
 }
}`
const mbFragment=`#version 300 es
precision highp float;
in vec3 p,n,l;
in vec2 uv;
flat in int material;
flat in float lid;
uniform sampler2D lettering,deskUI;
uniform mat4 view;
uniform bool stage;
uniform vec2 resolution;
uniform float elapsed;
out vec4 pixel;
float gauss(float x,float width){return exp(-x*x/(width*width));}
float grain(vec2 v){vec3 h=fract(v.xyx*.1031);h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z)-.5;}
vec3 screenAt(vec2 q,float level){
 vec2 t=stage?q:vec2(353.,20.)/vec2(1720.,920.)+clamp(q,0.,1.)*vec2(1014.,596.)/vec2(1720.,920.);
 return textureLod(deskUI,t,level).rgb;
}
void main(){
 vec3 eye=stage?view[0].xyz:vec3(0.,0.,1.52);
 vec3 V=normalize(eye-p),N=normalize(n);
 if(dot(N,V)<0.)N=-N;
 vec3 ray=reflect(-V,N);
 float top=stage?smoothstep(.7,.98,N.y):smoothstep(.71,.985,dot(N,vec3(0.,.98384,.17903)));
 float rim=pow(max(0.,1.-dot(V,N)),4.);
 float x=l.x/.178,z=clamp((l.z+.12)/.242,0.,1.);
 float grainy=grain(gl_FragCoord.xy),cold=gauss(x+.66,.45),warm=gauss(x-.86,.54);
 float box=gauss(ray.x+.42,.28)+gauss(ray.x-.42,.33);
 vec3 pearl=vec3(.84,.87,.97);
 float edge=gauss(ray.z-.68,.25),wash=gauss(ray.y-.33-.14*ray.x,.23);
 vec3 alloy=pearl*(.254+.092*box+.065*edge+.086*wash+.07*cold+.052*warm+.010*grainy+.13*rim);
 alloy+=cold*vec3(.023,.042,.077)+warm*vec3(.063,.035,.042);
 vec3 color=alloy;
 if(lid>.5){
   if(material==22){
     vec2 q=uv;
     if(stage){
       q.y=.4695+(q.y-.5)*1.105;
       float a=resolution.x/resolution.y;
       vec2 goal=.5+(vec2(gl_FragCoord.x/resolution.x,1.-gl_FragCoord.y/resolution.y)-.5)/max(vec2(1.),vec2(1.7/a,a/1.7));
       q=mix(q,goal,smoothstep(18.22,19.,elapsed));
     }else q=vec2(.5+l.x/.3478374,.5-(l.z-.123485)/.22669);
     color=screenAt(q,0.);
     if(stage&&abs(q.y-.5)>.5)color=vec3(.012);
   }else if(material==17||material==21||material==1){
     color=vec3(.019,.022,.031)+.013*(warm+cold)+.052*rim+.008*grainy;
   }else if(material==16)color=vec3(.075,.072,.09)+.22*edge;
   else if(material==18||material==19)color=vec3(.025,.047,.089)+.077*wash;
   else color+=pearl*(.22*rim+.096*wash);
 }else{
   vec2 hit=vec2(.5+l.x/.347*(1.+z*.27),1.-z*1.38);
   vec3 spill=screenAt(clamp(hit,.025,.975),4.1+z*2.);
   vec3 bounce=screenAt(vec2(.5+l.x/.4,.62),6.);
   float gain=(1.-z*.64)*(.23+.77*top);
   float lit=0.;
   if(material==23){
     if(l.z>.11957&&l.y>.00002&&abs(l.x)<.0247+.0025*smoothstep(.00002,.003737,l.y))discard;
     vec2 d=abs(l.xz-vec2(0.,.067071))-vec2(.074443,.044644);
     vec2 k=abs(l.xz-vec2(0.,-.0432))-vec2(.1345,.0515);
     if(length(max(d,0.))<.005105||length(max(k,0.))<.004)discard;
   }
   if(material==0||material==23){
     color*=.84+.16*top;
     color+=.13*gauss(abs(x)-.99,.012);
     color+=pearl*(.17*gauss(N.y-.60,.28)+.09*gauss(N.z-.92,.045));
     lit=.42;
   }else if(material==3){
     float h=clamp((l.y-.0021)/.00145,0.,1.);
     float key=pow(max(0.,texture(lettering,uv).r),.64);
     color=vec3(.048,.049,.068)+.043*h+.011*grainy+.075*rim+.025*wash;
     color+=vec3(.16,.18,.25)*pow(1.-h,2.);
     color=mix(color,vec3(.93,.96,1.),key);
     lit=.73*(1.-key);
   }else if(material==14||material==15){
     vec2 d=abs(l.xz-vec2(0.,.0671))/vec2(.07955,.04975);
     color=alloy*.84-.18*smoothstep(.973,1.,max(d.x,d.y));lit=.28;
   }else if(material==9){
     vec2 grid=uv*vec2(139.,508.);
     vec2 dots=fract(grid)-.5;
     float sampling=1.-smoothstep(.45,1.35,max(fwidth(grid).x,fwidth(grid).y));
     color=alloy*mix(.59,.68-.31*(1.-smoothstep(.17,.38,length(dots))),sampling);lit=.27;
   }else if(material==4){color=vec3(.105,.116,.164);lit=.34;}
   else if(material==5||material==6||material==13)color=alloy;
   else color=vec3(.024,.026,.035)+.052*rim;
   color+=lit*gain*(spill*.46+bounce*.36);
   if(stage)color*=.86;
 }
 if(lid>.5&&!stage&&abs(p.x)<.012&&p.y>.091&&p.y<.102){
   color=screenAt(vec2(.5+p.x/.3469421,.5-p.y/.20408),0.);
 }
 pixel=vec4(color,1.);
}`
function makeComputer(gl,shader=linkGPU(gl,mbVertex,mbFragment)){
 const geom=gl.createVertexArray(),data=gl.createBuffer(),elements=gl.createBuffer()
 const u=Object.fromEntries('minimum extent frame view stage resolution elapsed deskUI lettering'.split(' ').map(name=>[name,gl.getUniformLocation(shader,name)]))
 let full=false,indices=0
 function upload(raw){
   gl.bindVertexArray(geom);gl.useProgram(shader)
   gl.bindBuffer(gl.ARRAY_BUFFER,data);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements)
   if(raw){
     const vertices=new Uint32Array(raw,0,2)
     indices=vertices[1];full=true
     gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(raw,32,vertices[0]*16),gl.STATIC_DRAW)
     gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(raw,32+vertices[0]*16,indices),gl.STATIC_DRAW)
     for(const [index,size,type,normalized,offset] of [[0,3,gl.UNSIGNED_SHORT,true,0],[1,3,gl.BYTE,true,6],[2,2,gl.UNSIGNED_BYTE,false,9],[3,2,gl.HALF_FLOAT,false,12]]){
       gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,size,type,normalized,16,offset)
     }
     gl.uniform3fv(u.minimum,new Float32Array(raw,8,3));gl.uniform3fv(u.extent,new Float32Array(raw,20,3))
   }else{
     const {points,tri}=starterBody()
     indices=tri.length
     gl.bufferData(gl.ARRAY_BUFFER,points,gl.STATIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,tri,gl.STATIC_DRAW)
     for(const [index,size,offset]of [[0,3,0],[1,3,12],[2,2,24],[3,2,32]]){
       gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,size,gl.FLOAT,false,40,offset)
     }
     gl.uniform3f(u.minimum,0,0,0);gl.uniform3f(u.extent,.001,.001,.001)
   }
 }
 upload(laptopBytes)

 gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 const legend=studioBoot.assets.keys
 if(legend.complete&&legend.naturalWidth)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,legend)
 else{
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]))
  const lettering=gl.getParameter(gl.TEXTURE_BINDING_2D)
  legend.addEventListener('load',()=>{
   if(!gl.isTexture(lettering)||gl.isContextLost())return
   const active=gl.getParameter(gl.ACTIVE_TEXTURE)
   gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,lettering)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,legend)
   gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(active);invalidate()
  },{once:true})
 }
 gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(u.lettering,7)
 const af=gl.getExtension('EXT_texture_filter_anisotropic')
 if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 gl.bindVertexArray(null)
 return (view,frame,sec)=>{
  if(!full&&laptopBytes)upload(laptopBytes)
  gl.useProgram(shader);gl.bindVertexArray(geom)
  gl.uniform1i(u.stage,view?1:0);gl.uniform1i(u.deskUI,view?1:0)
  gl.uniform2f(u.resolution,gl.drawingBufferWidth,gl.drawingBufferHeight)
  gl.uniform1f(u.elapsed,sec)
  if(view)gl.uniformMatrix4fv(u.view,false,view)
  else gl.uniform4fv(u.frame,frame)
  gl.drawElements(gl.TRIANGLES,indices,gl.UNSIGNED_SHORT,0)
  gl.bindVertexArray(null)
 }
}
let deskBuild,deskPending=false
function prepareDesk(){
 if(deviceDraw||deviceUnavailable||deskPending||document.hidden||t>=launchTime)return
 deskPending=true
 idleSlice(ready=>{
   deskPending=false
   if(!ready||deviceUnavailable||document.hidden||t>=launchTime)return
   try{
     deskBuild??=initDesk()
     const result=deskBuild.next()
     if(result.done){deviceDraw=result.value;deskBuild=null;invalidate()}
     else prepareDesk()
   }catch(e){deviceUnavailable=true;deskBuild=null;console.warn(e.message)}
 })
}
function* initDesk(){
 const gl=machine.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power',depth:true})
 if(!gl)throw Error('WebGL 2 required for the computer')
 yield
 const modelProgram=yield* linkWhenReady(gl,mbVertex,mbFragment)
 const laptop=makeComputer(gl,modelProgram)
 yield
 const table=yield* linkWhenReady(gl,`#version 300 es
 out vec2 pos;
 void main(){pos=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(pos,.99,1.);}`,`#version 300 es
 precision highp float;
 in vec2 pos;uniform vec4 frame;uniform sampler2D display;
 out vec4 pixel;
 float noise(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(noise(i),noise(i+vec2(1,0)),f.x),mix(noise(i+vec2(0,1)),noise(i+1.),f.x),f.y);}
 float bell(float t){return exp(-t*t);}
 void main(){
   vec2 xy=(pos-frame.xy)/frame.zw;
   vec3 origin=vec3(0.,0.,1.52),ray=normalize(vec3(xy,-1.52));
   vec3 N=vec3(0.,.9838437,.1790296);
   vec3 base=vec3(0.,-.121451,-.00510569);
   float dist=dot(base-origin,N)/min(-.001,dot(N,ray));
   vec3 hit=origin+dist*ray;
   vec2 p=vec2(hit.x,(hit.z+.0051)/.9838437-.11940576);
   vec3 wall=vec3(.018,.013,.027)+vec3(.045,.018,.048)*bell((xy.x+.18)*4.5)*bell(xy.y*6.);
   vec3 c=wall;
   if(p.y>-.72){
     float z=p.y;
     float line=29.*z+.085*n(p*vec2(11.,80.));
     float sand=n(p*vec2(200.,2100.))-.5;
     float fiber=.46*n(vec2(6.*p.x,line*19.))+.54*n(vec2(11.*p.x,line*5.));
     vec2 q=abs(p)-vec2(.166,.108);
     float sd=length(max(q,0.))+min(0.,max(q.x,q.y))-.012;
     float ambient=1.-.64*bell(max(0.,sd)/.032)-.32*bell(max(0.,sd)/.006);
     vec3 R=reflect(ray,N);
     vec3 point=hit+R*(-hit.z/min(-.001,R.z));
     vec2 sampleAt=vec2(.5+point.x/.34694,.5-point.y/.2041);
     vec2 footprintUV=vec2(.205,.022)+vec2(.59,.648)*clamp(sampleAt,.08,.92);
     vec2 delta=vec2(.023,.035)+.025*abs(z);
     vec3 spill=.4*textureLod(display,footprintUV,5.63).rgb;
     for(int j=0;j<4;j++){
       float phase=1.5707963*float(j)+.34;
       spill+=.15*textureLod(display,footprintUV+delta*vec2(cos(phase),sin(phase)),5.78).rgb;
     }
     float view=bell(p.x/.38)*bell((z+.02)/.39);
     float sidelight=bell((abs(p.x)-.215)/.16)*bell((z+.01)/.27);
     float footprint=bell((max(0.,abs(p.x)-.15))/.038)*bell((z-.124)/.040);
     float bounce=bell((z-.117)/.077)*bell(p.x/.185);
     vec3 surface=vec3(.108,.112,.139)*(.55+.46*fiber+.13*sand);
     surface+=vec3(.055,.054,.095)*sidelight+spill*(.31*view+.17*sidelight);
     surface+=vec3(.038,.043,.059)*bounce;
     surface*=1.-.42*footprint;
     surface*=.29+.71*view;
     surface*=max(.04,ambient);
     c=mix(wall,surface,smoothstep(-.64,-.14,z));
   }
   pixel=vec4(c+.004*(noise(gl_FragCoord.xy)-.5),1.);
 }`)
 const frameLoc=gl.getUniformLocation(table,'frame')
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 return (box,at)=>{
   const w=innerWidth,h=innerHeight
   const k=Math.min(2.35,Math.max(devicePixelRatio,1.48),Math.sqrt((economical?1080000:3040000)/(w*h)))
   const tw=Math.round(w*k),th=Math.round(h*k)
   if(machine.width!==tw||machine.height!==th){machine.width=tw;machine.height=th;gl.viewport(0,0,tw,th)}
   gl.activeTexture(gl.TEXTURE0)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,surfaceUI)
   gl.generateMipmap(gl.TEXTURE_2D)
   const focal=box.w/.3469421
   const frame=[(box.x+.5*box.w)*2/w-1,1-(box.y+.5*box.h)*2/h,2*focal/w,2*focal/h]
   gl.clearColor(.02,.016,.035,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.disable(gl.DEPTH_TEST);gl.useProgram(table);gl.uniform4fv(frameLoc,frame)
   gl.drawArrays(gl.TRIANGLES,0,3)
   gl.enable(gl.DEPTH_TEST);laptop(null,frame,at)
 }
}
machine.addEventListener('webglcontextlost',e=>{e.preventDefault();deskBuild=deviceDraw=null;deviceUnavailable=true;invalidate()})
machine.addEventListener('webglcontextrestored',()=>{deviceDraw=null;deviceUnavailable=false;prepareDesk();invalidate()})
function mountMachine(at,box,ms){
 const desk=at<launchTime+.43
 const zoom=ramp(at,3.51,3.90)*(1-ramp(at,5.90,6.012))
 const showCase=desk&&zoom<1
 if(showCase&&!deviceDraw)prepareDesk()
 const real=!!deviceDraw&&!deviceUnavailable&&showCase
 const dim=1-ramp(at,launchTime+.065,launchTime+.302)
 const exitAmount=at<launchTime?0:ramp(at,launchTime+.015,launchTime+.30)
 const blur=reduce||at<launchTime||at>launchTime+.31?0:Math.min(1,passage.amount+.96*exitAmount)
 machine.style.filter=blur>0?'blur('+(blur*Math.min(18,innerWidth*.025))+'px)':''
 machine.style.transform=blur>0?'scale('+(1+blur*.07)+')':''
 const standby=el('standbyBook')
 const fallback=!real&&showCase&&dim>0
 if(fallback)fallbackDesk(box,at)
 show(standby,fallback?dim:0)
 show(machine,real?dim:0)
 show(mist,zoom)
 if(zoom>0){
   if(mist.width!==bg.width){mist.width=bg.width;mist.height=bg.height}
   blueHour.drawImage(bg,0,0)
 }
 if(real&&dim>0){
   if(at<launchTime)deviceDraw(box,at)
   else{
     const mag=passage.scale*box.dest.width/box.start.width
     const dx=innerWidth*passage.x-box.start.width*mag/2
     const dy=innerHeight*(1-passage.y)-box.start.width*mag*.28125
     deviceDraw({x:dx-(box.start.left-box.x)*mag,y:dy-(box.start.top-box.y)*mag,w:box.w*mag,h:box.h*mag},at)
   }
 }
 screenBay.classList.toggle('usingDevice',desk&&(real||fallback||zoom===1))
 if(at>=2.97&&at<8.44){
   if(real&&zoom>.001)drawUI.drawImage(machine,(innerWidth-box.ww)*.5*machine.width/innerWidth,(innerHeight-box.bayHeight)*.5*machine.height/innerHeight,box.ww*machine.width/innerWidth,box.bayHeight*machine.height/innerHeight,0,0,1720,920)
   if(zoom>0){
     // Match the full-bleed background's cover crop in panel coordinates.
     const scale=Math.max(innerWidth/bg.width,innerHeight/bg.height)
     drawUI.globalAlpha=zoom
     drawUI.drawImage(bg,(bg.width-box.ww/scale)*.5,(bg.height-box.bayHeight/scale)*.5,box.ww/scale,box.bayHeight/scale,0,0,1720,920)
     drawUI.globalAlpha=1
   }
   agentLayer(at,reduce?0:ms,box)
 }
}

const assistant=el('avatar'),avatarInk=assistant.getContext('2d')
const curtain=el('peekMask'),theatre=el('venue'),projection=el('projection')
const cueLabel=el('reelCaption')

const titleArt=el('artwork')
projection.appendChild(titleArt)

function framing(i,iw,ih,at){
 const ratio=iw/ih
 const bayWidth=ratio<=1?.98*iw:Math.min(.96*iw,1.49*ih)
 let aspect=43/23
 if(ratio<.78){
  aspect=mix(1.46,1.68,ramp(at,3.50,3.80))-.22*ramp(at,6.04,6.34)
  aspect=mix(aspect,43/23,ramp(at,8.22,8.48))
 }
 const bayHeight=bayWidth/aspect
 const ww=bayHeight*43/23
 // Camera reference is the 3440×1840 crop of the 3840×2160 master.
 const k=ww/860
 const ox=(iw-ww)*.5,oy=(ih-bayHeight)*.5
 const sw=ww*(3158/3440),sh=sw/1.7
 const x=ox+176.5*k,y=oy+10*k,w=507.2*k,h=w/1.7
 const start={left:x+536*w/2380,top:y+218*h/1400,width:1713*w/2380,height:964*h/1400}
 const lens=stageLens(0,ratio),aw=iw*.6801*lens.fx,ah=aw*.5625
 const dest={left:(iw-aw)/2,top:ih*mix(.428,.448,lens.portrait)-ah/2,width:aw,height:ah}
 return {sw,sh,ww,bayHeight,bayWidth,aspect,x,y,w,h,k,start,dest}
}
function flyAssistant(pos,box,now){
 const u=(pos-peekTime)/(handoff-peekTime)*6.14
 if(u<0||u>6.14){show(curtain,0);return}
 let x,y,s,angle
 if(u<1.94){
  ;[x,y,s,angle]=frames(u,[[0,.885,.53,.128,-20],[.62,.96,.478,.144,12],[1.21,.966,.49,.15,6],[1.78,.97,.475,.148,-7],[1.94,.973,.458,.15,-8]])
 }else if(u<4.74){
  const a=(u-1.94)/2.8,f=a*a*(2-a),b=.045-f*Math.PI*1.33
  x=.556+.417*Math.cos(b);y=.439+.458*Math.sin(b)
  s=.15+.1*Math.sin(Math.PI*a)**2;angle=-9+Math.sin(a*6.3)*17
 }else{
  ;[x,y,s,angle]=frames(u,[[4.74,.329,.83,.145,-7],[4.99,.295,.958,.105,5],[5.24,.295,.88,.146,-3],[5.51,.295,.963,.067,0],[5.66,.295,.949,.074,0],[5.98,.295,.962,.058,0]])
 }
 if(u>1.78&&u<2.55){
   const margin=(innerWidth-box.w)/(2*box.w)
   const clear=u<2.09?ramp(u,1.78,2.09):1-ramp(u,2.09,2.55)
   x+=Math.min(.026,.006+margin*.22)*clear
   s*=1-(margin<.058?.32:.16)*clear
 }
 const crop=box.start.left+box.start.width
 const visibility=ramp(u,.04,.46)*(1-ramp(u,5.7,6.11))
 if(!visibility){show(curtain,0);return}
 const tick=reduce?0:(now-started)*.001
 const openness=.14+.86*ramp(Math.abs(u-1.15),0,.135)
 drawAssistant(avatarInk,tick,gazeAt(u),openness,false,u*.32+.08*Math.sin(tick*.77))
 const size=s*box.w
 const cx=box.x+x*box.w,cy=box.y+y*box.h
 assistant.style.transform='translate3d('+cx+'px,'+cy+'px,0) translate(-50%,-50%) rotate('+angle+'deg) scale('+(size/208)+')'
 curtain.style.clipPath=u<2.09?'inset(0 0 0 '+crop+'px)':'none'
 show(curtain,visibility)
}
let roomIndex=-1
// On-stage controls are drawn in a separate fixed-resolution pass directly
// over the auditorium. The chapter transition removes the entire HUD.
const controlFilm=el('castControls'),boxControls=controlFilm.getContext('2d')
let castKey=''
function stageClock(at){
 return at<stageOpen?3.55*clamp((at-launchTime)/(stageOpen-launchTime)):3.55+36.35*clamp((at-stageOpen)/(11.9-stageOpen))
}
function onStageControls(at){
 const a=ramp(at,8.79,9.12)*(1-ramp(at,11.73,11.928))
 show(controlFilm,a)
 if(a===0)return
 const w=innerWidth,h=innerHeight
 const step=stageClock(at)
 const page=step<10.30?1:step<21.82?2:step<32.14?3:4
 const tag=[page,w,h,english].join(',')
 if(tag===castKey)return
 castKey=tag
 const g=boxControls,scale=Math.min(Math.max(devicePixelRatio,1.5),2),k=Math.min(1.22,Math.max(.62,w/1190),h/660)
 controlFilm.width=Math.round(w*scale);controlFilm.height=Math.round(h*scale)
 g.setTransform(scale,0,0,scale,0,0)
 const mobile=w/h<.78
 const y=mobile?h-.108*h:h-Math.max(24,37*k)
 g.translate(w*.5,y);g.scale(k,k)
 const dark=(x,y,w,h)=>rectPaint(g,x,y,w,h,h/2,'#19151fbd','#f6e7ff3c',.95)
 dark(-142,-20,284,40)
 label(g,'‹',-122,0,26,430,'white','center')
 label(g,page+' / 4',-82,0,13,550,'white','center')
 label(g,'›',-41,0,26,430,'white','center')
 g.fillStyle='#ffffff54';g.fillRect(-23,-9,.8,18)
 symbol(g,'screen',-3,0,17)
 label(g,english?'Screen':'选幕',12,0,12.6,540)
 symbol(g,'sliders',78,0,17)
 circlePaint(g,119,0,16,'#ffffff24')
 symbol(g,'drama',119,0,20)
 if(!mobile){
  const x=w/(2*k)-149
  dark(x,-20,131,40)
  symbol(g,'full',x+24,0,19)
  symbol(g,'note',x+65,0,19)
  symbol(g,'play',x+105,0,19)
 }
}

const passage={scale:1,x:0,y:0,dx:0,dy:0,dz:0,stamp:-1000,amount:0}
function moveToStage(ms,step,x,y,z){
 const p=passage
 const dt=(ms-p.stamp)/1000
 const live=!reduce&&step>0&&step<1&&dt>0&&dt<.15
 const portion=live?Math.min(2,.046/Math.max(dt,.008)):0
 const blend=live?1-Math.exp(-dt*26):1
 p.dx=mix(p.dx,Math.max(-.048,Math.min(.048,(x-p.x)*portion)),blend)
 p.dy=mix(p.dy,Math.max(-.048,Math.min(.048,(y-p.y)*portion)),blend)
 p.dz=mix(p.dz,Math.max(-.111,Math.min(.111,(z-p.scale)*portion/z)),blend)
 p.x=x;p.y=y;p.scale=z;p.stamp=ms
 const envelope=Math.sin(Math.PI*step)
 p.amount=live?Math.min(1,15*Math.hypot(p.dx,p.dy,p.dz))*envelope:0
 if(p.amount<.002)p.amount=0
}
function paintStage(now,at,box,touring=false){
 const step=reduce?1:ramp(at,launchTime,stageOpen)
 const elapsed=stageClock(at)
 const channel=elapsed<10.30?0:elapsed<21.82?1:elapsed<32.14?2:3

 const rigIn=ramp(step,.048,.406)
 theatre.style.opacity=String(rigIn)

 const {start,dest}=box
 const width=mix(start.width,dest.width,step)
 const left=mix(start.left,dest.left,step),top=mix(start.top,dest.top,step)
 // Project the whole auditorium from the same corners as the slide, so
 // that the surrounding frame never slides independently of the artwork.
 const mag=width/dest.width
 if(!touring)moveToStage(now,step,(left+width*.5)/innerWidth,1-(top+width*.28125)/innerHeight,mag)
 theatre.style.transform='none'
 projection.style.transform='translate3d('+left+'px,'+top+'px,0) scale('+(width/1600)+')'
 show(projection,1)
 const progress=.91+.09*ramp(elapsed,2.8,6.2)+ramp(elapsed,10.24,15.80)+ramp(elapsed,21.72,27.55)+ramp(elapsed,32.05,37.15)
 const ok=riverAt(progress,now,projection)
 const key=english+'-'+elapsed.toFixed(4)
 if(!ok||roomIndex!==key){
   resultArt.clearRect(0,0,1600,900)
   if(!ok)slideImage(resultArt,channel,0,0,1600,900)
   else for(let i=0;i<4;i++){
    const transitions=[10.30,21.82,32.14],half=[.90,.90,1.10]
    const incoming=i===0?1:ramp(elapsed,transitions[i-1]-.09*half[i-1],transitions[i-1]+half[i-1])
    const outgoing=i===3?1:1-ramp(elapsed,transitions[i]-.92*half[i],transitions[i]+.14*half[i])
    const alpha=incoming*outgoing
    if(alpha>0)resultTitle(resultArt,i,alpha)
   }
   roomIndex=key
 }
 if(!touring){
   const visible=renderSpace(0,now,channel)
   sceneView.hidden=!visible
   if(visible){
     show(theatre,0)
     sceneView.style.opacity=String(rigIn)
     sceneView.style.transform='none'
   }

 }
}
function renderReel(at,now){

 warmScene(at)
 onStageControls(at)
 if(at<.04||at>=featureAt+3.7){
  surfaceUI.hidden=true;show(glassPane,0);show(inkPane,0);sceneView.hidden=true;currentUI=''
  cutIndex=-1;show(reel,0);show(curtain,0);show(projection,0);reel.inert=true
  return
 }
 const i=cutAt(at),[key,begin,finish,duration]=watch[i]
 const box=shotBounds,fraction=clamp((at-begin)/(finish-begin))
 const first=i===0&&at<handoff
 const changed=i!==cutIndex
 if(changed||cutLang!==document.documentElement.lang){
  cutIndex=i;reel.dataset.clip=i;cutLang=document.documentElement.lang
  const label=cuts[i][english?5:4]

  el('reelTitle').textContent=label
  el('reelLine').textContent=cuts[i][english?7:6]
  playScene.lastElementChild.textContent=english?'Play demo':'播放演示'
  surfaceUI.setAttribute('aria-label',label)
 }
 const alpha=ramp(at,.13,1.89)*(1-ramp(at,featureAt+1.45,featureAt+3.56))
 show(reel,alpha);reel.inert=alpha<.5||at>=featureAt
 reel.style.pointerEvents=reel.inert?'none':'auto'
 screenBay.style.aspectRatio=String(box.aspect)
 cueLabel.style.opacity=String(ramp(at,1.59,2.15)*(1-ramp(at,17.94,18.63)))
 if(i===0)flyAssistant(at,box,now)
 else show(curtain,0)
 const room=i===3
 reel.classList.toggle('immersive',i>=3)
 if(i<3||i>4)sceneView.style.transform=''
 if(i===5&&innerWidth/innerHeight<.78)cueLabel.style.opacity=String(1-ramp(at,15.89,16.12))
 if(room)paintStage(now,at,box)
 else{show(theatre,0);show(projection,0)}
 const onStage=i>=3
 screenBay.classList.toggle('roomMedia',i>=4)
 if(onStage){
  screenBay.style.setProperty('--rig-width',box.sw+'px')
  screenBay.style.setProperty('--rig-height',box.sh+'px')
 }

 if(changed){currentUI='';surfaceUI.style.opacity='1'}
 if(at<2.97||at>=8.44){show(glassPane,0);show(inkPane,0)}
 if(i!==4&&i!==3){sceneView.hidden=true;surfaceUI.style.opacity='1'}
 if(i<=2||i===3&&at<launchTime+.43){
   if(at<6.30){
     sizeUI(1720,920)
     if(at>=3.91&&at<=5.89)texture((now-started)*.001)
     else notebookUI(at,now)
   }else if(i===2)drawBuild(at,now,box)
   else if(at<launchTime+.31){
     sizeUI(1720,920);editorChrome(drawUI,at,now)
     drawUI.save();drawUI.globalAlpha=1-ramp(at,launchTime,launchTime+.195)
     for(let k=0;k<4;k++){
       const y=124+92*k
       bezel(drawUI,395,y,120,68,7,()=>slideImage(drawUI,k,395,y,120,68))
       label(drawUI,'0'+(k+1),374,y+5,8.9);label(drawUI,(english?slideNamesEN:slideNames)[k],395,y+79,7.4)
     }
     drawUI.restore()
     slideImage(drawUI,0,581,112,731,411)
   }
   mountMachine(at,box,now)
 }else{
   screenBay.classList.remove('usingDevice')
   show(machine,0);show(el('standbyBook'),0);show(mist,0);machine.style.filter='';machine.style.transform=''
   if(i===4)tour(at,now)
   else if(i===5)viewNotes(at,now)
   else surfaceUI.hidden=true
 }

}
const chapters=[[0,'开场'],[1.91,'画布'],[3.8,'智能补全'],[6,'AI 创作'],[8.6,'舞台'],[11.9,'观众席'],[14.6,'演讲者'],[19,'AI 生成示例'],[37.47,'交互图表'],[53.76,'创意中心'],[70.28,'素材来源'],[80.28,'作者与许可'],[91.3,'SDK'],[102.6,'MCP'],[114.6,'下载'],[122.95,'创作故事'],[134.55,'项目与合作']]
const bookmarks=[0,2.25,4.42,6.88,9.35,12.7,15.7,23.25,41.5,57.87,75.75,85.86,93.78,108.45,118,125.15,138.8]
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
// The first chapter uses one continuous timeline across the six live scenes.
// Interpolate in scroll distance. Each authored cue has enough vertical room.
const stops=[[0,0],[peekTime,5.6],[handoff,15.6],[3.8,21.3],[6,31],[launchTime,41],[stageOpen,46],[11.9,57],[14.6,71],[18,83]]
function mapStops(value,k){
 for(let i=1;i<stops.length;i++){
  const a=stops[i-1],b=stops[i]
  if(value<=b[k])return mix(a[1-k],b[1-k],clamp((value-a[k])/(b[k]-a[k])))
 }
 return value+stops.at(-1)[1-k]-stops.at(-1)[k]
}
const stretch=v=>mapStops(v,0),unbend=v=>mapStops(v,1)
const baseFraction=at=>stretch(positionOf(at))/stretch(positionOf(end))
const baseFromScroll=f=>timeOf(unbend(f*stretch(positionOf(end))))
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

const duration=()=>document.documentElement.scrollHeight-heightOnScroll
let heightOnScroll=innerHeight,widthOnScroll=innerWidth
function retainFrame(){
 if(!reading||!studioBoot.started)return
 if(widthOnScroll===innerWidth&&Math.abs(innerHeight-heightOnScroll)<165&&matchMedia('(pointer:coarse)').matches){
   invalidate()
   return
 }
 widthOnScroll=innerWidth
 contact=null
 sizeStory()
 heightOnScroll=innerHeight
 const progress=auto?t:goal
 writePosition(progress)
 invalidate()
}
function jump(n){
 resetSnap()
 auto=false
 editPoint=null;demoStop=Infinity
 goal=t=n;writePosition(n);studioEffects.seek()
 if(n===0){started=performance.now();first=true}
 else first=false
 invalidate();if(!document.hidden)render(performance.now())
}
const works=[["Lightfall", "David Haz", "https://reactbits.dev/backgrounds/lightfall"], ["Depth Carousel", "David Haz", "https://reactbits.dev/components/depth-carousel"], ["Dark Veil", "David Haz", "https://reactbits.dev/backgrounds/dark-veil"], ["Grid Motion", "David Haz", "https://reactbits.dev/backgrounds/grid-motion"], ["Strands", "David Haz", "https://reactbits.dev/animations/strands"], ["Gradient Blinds", "David Haz", "https://reactbits.dev/backgrounds/gradient-blinds"], ["Dome Gallery", "David Haz", "https://reactbits.dev/components/dome-gallery"], ["Floating Lines", "David Haz", "https://reactbits.dev/backgrounds/floating-lines"], ["Circular Gallery", "David Haz", "https://reactbits.dev/components/circular-gallery"], ["Light Tunnel", "David Haz", "https://reactbits.dev/backgrounds/light-tunnel"], ["Infinite Menu", "David Haz", "https://reactbits.dev/components/infinite-menu"], ["Hyperspeed", "David Haz", "https://reactbits.dev/backgrounds/hyperspeed"], ["Silk", "David Haz", "https://reactbits.dev/backgrounds/silk"], ["Iridescence", "David Haz", "https://reactbits.dev/backgrounds/iridescence"], ["Card Swap", "David Haz", "https://reactbits.dev/components/card-swap"], ["Liquid Ether", "David Haz", "https://reactbits.dev/backgrounds/liquid-ether"], ["Accordion Gallery", "David Haz", "https://reactbits.dev/components/accordion-gallery"], ["Orb", "David Haz", "https://reactbits.dev/backgrounds/orb"], ["Bounce Cards", "David Haz", "https://reactbits.dev/components/bounce-cards"], ["Ghost Fibers", "David Haz", "https://reactbits.dev/backgrounds/ghost-fibers"], ["Masonry", "David Haz", "https://reactbits.dev/components/masonry"], ["Color Bends", "David Haz", "https://reactbits.dev/backgrounds/color-bends"], ["Flex Carousel", "David Haz", "https://reactbits.dev/components/flex-carousel"], ["Aurora", "David Haz", "https://reactbits.dev/backgrounds/aurora"], ["Stack", "David Haz", "https://reactbits.dev/components/stack"]]
let picked=12, weave, lastSection="", lastAtlas=-1, lastLayout='', weaveFailed=false
const poster=new Image()
poster.addEventListener('load',async()=>{
 try{await poster.decode()}catch{if(!poster.complete||!poster.naturalWidth)return}
 texturesReady.add(poster);lastSection='';invalidate()
})
// A single decode feeds every visible preview, including the source and
// credit pages. The grid and chart morph sample the same static atlas.
// Present the 25 previews with one upload and one draw. Hit targets stay in
// the DOM so keyboard navigation, local labels and attribution links survive.
const mosaicCanvas=el('mosaicScreen')
let gridProgram
function tileProgram(){
 const gl=mosaicCanvas.getContext('webgl',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true})
 if(!gl)return null
 const prog=gl.createProgram()
 function shader(type,s){
  const sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(prog,sh)
 }
 shader(gl.VERTEX_SHADER,`attribute vec2 a,b,c,d,e;
 varying vec2 q,origin,size,factors;
 void main(){gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);q=b;origin=c;size=d;factors=e;}`)
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 uniform sampler2D atlas;uniform float radius;
 ${artGLSL}
 varying vec2 q,origin,size,factors;
 void main(){
  vec2 xy=q-.5;
  float aspect=size.x/size.y*.5625;
  vec2 crop=min(vec2(aspect,1./aspect),vec2(1.));
  vec2 tex=.5+xy*crop*.992/factors.y;
  vec2 box=(abs(xy)-.5)*size+radius;
  float sd=length(max(box,0.))+min(0.,max(box.x,box.y))-radius;
  float alpha=(1.-smoothstep(-.8,.4,sd))*factors.x;
  gl_FragColor=vec4(artworkCell(atlas,origin,tex)*alpha,alpha);
 }`)
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Grid shader')
 gl.useProgram(prog)
 const vbo=gl.createBuffer(),data=new Float32Array(25*6*10)
 gl.bindBuffer(gl.ARRAY_BUFFER,vbo)
 gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW)
 for(const [j,name] of ['a','b','c','d','e'].entries()){
  const k=gl.getAttribLocation(prog,name)
  gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,2,gl.FLOAT,false,40,j*8)
 }
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const name of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,name,gl.CLAMP_TO_EDGE)
 for(const name of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,name,gl.LINEAR)
 const radii=gl.getUniformLocation(prog,'radius'),artTime=gl.getUniformLocation(prog,'artClock')
 const triangle=[[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]]
 let shown=-1
 return (src,stamp)=>{
  const w=innerWidth,h=innerHeight,scale=Math.min(devicePixelRatio,1.7,Math.sqrt(1750000/(w*h)))
  const W=Math.round(w*scale),H=Math.round(h*scale)
  if(W!==mosaicCanvas.width||H!==mosaicCanvas.height){
   mosaicCanvas.width=W;mosaicCanvas.height=H
   gl.viewport(0,0,W,H);gl.uniform1f(radii,Math.max(6,Math.min(16,w*.01)))
  }
  gl.uniform1f(artTime,stamp)
  if(src!==shown){
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)
   shown=src
  }
  let k=0
  for(let i=0;i<cards.length;i++){
   const card=cards[i],r=card.bounds
   if(!card.paint||!r)continue
   card.over=mix(card.over||1,card.hot?1.06:1,.155)
   for(const [u,v]of triangle){
    data[k++]=(r.x+u*r.w)/w;data[k++]=(r.y+v*r.h)/h
    data[k++]=u;data[k++]=v;data[k++]=i%5;data[k++]=Math.floor(i/5)
    data[k++]=r.w;data[k++]=r.h;data[k++]=r.alpha;data[k++]=card.over
   }
  }
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
  if(k){gl.bufferSubData(gl.ARRAY_BUFFER,0,data.subarray(0,k));gl.drawArrays(gl.TRIANGLES,0,k/10)}
 }
}
mosaicCanvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();gridProgram=null;lastAtlas=-1;el('gallery').classList.remove('unified');invalidate()
})
mosaicCanvas.addEventListener('webglcontextrestored',()=>{gridProgram=undefined;invalidate()})

// One immutable texture, shared between the gallery and chart materials.
// Use the same local coordinates on both sides of the morph.
const artGLSL=`
uniform float artClock;
vec3 artworkCell(sampler2D pic,vec2 cell,vec2 uv){
  float i=floor(cell.x+5.*cell.y+.5);
  float t=artClock*.86+i*.37;
  vec2 p=uv-.5;
  float phi=atan(p.y,p.x+.000001);
  float r=length(p);
  float k=1.;
  vec3 bloom=vec3(0.);
  if(i==0.||i==9.||i==11.){
    // Trails, light tunnel and hyperspeed.
    vec2 o=i==11.?vec2(0.,-.16):vec2(0.);
    vec2 v=p-o;
    float depth=length(v);
    p=o+v*(.82+.055*sin(7.*depth-2.*t));
    k=.92+.28*sin(depth*31.-t*5.+sin(phi*13.));
    if(i==11.)p.x+=.062*sin(t*.8+uv.y*2.)*uv.y;
    if(i==0.)p.y+=.05*sin(p.x*8.+t*2.);
  }else if(i==1.||i==14.||i==18.||i==24.){
    float a=.088*sin(t*1.32);
    p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
    p*=.89+.07*sin(1.64*t+.8);
    p.y+=.028*cos(t*1.64);
    p.x+=.022*sin(t*1.2);
  }else if(i==3.||i==6.||i==8.||i==10.||i==16.||i==20.||i==22.){
    p*=.83;
    if(i==3.||i==20.)p.y+=.076*sin(floor((p.x+.5)*4.)*2.+t);
    else if(i==16.)p.x+=.069*sin(t+uv.x*4.1);
    else{
      p.x+=.079*sin(t*.82)*(1.-p.y*p.y);
      p.y+=.044*sin(t+.6)*cos(6.*p.x);
    }
  }else if(i==17.||i==4.){
    p*=.96+.026*sin(t*1.7+phi*2.);
    float a=sin(t)*.19;
    p=mat2(cos(a),sin(a),-sin(a),cos(a))*vec2(p.x*1.778,p.y);
    p.x/=1.778;
    k=1.+.23*cos(phi*3.-t*2.);
  }else if(i==5.){
    p.x=.91*p.x+.038*sin(t);
    k=.86+.39*cos(uv.x*10.-t*2.);
  }else{
    vec2 d=p;
    if(i==7.||i==19.){
      p.y=.80*d.y+.085*sin(9.*d.x+1.33*t)+.02*sin(19.*d.x-t*2.);
      p.x=d.x*.86+.05*sin(t*.9);
      k=1.08+.19*sin(d.x*8.-t*2.);
    }else if(i==12.){
      p=.76*d+vec2(.06*sin(t*.83+5.*d.y),.07*cos(t*.7+3.*d.x)+.035*sin(t+5.*d.y));
      k=.99+.14*sin(t*1.3+6.*d.x+7.*d.y);
    }else if(i==23.){
      p.y=.8*d.y+.08*cos(5.*d.x+t)+.04*sin(t*1.6-6.*d.x);
      p.x=.81*d.x+.07*cos(t*.87);
    }else{
      p=.76*d+.077*sin(d.yx*4.3+vec2(t,-t)*.91)+.03*sin(d.xy*7.1-t*1.8);
      k=1.+.14*cos(5.*d.x-t);
    }
  }
  vec2 st=.5+p;
  st=1.-abs(1.-abs(st));
  vec3 c=texture2D(pic,(cell+clamp(st,.004,.996))*.2).rgb;
  return c*k+bloom;
}`
let feeding=false
function feedAtlas(live){feeding=!!live&&!document.hidden&&!reduce}
function galleryClock(){return reduce?0:performance.now()*.001}
function paintAtlas(showWall,showSources,showCredit,mask){
 if(!imageReady(poster))return
 if(showWall&&!showCredit&&!showSources&&t<featureAt+meltStart)return
 const frame=galleryClock()
 const unify=showWall>0&&t>=featureAt+meltEnd
 if(unify&&gridProgram===undefined){
  try{gridProgram=tileProgram()}catch(error){console.warn(error.message);gridProgram=null}
 }
 if(unify&&gridProgram){
  gridProgram(poster,frame)
  el('gallery').classList.add('unified')
  if(!showSources&&!showCredit){lastSection='';lastAtlas=frame;return}
 }else el('gallery').classList.remove('unified')
 const key=mask+':'+Number(!!showSources)+':'+(showCredit?picked:-1)
 if(lastSection===key&&frame===lastAtlas)return
 const w=poster.naturalWidth/5,h=poster.naturalHeight/5
 function draw(ctx,i){
  const phase=frame*.78+i*.37,amt=.862+.051*Math.sin(phase)
  const x=i%5+.5+.034*Math.sin(phase*1.22),y=Math.floor(i/5)+.5+.029*Math.cos(phase)
  ctx.drawImage(poster,(x-amt*.5)*w,(y-amt*.5)*h,w*amt,h*amt,0,0,ctx.canvas.width,ctx.canvas.height)
 }
 if(showWall&&!(unify&&gridProgram))cards.forEach((card,i)=>{if(card.paint&&!card.photo.style.visibility)draw(card.ctx,i)})
 if(showSources)motionFrames.forEach((ctx,i)=>draw(ctx,stackOrder[i]))
 if(showCredit)draw(detail.getContext('2d',{alpha:false}),picked)
 lastSection=key;lastAtlas=frame
}

const fullMark=studioBoot.assets.icon
const lazyQueue=new Set()
function useScript(path){
 if(lazyQueue.has(path))return
 lazyQueue.add(path)
 const script=document.createElement('script')
 script.async=false;script.src=path
 script.onload=invalidate
 script.onerror=()=>{lazyQueue.delete(path)}
 document.head.append(script)
}
let assetPhase=0
function upcomingAssets(sec){
 if(sec>3&&sec<38.3&&typeof chartMap==='undefined')useScript('media/regions.js')
 if(sec>17&&sec<74.6&&!poster.getAttribute('src'))poster.src='media/wall.jpg'

 if(sec>35&&sec<64.6&&!(assetPhase&1)){
   assetPhase|=1
   for(const img of document.querySelectorAll('#photoStack [data-asset]'))img.src=img.dataset.asset
 }
 if(sec>59&&sec<86&&!(assetPhase&2)){
   assetPhase|=2
   const icon=document.querySelector('#sdk [data-asset]')
   if(icon)icon.src=icon.dataset.asset
   useScript('media/weave.js')
   useScript('weave-player.js?v=60')
 }
}
const grid=el('tiles'),feature=el('feature'),detail=el('detailArt')
const cards=works.map(([title,creator,url],index)=>{
 const b=document.createElement('button'),photo=document.createElement('canvas'),desc=document.createElement('span')
 photo.width=economical?320:448;photo.height=economical?180:252;photo.ariaHidden='true'
 b.onpointerenter=()=>{cards[index].hot=true}
 b.onpointerleave=()=>{cards[index].hot=false}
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
 el('source').setAttribute('aria-label',english?'View '+name+' on React Bits':'在 React Bits 查看 '+name+' 的原作')
 lastAtlas=-1
}
function toWall(){
 pick(12)
 jump(68.28)
}
el('explore').onclick=()=>scrollClosing(68.28)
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
 el('photoStack').setAttribute('aria-label',tr(photo.alt)+(english?' · Next photo':'，翻看下一张照片'))
}
function chooseMotion(i){
 motionIndex=i%stackOrder.length
 const [name,author,url]=works[stackOrder[motionIndex]]
 positionStack(Array.from(el('motionStack').children),motionIndex)
 el('motionLink').href=url
 el('motionLink').setAttribute('aria-label',author+' · '+name+(english?' original':' 原作'))
 el('motionStack').setAttribute('aria-label',name+(english?' · Next gallery':'，切换相册动效'))
}
el('photoStack').onclick=el('cyclePhoto').onclick=()=>{stop();choosePhoto(photoIndex+1)}
el('motionStack').onclick=el('cycleMotion').onclick=()=>{stop();chooseMotion(motionIndex+1)}
el('dayNight').addEventListener('change',()=>{stop();origins.classList.toggle('night',el('dayNight').checked)})
el('seeCreator').onclick=()=>{pick(12);jump(86);studioEffects.sound('select',-25,1.05)}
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
 warmth.setAttribute('aria-valuetext',(english?'Warmth ':'光色冷暖 ')+n+'%')
 woven.style.setProperty('--tone',n/100)
 downloadWeave.href=n===57?'media/LuminousWeave.sldasset':'media/tones/'+n+'.sldasset'
 downloadWeave.download=(english?'Luminous Weave · Warmth ':'流光织幕 · 冷暖 ')+n+'.sldasset'
 downloadWeave.title=(english?'Download this effect · ':'下载当前光色 · ')+n+'%'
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
 clearGlide()
 writePosition(t)
})
for(const event of ['pointerup','pointercancel','blur'])warmth.addEventListener(event,()=>{draggingColor=false})
warmth.addEventListener('lostpointercapture',()=>{draggingColor=false})
warmth.addEventListener('input',editColor)
warmth.addEventListener('change',()=>studioEffects.sound('select',-25,1.05))
el('resetColor').onclick=()=>{
 warmth.value=String(Math.round((typeof weaveAsset!=="undefined"?weaveAsset.settings.warmth:.57)*100))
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
 if(fade<=0){
  card.paint=false
  if(!b.hidden)b.hidden=true
  return
 }
 const x=i%5,y=Math.floor(i/5),entry=sec<meltEnd
 const unfold=entry?materialAt(sec,x,y):1
 const locked=entry?ramp(sec,dockStart+.45,dockEnd):1
 const stamp=locked*(1-unfold)
 const onscreen=fade>0&&locked>0&&box.x+box.width>0&&box.y+box.height>0&&box.x<innerWidth&&box.y<innerHeight
 card.paint=onscreen&&unfold>0
 if(!onscreen){if(!b.hidden)b.hidden=true;return}
 if(b.hidden)b.hidden=false
 b.style.setProperty('--stamp',stamp)
 if(card.prevW!==box.width||card.prevH!==box.height){
   b.style.width=box.width+'px';b.style.height=box.height+'px'
   card.prevW=box.width;card.prevH=box.height
 }
 const travel=-touch*.27
 const dx=box.x+(box.cx-mid.cx)*travel,dy=box.y+(box.cy-mid.cy)*travel
 const scale=(1-.29*touch)*(.88+.12*locked)
 card.bounds={x:dx+box.width*(1-scale)/2,y:dy+box.height*(1-scale)/2,w:box.width*scale,h:box.height*scale,alpha:fade*locked}
 b.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')'
 b.style.opacity=fade*locked
 const disabled=fade<.72||unfold<1||entry
 if(b.inert!==disabled)b.inert=disabled
 if(entry&&unfold<1){
   // The glass pass draws the same artwork inside the liquid edge. When
   // WebGL is unavailable, let the actual artwork expand in its own tile.
   const cut=glassPlots?.composites&&unfold<.998?50:50*(1-unfold)
   if(cut===50){if(photo.style.visibility!=='hidden')photo.style.visibility='hidden'}
   else {photo.style.visibility='';photo.style.clipPath='inset('+cut+'% round '+(28*(1-unfold))+'%)'}
 }else{
  if(photo.style.clipPath)photo.style.clipPath=''
  if(photo.style.visibility)photo.style.visibility=''
 }
}

function exhibits(now,iw,ih){
 const sec=t-featureAt
 const surface=el('gallery')
 surface.style.setProperty('--beforeArt',1-ramp(sec,meltStart,meltEnd))

 const showWall=Number(sec>=dockStart)*(1-ramp(t,70.32,72.68))
 const showSources=ramp(t,69.92,72.43)*(1-ramp(t,79.72,82.08))
 const showCredit=ramp(t,80.15,82.35)*(1-ramp(t,89.78,92.14))
 const showSDK=ramp(t,91.04,93.66)*(1-ramp(t,100.9,103.05))
 if(!showWall&&!showSources&&!showCredit&&feeding)feedAtlas(false)
 showOrigins(showSources)
 if(!showSDK){editPoint=null;draggingColor=false}
 const isSmall=iw/ih<.89
 show(surface,showWall,sec<meltEnd)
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
   const labelCount=density*density+(english?' assets':' 件素材')
   if(el('wallCount').textContent!==labelCount)el('wallCount').textContent=labelCount
   const key=[t.toFixed(4),iw,ih,picked].join(':')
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
  const shownCells=showWall?cards.reduce((n,c,i)=>c.paint&&!c.photo.style.visibility?n|(1<<i):n,0):0
  const drawDetail=showCredit>0
  feedAtlas(shownCells||showSources||drawDetail||sec>meltStart&&sec<meltEnd)
  paintAtlas(showWall,showSources,drawDetail,shownCells)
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
 if(showSDK>0&&typeof makeWeave==="function"&&typeof weaveAsset!=="undefined"){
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

function stop(){
 if(auto){invalidate();pauseReel()}
 demoStop=Infinity;auto=false
}
function toggle(){
 resetSnap()
 if(auto){stop();studioEffects.pause();writePosition(t);return}
 if(t>=end-.1)jump(0)
 auto=true;invalidate()
}
play.onclick=toggle;home.onclick=el('again').onclick=()=>jump(0)
function scrollClosing(at){
 resetSnap()
 stop()
 if(reduce){jump(at);return}
 depart(at,at===68.28?1570:1280)
}
el('get').onclick=()=>t>storyStop?jump(storyStart-1.65):t>119.65?scrollClosing(118):jump(118)
// One uninterrupted river, with one short passage visible at a time.
// Position, typography and daylight use the same reversible scroll clock.
const story=el('studioStory'),storyPaint=el('storyRiver').getContext('2d')
const storyStart=end-19.15,storyStop=end-13.65,storyFinish=end-7.15
const linesOfStory=Array.from(el('verses').children)
const firstWork=linesOfStory.indexOf(el('creatorTitle'))+1
const readingTimes=[0]
for(const line of linesOfStory){
 const count=Array.from(line.textContent).length
 readingTimes.push(readingTimes.at(-1)+Math.max(4.3,1.55+count/7.1))
}
const reportBeat=linesOfStory.findIndex(line=>line.textContent.startsWith('如果能直接把报告'))
const readTime=readingTimes.at(-1)
function storyBeat(index){
 return storyStop+6.5*(readingTimes[index]+readingTimes[index+1])/(2*readTime)
}
el('moreStudio').onclick=()=>{resetSnap();pinStory(0)}
el('visitCommunity').onclick=()=>{resetSnap();pinStory(storyCount)}
let lastStoryPaint=-1,paintedSun=-1
function sizeStory(){
 const ih=innerHeight,prelude=Math.round(32.9*ih*baseFraction(storyStart))
 const top=prelude+ih
 const bottom=top+Math.round(ih*readTime*.077),last=bottom+ih
 reading={prelude,top,bottom,last,ih,rate:6.5/readTime}
 document.body.style.height=(last+ih)+'px'
 for(const [tag,id] of [['creators','creatorTitle'],['free','freeTitle'],['question','coreQuestion']])anchors[tag]=storyBeat(linesOfStory.indexOf(el(id)))
 for(const [i,name] of ['openworks','interaction','shared','binding','signature','respect'].entries())anchors[name]=storyBeat(firstWork+i)
 for(const [i,name] of ['inspiration','free','replicate','ecosystem','diffusion','people','studioidea','personal','welcome'].entries())anchors[name]=storyBeat(firstWork+6+i)
 for(let v=0;v<linesOfStory.length;v++)anchors['line'+(v+1)]=storyBeat(v)
 anchors.storynight=storyBeat(linesOfStory.length-1)
 anchors.storyline=storyBeat(1)
 anchors.report=storyBeat(reportBeat)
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
  passageDuration=auto?1080:now-entered<380?195:350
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
  const textAt=(!auto&&goal>=storyStop&&goal<=storyFinish&&storyLock===goal)?clamp((goal-storyStop)/6.5):progress
  linesAt(textAt*readTime,lift,exit,now)
  if(front>=firstWork-2&&front<=firstWork+5&&typeof window.drawOriginStory!=='function')useScript('origin-story.js?v=fx-1')
  if(typeof window.drawOriginStory==='function')window.drawOriginStory(now,front-firstWork)
  if(typeof window.storyAfterCredits!=='function')useScript('story-finale.js?v=3')
  if(typeof window.storyAfterCredits==='function')window.storyAfterCredits(now,front,exit,lift)
  // Stretch the last amber light across the author and attribution chapters.
  const sun=frames(progress,[[0,.06],[.32,.93],[.63,1.91],[.84,2.98],[1,3.98]])[0]
  if(!reduce||paintedSun!==sun||lastStoryPaint<0){
   riverAt(sun,now,story)
   lastStoryPaint=now;paintedSun=sun
  }
  story.style.setProperty('--dusk',moon)
 }
 if(!live&&el('storySpark'))el('storySpark').hidden=true
 if(!live&&!el('makingCredit').hidden)el('makingCredit').hidden=true
 const community=el('community')
 show(community,ramp(exit,.02,.98))
 community.style.transform='translate3d(0,'+(reduce?0:14*(1-moon))+'%,0)'
 community.inert=exit<.65
}

// Each pair is a resting position on the existing artwork clock and the
// duration of the move into it. A wheel/touch distance is never a timecode.
const storyCount=linesOfStory.length
// Instrumental music and non-vocal effects share the scene clock.
// Audio loading is independent of the visual boot and progress bar.
function createStudioEffects(){
 const button=el('sound'),Context=window.AudioContext||window.webkitAudioContext
 const clips={
 "light": [0.125,4.42],
 "fly": [4.67,0.83],
 "land": [5.625,0.57],
 "tap": [6.32,0.33],
 "select": [6.775,0.42],
 "note": [7.32,0.31],
 "space": [7.755,3.53],
 "sweep": [11.41,2.87],
 "glint": [14.405,4.14],
 "type": [18.67,0.58],
 "tab": [19.375,0.44],
 "keys": [19.94,3.18],
 "send": [23.245,0.69],
 "river": [24.185,15.0]
}
 // [position, clip, peak in dB, playback rate, pan, cut-off position].
 // A negative rate reverses a transition, never speech or a recording.
 const cues=[
   [.067,'sweep',-22,1.39,-.13,2.46],        // Canvas
   [2.47,'fly',-23,.76,.26,3.04],[2.942,'land',-22,.89,-.17,3.33],
   [3.331,'tap',-23,1,.1],[3.444,'select',-24,1,.1],
   [3.77,'type',-18,.72,-.12,4.12],[4.11,'note',-27,.93,.06],
   [4.58,'tab',-20,.96,-.09,4.79],[4.79,'keys',-18,1.035,.02,5.601],
   [5.626,'send',-17,1,.14],[5.707,'note',-28,1.15,.17],
   [6.031,'sweep',-25,-1.27,-.1,6.51],[6.40,'glint',-26,1.26,-.12,8.4],
   [8.33,'space',-17,.96,0,10.12],        // Stage / aisle / lectern
   [8.77,'light',-25,.92,.10,10.12],
   [11.85,'space',-22,.78,.12,12.73],[12.71,'sweep',-27,.78,-.2,13.815],
   [13.87,'space',-24,-1.08,-.18,14.55],[14.42,'fly',-26,1,.1,14.91],
   [16.08,'tap',-25,.97,.06],[17.37,'select',-24,.89,.15],
   [18.04,'sweep',-22,1.22,-.1,24.5],     // Sample, charts, artwork
   [35.9,'glint',-23,-1.36,.13,43],[42.67,'tap',-26,1.23,.13],
   [49.75,'sweep',-21,1.01,.18,56.8],[59.55,'sweep',-25,-1.25,-.16,69.5],
   [81.05,'select',-25,1.05,.12],[coldAt,'glint',-24,.96,.11,102.2],
   [104.02,'note',-27,.75,.11],[114.27,'light',-24,1.03,-.05,122.1],
   [122.55,'glint',-26,.78,-.12,storyBeat(1)],
   [storyFinish+.08,'glint',-26,.90,.1]
 ]
 // Use the line actually displayed. Manual snapping can change the active
 // line ahead of the river clock, and the reading time varies by paragraph.
 const verses=new Map([
   [3,['tap',-25,1.12]],[7,['sweep',-24,1.06]],[10,['glint',-26,-1.29]],
   [16,['glint',-29,1.07]],[firstWork,['sweep',-22,.81]],
   [firstWork+3,['glint',-26,.84]],[firstWork+5,['sweep',-26,-1.37]],
   [firstWork+7,['land',-27,.78]],[firstWork+10,['glint',-24,1.21]],
   [firstWork+13,['fly',-26,.74]],[firstWork+14,['light',-22,1.055]]
 ])
 let ctx,buffer,loading,on=false,failed=false,revision=0,hold=false
 let last=t,line=-1,creditTime=0,lamp=0,water=null
 const reversed=new Map(),voices=new Set()
 // The two instrumental cues are cut into five sections, each with a
 // non-repeating lead-in and a pre-mixed loop. The loop follows audio time
 // while the choice of section follows the scene, never scroll velocity.
 const loops={"studio": [10.0, 35.7], "stage": [5.16, 48.74], "gallery": [5.4, 52.7], "story": [8.05, 60.45], "credits": [5.7, 50.2]}
 let theme='',music=null,loadingMusic=null,pausedMusic=null
 const scoreNodes=new Set()
 function retire(track,seconds){
   if(!track)return
   const now=ctx.currentTime,g=track.bus.gain
   const level=g.value
   g.cancelScheduledValues(now)
   g.setValueAtTime(level,now)
   g.linearRampToValueAtTime(0,now+seconds)
   track.src.stop(now+seconds+.01)
 }
 function stopScore(seconds,remember=false){
   theme=''
   loadingMusic?.abort()
   loadingMusic=null
   if(!remember)pausedMusic=null
   else if(music){
     const {name,src,origin}=music
     const [a,b]=loops[name],pos=Math.max(0,ctx.currentTime-origin)
     pausedMusic={name,data:src.buffer,offset:pos<b?pos:a+(pos-b)%(b-a)}
   }
   for(const node of scoreNodes)retire(node,seconds)
   music=null
 }
 function playScore(name,data,offset){
   const [a,b]=loops[name],now=ctx.currentTime
   const src=ctx.createBufferSource(),bus=ctx.createGain()
   const track={name,src,bus,origin:now-offset}
   src.buffer=data
   src.loop=true;src.loopStart=a;src.loopEnd=b
   src.connect(bus).connect(ctx.destination)
   src.onended=()=>{
     src.disconnect();bus.disconnect();scoreNodes.delete(track)
     if(!scoreNodes.size&&!on&&!voices.size)ctx.suspend().catch(()=>{})
   }
   const blend=music?1.8:.42
   bus.gain.setValueAtTime(0,now)
   bus.gain.linearRampToValueAtTime(1.42,now+blend)
   retire(music,blend)
   scoreNodes.add(track)
   music=track
   src.start(now,offset)
 }
 async function changeScore(name){
   loadingMusic?.abort()
   loadingMusic=null
   theme=name
   if(music?.name===name){label();return}
   const saved=pausedMusic
   pausedMusic=null
   if(saved?.name===name){playScore(name,saved.data,saved.offset);label();return}
   const request=new AbortController()
   loadingMusic=request;label()
   const timeout=setTimeout(()=>request.abort(),25000)
   try{
     const res=await fetch('media/sound/'+name+'.mp3?v=1',{signal:request.signal})
     if(!res.ok)throw Error('Music unavailable')
     const data=await ctx.decodeAudioData(await res.arrayBuffer())
     if(request!==loadingMusic)return
     if(data.duration<loops[name][1])throw Error('Incomplete music')
     playScore(name,data,0)
   }catch{
     if(request!==loadingMusic)return
     // Keep a working effects track available even on a slow network.
     failed=true
   }finally{
     clearTimeout(timeout)
     if(request===loadingMusic){loadingMusic=null;label()}
   }
 }
 function syncScore(){
   if(!on||!ctx||hold||document.hidden)return
   const name=t<8.33?'studio':t<18.02?'stage':t<storyStart?'gallery':
     t<storyBeat(firstWork-1)?'story':t<storyFinish+.6?'credits':'end'
   if(name===theme)return
   if(name==='end'){stopScore(4.2);theme=name;label();return}
   changeScore(name)
 }

 function label(){
   const name=failed&&!on?(english?'Retry audio':'重试播放'):
     on?(english?'Mute music and sound effects':'关闭配乐和音效'):(english?'Enable music and sound effects':'开启配乐和音效')
   button.title=name
   button.setAttribute('aria-label',name)
   button.setAttribute('aria-pressed',String(on))
   button.setAttribute('aria-busy',String(on&&!!(loading||loadingMusic)))
   button.toggleAttribute('data-waiting',armed)
   button.toggleAttribute('data-error',failed)
 }
 button.hidden=!Context
 function active(){
   return on&&buffer&&!hold&&!document.hidden&&ctx.state==='running'
 }
 function fade(voice,duration=.055){
   if(!voice||!voices.delete(voice))return
   if(water===voice)water=null
   const now=ctx.currentTime,p=voice.output.gain
   const value=p.value
   p.cancelScheduledValues(now)
   p.setValueAtTime(value,now)
   p.linearRampToValueAtTime(0,now+duration)
   voice.src.stop(now+duration+.005)
 }
 function clear(){
   for(const v of voices)fade(v)
 }
 function reverse(name){
   if(!reversed.has(name)){
     const [start,duration]=clips[name],hz=buffer.sampleRate,a=Math.round(start*hz)
     const rev=ctx.createBuffer(buffer.numberOfChannels,Math.round(duration*hz),hz)
     for(let c=0;c<buffer.numberOfChannels;c++){
       rev.getChannelData(c).set(buffer.getChannelData(c).subarray(a,a+rev.length))
       rev.getChannelData(c).reverse()
     }
     reversed.set(name,rev)
   }
   return reversed.get(name)
 }
 function sound(name,db,rate=1,pan=0,until=Infinity){
   if(!active())return
   const [start,duration]=clips[name],loop=name==='river'
   if(!loop){
     for(const v of voices)if(v.name===name)fade(v,.09)
     if(voices.size-(water?1:0)>=3)fade([...voices].find(v=>v!==water))
   }
   const src=ctx.createBufferSource(),output=ctx.createGain(),now=ctx.currentTime
   const level=Math.pow(10,(db+4)/20)/.75
   src.buffer=rate<0?reverse(name):buffer
   src.playbackRate.value=Math.abs(rate)
   src.connect(output)
   if(pan&&ctx.createStereoPanner){
     const stereo=ctx.createStereoPanner()
     stereo.pan.value=pan
     output.connect(stereo).connect(ctx.destination)
   }else output.connect(ctx.destination)
   const v={src,output,name,until}
   voices.add(v)
   src.onended=()=>{
     voices.delete(v);src.disconnect();output.disconnect()
     if(water===v)water=null
     if(!voices.size&&!scoreNodes.size&&!on&&ctx.state==='running')ctx.suspend().catch(()=>{})
   }
   if(loop){
     water=v
     src.loop=true;src.loopStart=start;src.loopEnd=start+duration
     output.gain.setValueAtTime(0,now)
     output.gain.linearRampToValueAtTime(level,now+1.35)
     src.start(now,start)
   }else{
     output.gain.value=level
     src.start(now,rate<0?0:start,duration)
   }
 }
 function river(){
   const db=t>=9.04&&t<11.99?-30:t>=18.38&&t<37.53?-24.5:
     t>=120.9&&t<storyBeat(9)?-24.5:t>=storyBeat(firstWork+9)&&t<storyFinish+.6?-35:0
   if(!db){if(water)fade(water,.65);return}
   if(!water)sound('river',db)
 }
 function sync(L){
   const before=last,prior=line,age=lamp
   last=t;line=front;lamp=L
   if(hold&&(t!==before||auto))hold=false
   syncScore()
   if(!active())return
   const back=t<before-.00001,skip=t-before>(t<18?.40:3.25)
   if(back||skip){
     for(const v of voices)if(v!==water)fade(v)
   }
   river()
   if(back||skip)return
   if(t===0&&!reduce){
     if(age<.05&&L>=.05)sound('light',-16,1,0,.15)
     if(age<3.69&&L>=3.69)sound('glint',-24,1.07,0,1.25)
   }
   if(t===before&&line===prior)return
   for(const v of voices)if(t>=v.until)fade(v,.07)
   // Only the last crossed marker can fire on a dropped frame.
   if(t>before){
     const i=cues.findLastIndex(c=>c[0]<=t)
     if(i>=0&&cues[i][0]>before){
       const [,name,db,rate,pan,until]=cues[i]
       if(until===undefined||t<until)sound(name,db,rate,pan,until)
     }
   }
   if(line!==prior&&line>=0&&t>=storyStart&&t>before){
     for(const v of voices)if(v!==water&&prior>=0)fade(v,.22)
     if(line>prior&&verses.has(line))sound(...verses.get(line))
   }
 }
 // This insert plays on its own media clock, including manual replays.
 function credit(time){
   if(creditTime<.64&&time>=.64&&time<1.05)sound('select',-22,.92,.12)
   creditTime=time
 }
 async function load(){
   const res=await fetch('media/studio-fx.mp3?v=1',{signal:AbortSignal.timeout?.(20000)})
   if(!res.ok)throw Error('Effects unavailable')
   const decoded=await ctx.decodeAudioData(await res.arrayBuffer())
   if(decoded.duration<39.185)throw Error('Incomplete effects')
   return decoded
 }
 // Start when the opening is ready. If autoplay is restricted, keep the
 // context armed and retry resume() inside the first real interaction.
 let armed=false
 const unlockEvents=['pointerdown','pointerup','touchend','keydown','click']
 function arm(value){
   armed=value
   for(const type of unlockEvents){
     if(value)document.addEventListener(type,unlock,{capture:true,passive:true})
     else document.removeEventListener(type,unlock,true)
   }
   label()
 }
 function unlock(event){
   if(!armed||document.hidden||event?.target?.closest?.('#sound'))return
   try{
     if(!ctx){
       ctx=new Context({latencyHint:'interactive'})
       ctx.onstatechange=join
     }
     if(ctx.state==='running')join()
     else ctx.resume().then(join).catch(()=>{if(armed)label()})
   }catch{failed=true;arm(false)}
 }
 function start(){
   if(!Context||on)return
   failed=false
   arm(true)
   unlock()
 }
 async function join(){
   if(!armed||document.hidden||ctx.state!=='running')return
   const id=++revision
   on=true;hold=failed=false
   arm(false)
   syncScore()
   try{
     if(!buffer&&!loading)loading=load().finally(()=>{loading=null})
     buffer=await (buffer||loading)
     if(!on||id!==revision)return
     last=t;line=front;label()
     if(document.hidden)return
     river()
     if(t===0&&!reduce){
       if(lamp<1.7)sound('light',-16,1.12,0,.15)
       else if(lamp>=3.69)sound('glint',-25,1.07,0,1.25)
     }
   }catch{
     // A failed effects request must not interrupt the music or the page.
     if(id===revision){failed=true;label()}
   }
 }
 button.addEventListener('click',()=>{
   if(!on){start();return}
   revision++;on=failed=false
   stopScore(.075)
   if(!voices.size&&!scoreNodes.size&&ctx)ctx.suspend().catch(()=>{})
   clear();label()
 })
 function sleep(){
   clear()
   if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})
 }
 function wake(){
   if(armed)unlock()
   if(!document.hidden&&on&&ctx)ctx.resume().then(()=>{syncScore();river()}).catch(()=>{})
 }
 function seek(){
   clear();last=t;line=-1;lamp=0;hold=false;creditTime=0
   if(t===0)stopScore(.25)
 }
 function pause(){hold=true;stopScore(.13,true);clear();label()}
 label()
 return {start,label,sync,credit,sleep,wake,seek,pause,sound}
}
const studioEffects=createStudioEffects()
const sceneStops=[
 [0,0],[2.365,1340],[3.159,1900],[3.403,740],[4.34,1170],[5.62,2140],
 [5.89,740],[6.042,920],[6.30,570],[8.285,2900],
 [9.53,1490],[10.08,1050],[10.84,1130],[11.72,1310],
 [12.65,1610],[13.72,1850],[14.135,1240],[14.71,1470],
 [15.09,570],[15.4,550],[15.68,550],[15.944,550],
 [16.19,680],[16.84,1820],[17.20,710],[17.73,620],
 [23.25,1540],[26.58,1110],[30.22,1200],[34.4,1300],
 [42,1540],[57.65,2140],[63,900],[68.28,900],
 [75.8,1190],[85.9,1240],[93.78,1220],[100.21,1430],
 [106.8,1050],[111.8,700],[118,1110],
 ...linesOfStory.map((_,i)=>[storyBeat(i),i===0?1140:395]),[end,1180]
]
let glide=null,storyLock=-1,contact=null,lastTick=-Infinity,lastSign=0
let arrivalY=null,scrollTail=-Infinity,previousClientScroll=0
const pending=[]
function clearGlide(){
 glide=null;pending.length=0;storyLock=-1;goal=t
}
function resetSnap(){
 clearGlide()
 contact=null;lastTick=scrollTail=-Infinity;lastSign=0
}
function writePosition(position){
 arrivalY=Math.max(0,Math.min(duration(),fraction(position)*duration()))
 previousClientScroll=arrivalY
 if(Math.abs(scrollY-arrivalY)>.5)scrollTo({top:arrivalY,behavior:'instant'})
}
function nearestScene(pos){
 let i=0
 while(i<sceneStops.length-1&&pos>(sceneStops[i][0]+sceneStops[i+1][0])*.5)i++
 return i
}
// URLs can identify a moment within a scene. Treat any time on that
// scene's plateau as its stop, instead of spending the next gesture there.
function nextStop(pos,dir){
 const clampIndex=i=>Math.max(0,Math.min(sceneStops.length-1,i))
 if(pos>=storyStop&&pos<=storyFinish){
   let i=0
   while(i<storyCount-1&&readingTimes[i+1]<=readTime*(pos-storyStop)/6.5)i++
   return clampIndex(sceneStops.length-storyCount-1+i+dir)
 }
 if(pos>=40.31&&pos<=49.75)return nearestScene(42)+dir
 if(pos>81&&pos<91)return nearestScene(85.9)+dir
 if(pos>=104.11&&pos<113.12)return nearestScene(pos<108.8?106.8:111.8)+dir
 const i=nearestScene(pos),base=sceneStops[i][0]
 const distance=Math.abs(pos-base),span=sceneStops[Math.min(i+1,sceneStops.length-1)][0]-sceneStops[Math.max(i-1,0)][0]
 if(distance>Math.max(.028,span*.163)&&Math.sign(base-pos)===dir)return i
 return clampIndex(i+dir)
}
function depart(target,ms,arrivalIndex=-1){
 if(target===t){goal=t;writePosition(t);invalidate();return}
 const from=t
 goal=target
 const lastStory=target>=storyStop&&target<=storyFinish
 storyLock=lastStory?target:-1
 if(target>1.45){first=false;started=Math.min(started,performance.now()-5400)}
 if(target>=102&&target<=114)pinnedAgent=null
 if(target>=91&&target<=102){editPoint=null;draggingColor=false}
 if(reduce){
   t=goal;writePosition(t)
   if(t===0){first=true;started=performance.now()-5400}
   invalidate();return
 }
 glide={from,to:target,ms,elapsed:0,arrivalIndex}
 writePosition(goal)
 invalidate()
}
function plannedMove(i){
 const target=sceneStops[i][0]
 const upper=t<target?i:Math.min(i+1,sceneStops.length-1)
 const span=upper?sceneStops[upper][0]-sceneStops[upper-1][0]:0
 const portion=span>0?Math.min(1,Math.abs(target-t)/span):1
 depart(target,Math.max(260,sceneStops[upper][1]*Math.sqrt(portion)),i)
}
function cue(dir){
 if(!studioBoot.started||!reading)return
 if(plotPanel.open)dismissPlot()
 if(auto){stop();clearGlide()}
 const at=pending.length?sceneStops[pending.at(-1)][0]:glide?glide.to:t
 const index=nextStop(at,dir)
 if(Math.abs(sceneStops[index][0]-at)<.0001){writePosition(goal);return}
 if(glide){
   if(dir!==Math.sign(glide.to-glide.from)){
     if(pending.length){pending.pop();return}
     const previous=glide.from
     clearGlide()
     const origin=nearestScene(previous)
     // Reverse a partial sweep from its current position without a jump.
     if(Math.abs(sceneStops[origin][0]-previous)<.03){plannedMove(origin);return}
     plannedMove(index);return
   }
   pending.push(index)
   return
 }
 stop()
 plannedMove(index)
}
function runGlide(dt){
 if(!glide){t=goal;return}
 const move=glide
 const speed=pending.length?Math.min(3.5,1+pending.length*.65):1
 move.elapsed=Math.min(move.ms,move.elapsed+dt*1000*speed)
 const x=clamp(move.elapsed/move.ms)
 // Keep a near-linear centre so the individual actions in a long scene
 // retain their timing, with gentle acceleration at the two ends.
 const k=.18
 const eased=x<k?x*x/(2*k*(1-k)):x>1-k?1-(1-x)*(1-x)/(2*k*(1-k)):(x-k/2)/(1-k)
 t=mix(move.from,move.to,eased)
 if(x===1){
   t=goal=move.to;glide=null
   if(!t){first=true;started=performance.now()-5400}
   if(pending.length)plannedMove(pending.shift())
 }
}
function pinStory(i){
 clearGlide();stop()
 plannedMove(i>=storyCount?sceneStops.length-1:sceneStops.length-storyCount-1+Math.max(0,i))
}
function promptAction(element){
 return element instanceof Element&&element.closest('select,textarea,[contenteditable="true"],[role="listbox"]')
}
function wheelBegin(event){
 const stamp=event.timeStamp>0?event.timeStamp:performance.now()
 const dir=Math.sign(event.deltaY)
 const gap=stamp-lastTick
 const begin=gap<0||gap>155||dir!==lastSign
 lastTick=stamp;lastSign=dir
 if(begin)return dir
 return 0
}
addEventListener('wheel',event=>{
 if(event.ctrlKey||event.metaKey||event.altKey||promptAction(event.target))return
 if(!event.deltaY||Math.abs(event.deltaY)<=Math.abs(event.deltaX))return
 if(event.cancelable)event.preventDefault()
 if(!studioBoot.started)return
 const dir=wheelBegin(event)
 scrollTail=performance.now()
 if(dir)cue(dir)
},{passive:false})
addEventListener('touchstart',e=>{
 contact=null
 if(!studioBoot.started||e.touches.length!==1||promptAction(e.target))return
 const p=e.touches[0]
 contact={x:p.clientX,y:p.clientY,id:p.identifier,used:false,axis:null}
},{passive:true})
function dragScene(e,end=false){
 if(!contact)return
 if(e.touches.length>1){contact=null;return}
 const p=(end?e.changedTouches:e.touches)[0]
 if(!p||p.identifier!==contact.id)return
 const dy=contact.y-p.clientY,dx=contact.x-p.clientX
 if(!contact.axis){
  if(Math.max(Math.abs(dx),Math.abs(dy))<8)return
  contact.axis=Math.abs(dy)>Math.abs(dx)?'y':'x'
 }
 if(contact.axis!=='y')return
 if(!end&&e.cancelable)e.preventDefault()
 scrollTail=performance.now()
 if(!contact.used){contact.used=true;cue(Math.sign(dy))}
}
addEventListener('touchmove',e=>dragScene(e),{passive:false,capture:true})
addEventListener('touchend',e=>{dragScene(e,true);contact=null},{passive:true})
addEventListener('touchcancel',()=>{contact=null},{passive:true})
addEventListener('scroll',()=>{
 if(!reading||!studioBoot.started||auto)return
 if(innerHeight!==heightOnScroll&&!matchMedia('(pointer:coarse)').matches){retainFrame();return}
 if(arrivalY!==null&&Math.abs(scrollY-arrivalY)<1.5){previousClientScroll=scrollY;return}
 const now=performance.now(),gap=now-scrollTail,dir=Math.sign(scrollY-previousClientScroll)
 previousClientScroll=scrollY
 // Browser accessibility scrolling or a non-cancelable momentum tail.
 if(gap>160&&!contact&&dir){scrollTail=now;cue(dir)}
 else if(gap<=160||contact)scrollTail=now
 writePosition(goal)
},{passive:true})
addEventListener('keydown',e=>{
 if(!studioBoot.started||e.altKey||e.ctrlKey||e.metaKey||promptAction(e.target)||e.target.closest('input')||e.defaultPrevented)return
 if(['PageDown','PageUp','ArrowDown','ArrowUp'].includes(e.code)){
   e.preventDefault()
   if(!e.repeat)cue(e.code.endsWith('Down')?1:-1)
   return
 }
 if(e.target.closest('a,button'))return
 if(e.code==='Home'||e.code==='End'){e.preventDefault();jump(e.code==='Home'?0:end);return}
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle();return}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
   if(plotPanel.open)return
   e.preventDefault();jump(bookmarks[Math.max(0,Math.min(chapters.length-1,lastChapter+(e.code==='ArrowRight'?1:-1)))]);return
 }
 if(e.code==='Escape')stop()
})
el('scroll').onclick=()=>scrollClosing(sceneStops[1][0])

function texture(time){
 if(!sky.complete||!sky.naturalWidth){fallbackSky(time);return}
 if(time===texture.last)return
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
  const resolution=Math.min(devicePixelRatio,Math.sqrt((economical?300000:580000)/(tw*th)))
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
 if(key===haloFrame&&reduce)return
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

const afterglowFragment="precision highp float;\nuniform vec2 u_resolution;uniform float u_time,u_act,u_duration,u_wind;\nfloat hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nfloat n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}\nfloat fb(vec2 p){float v=0.,a=.51;for(int i=0;i<7;i++){v+=a*n(p);p=mat2(1.81,1.03,-1.03,1.81)*p+3.7;a*=.49;}return v;}\nuniform sampler2D u_surface;\nuniform sampler2D u_shore;\nfloat square(float v){return v*v;}\nvec3 surface(vec2 p,float t){\n // Perspective compresses waves with distance. The mip levels remove\n // sub-pixel ripples at the horizon instead of allowing them to shimmer.\n vec2 q=vec2(p.x*.192,.211)/(.121-p.y);\n q.y+=.011*p.x;\n vec3 low=texture2D(u_surface,q+vec2(.0034,-.0095)*t).rgb-.5;\n vec3 mid=texture2D(u_surface,q*vec2(2.37,3.47)+.016*low.zx+vec2(-.0062,-.019)*t).rgb-.5;\n vec3 cap=texture2D(u_surface,q*vec2(6.28,8.37)+.009*mid.xy+vec2(.015,-.032)*t).rgb-.5;\n vec3 foam=texture2D(u_surface,q*vec2(13.1,16.8)+.013*cap.yx+vec2(-.019,-.05)*t).rgb-.5;\n return low*1.04+mid*.77+cap*.54+foam*.25;\n}\nvec3 banks(vec3 col,vec2 p,float night,float t,vec3 wave,float px){\n float d=max(0.,-p.y);\n float bank=abs(p.x);\n float ripple=(wave.y+.3*wave.z)*(.007+.37*d);\n float rx=p.x+(.006+.25*d)*wave.x;\n vec4 hills=texture2D(u_shore,vec2(.5+.5*rx,.5))*.22;\n float tint=exp(-bank*3.1);\n vec3 air=mix(vec3(1.,.57,.61)+vec3(.05,.16,.035)*tint,vec3(.38,.155,.33)+vec3(.34,.1,.022)*tint,night);\n for(int j=0;j<4;j++){\n  float i=float(j);\n  float hill=j==0?hills.r:j==1?hills.g:j==2?hills.b:hills.a;\n  float shore=j==0?.0008:j==1?.0032:j==2?.007:j==3?.013:0.;\n  float edge=j==0?.007:j==1?.00365:j==2?.0018:.00062;\n  float behind=1.-smoothstep(.04,.58,bank);\n  float aa=px*.69+edge*(1.+.55*behind);\n  float z=(p.y< -shore)?(-p.y-shore)*1.18+ripple:p.y+shore;\n  float cover=(1.-smoothstep(hill-aa,hill+aa,z))*smoothstep(.0003,aa*1.37,hill);\n  float haze=clamp(.58-.158*i+.12*behind+.1*exp(-max(z,0.)*48.),0.,.84);\n  vec3 rock=mix(vec3(.225,.106,.291),vec3(.069,.039,.139),i/3.);\n  rock=mix(rock,vec3(.041,.032,.108),night);\n  vec3 ridge=mix(rock,air,haze);\n  if(p.y< -shore){\n    float reflectivity=exp(-d*7.2)*(.82+.21*wave.z);\n    ridge=mix(col,ridge*vec3(.89,.79,1.),reflectivity);\n  }\n  col=mix(col,ridge,cover);\n }\n return col;\n}\nvoid main(){\n vec2 p=(gl_FragCoord.xy-u_resolution*.5)/max(u_resolution.y,u_resolution.x*.5625)+vec2(0.,.11);\n float px=1./u_resolution.y;\n float t=u_time*u_wind;\n float s=u_act-1.+smoothstep(0.,u_duration,u_time);\n float h=.152-.052*min(s,1.)-.074*clamp(s-1.,0.,1.)-.095*clamp(s-2.,0.,1.);\n float night=smoothstep(1.36,3.95,s),sun=1.-smoothstep(2.55,3.,s);\n float d=max(0.,-p.y);\n vec3 w=vec3(0.);\n float z=abs(p.y),x=p.x;\n if(p.y<0.){\n  w=surface(p,t);\n  z=abs(d*(.94+.59*w.y)+.039*w.z);\n  x+=w.x*(.024+d*.19);\n }\n float l=length(vec2(x,z-h)),g=exp(-x*x*3.6-z*4.);\n vec3 sky=mix(vec3(.99,.45,.55),vec3(.22,.17,.44),smoothstep(0.,.6,z));\n sky+=vec3(.11,.12,.1)*exp(-square((z-.19)*6.))+vec3(.24,.32,.02)*g;\n sky=mix(sky,mix(vec3(.45,.21,.45),vec3(.035,.045,.16),smoothstep(0.,.49,z))+g*vec3(.39,.15,.01),night);\n vec2 q=vec2(x*3.-.023*t,log(z+.08)*4.2+.3*x);\n float f=fb(q+fb(q*.64+2.3+t*.009)*1.64);\n float cloud=smoothstep(.38,.73,f)*smoothstep(.015,.19,z);\n sky=mix(sky,mix(vec3(1.,.58,.64),vec3(.31,.19,.46),smoothstep(.49,.75,f)+z*.29)*(1.-night*.78),cloud*.84);\n if(p.y>=0.){\n  sky+=vec3(1.,.49,.17)*(.46*exp(-l*8.)+.46*exp(-abs(l-.052)*46.))*sun;\n  sky=mix(sky,vec3(1.,.98,.79),sun*(1.-smoothstep(.051,.053,l)));\n  vec2 b=p*99.;float star=hash(floor(b));\n  sky+=night*step(.986,star)*smoothstep(.11,.39,z)*exp(-length(fract(b)-.5)*22.)*(.7+.3*sin(t+star*888.));\n }else{\n  // View-dependent sky reflection, deeper colour in the troughs.\n  float facing=clamp(d*(1.+.35*w.y)+w.z*.047,.0,.7);\n  float fresnel=.036+.964*pow(1.-facing,4.2);\n  vec3 base=mix(vec3(.081,.055,.174),vec3(.031,.028,.083),night);\n  sky=mix(base,sky*vec3(.92,.848,.969),.21+fresnel*.79);\n  sky+=vec3(.065,.048,.077)*(w.z+.35*w.x)*(1.-night*.68);\n  sky+=vec3(.032,.033,.054)*smoothstep(.12,.51,w.y)*(1.-night*.46);\n  // A broken reflection of the solar disc. Different wave slopes pick up\n  // the sun at different distances and split its reflection into glints.\n  float across=p.x+w.x*(.067+.32*d)+w.z*(.018+.06*d);\n  float pitch=(d-max(h,0.))*.42+.31*w.y+.098*w.z;\n  float spot=length(vec2(across,pitch));\n  float glitter=1.-smoothstep(.018,.056+px*1.8,spot);\n  float warm=exp(-square(across/(.075+.13*d))-.97*d);\n  float path=exp(-abs(p.x)*9.-2.4*d);\n  sky+=sun*vec3(1.,.47,.115)*(path*.31+warm*.31+exp(-spot*16.)*.25);\n  sky=mix(sky,vec3(1.05,1.01,.80),glitter*sun);\n }\n if(p.y<.25&&p.y>-.29)sky=banks(sky,p,night,t,w,px);\n if(p.y<.055){\n  float amount=smoothstep(.17,.57,abs(p.x))*(.055+night);\n  float offset=p.x+w.x*(.005+d*.22)+w.z*d*.06;\n  float u=offset*119.;\n  float seed=hash(vec2(floor(u),7.));\n  float dy=p.y+.007+.005*seed;\n  float glow=exp(-abs(fract(u)-.5)*7.);\n  float flicker=smoothstep(.03,.31,w.y+.4*w.z);\n  float hit=2.5*exp(-abs(dy)*490.)+step(dy,0.)*exp(dy*13.)*(.34+2.25*flicker);\n  sky+=vec3(1.,.6,.26)*amount*step(.65,seed)*glow*hit;\n }\n sky*=1.-.22*dot(p,p);\n sky+=(hash(gl_FragCoord.xy)-.5)*.018;\n gl_FragColor=vec4(sky,1.);\n}\n"
const resultArt=el('artwork').getContext('2d')
let resultGL=null,resultUnavailable=false,previousResult='',resultPaint=-1000
function makeSunset(){
 const plane=document.createElement('canvas')
 plane.className='skyPlane';plane.setAttribute('aria-hidden','true')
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
 return (phase,time,duration,target,mini=0)=>{
   if(plane.parentNode!==target)target.prepend(plane)
   const isStage=target===projection
   const ratio=mini||isStage?16/9:innerWidth/innerHeight
   const nativeWidth=isStage?Math.max(shotBounds.dest.width,economical?640:1080):innerWidth
   const scale=Math.min(devicePixelRatio,Math.sqrt((economical?560000:1040000)*ratio)/nativeWidth)
   const w=mini||Math.max(8,Math.round(nativeWidth*scale)),h=Math.round(w/ratio)
   if(plane.width!==w||plane.height!==h){
    plane.width=w;plane.height=h
    gl.viewport(0,0,w,h)
    gl.uniform2f(u.u_resolution,w,h)
   }

   gl.uniform1f(u.u_act,phase+1);gl.uniform1f(u.u_time,Math.max(0,time));gl.uniform1f(u.u_duration,duration)
   gl.drawArrays(gl.TRIANGLES,0,3)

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
 const song='"Studio Song","Songti SC","STSong","Noto Serif SC",serif'
 g.textAlign='center'
 if(english){
  if(phase===0){
   line('Afterglow',800,156,121,3,'"Studio Song",Georgia,serif')
   line('RIVERSIDE LIGHT FESTIVAL',800,255,24,5,'"Studio Text",-apple-system,sans-serif')
  }else line(tr(sampleWords[phase]),800,phase===3?280:194,phase===1?44:51,1.15,'"Studio Song",Georgia,serif')
 }else if(phase===0){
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
 el('mcpExample').textContent=tr(id==='codex'?'用 Codex 把一份大纲做成可编辑的演示文稿。':'在支持 MCP 的客户端里，用 DeepSeek 把数据做成图表。')
}
for(const b of harnessButtons)b.onclick=()=>{stop();studioEffects.sound('note',-27,.84);pinnedAgent=b.dataset.agent;chooseAgent(pinnedAgent)}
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
let mapPaths=null
function readyMap(){if(mapPaths||typeof chartMap==="undefined")return
mapPaths=chartMap.map(([name,polys])=>{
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
}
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
  const voxel=type==='voxel3D',sz=voxel?(big?88:46):(big?38:27),rows=voxel?(big?54:30):(big?29:21)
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
    if(j%5===0)track(px,py,Math.round(values[i]),(english?'Series ':'系列 ')+(i+1))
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
    a.forEach((q,i)=>{point(...q,4.4,violet[j]);track(...q,Math.round(100*Math.hypot((q[0]-240)/123,(q[1]-127)/98)),(english?'Axis ':'维度 ')+(i+1))})
  }
 }else if(type==='map'){
  readyMap();if(!mapPaths)return
  for(let i=0;i<mapPaths.length;i++){
   const [name,path]=mapPaths[i],v=seed(i+183)
   const on=hover&&g.isPointInPath(path,mx*scale+tx,my*scale+ty)
   g.fillStyle=on?'#f9c1ea':heat((v+.05*move(i))*grow(v),.96)
   g.globalAlpha=on?1:.15+.85*grow(v)
   g.fill(path);g.lineWidth=.65;g.strokeStyle='#f8fbff';g.stroke(path)
   if(on)tip={x:mx,y:my,text:(english?originalRegions[name]||name:name)+'  '+Math.round(100*v)}
  }
  g.globalAlpha=1
 }else if(type==='treemap'){
  const split=(x,y,w,h,k,n)=>{
   if(n===0){
    const v=seed(k),lift=(5+13*v+3*move(k))*grow(k/30)
    g.save();g.transform(1,.112,-.28,.82,43,-3)
    box(x,y-lift,w-4,h-4,v,3)
    g.restore();track(x+w*.5+6,y+h*.5,Math.round(w*h/100),(english?'Region ':'分区 ')+k);return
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
   track(240,cy+12,Math.round(rr*10),(english?'Stage ':'阶段 ')+(i+1))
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
    box(x-4,224-max(p,q),9,max(2,abs(p-q)),q>p?.36:.8,2.3);track(x,224-q,Math.round(q),(english?'Close':'收盘'));price=next;continue
   }
   if(type==='box'){
    const mid=197-(70+seed(i+9)*38+move(i,11))*growth
    const col=heat(v),h=(17+seed(i)*15)*growth
    stroke([[x+20,mid-1.8*h],[x+20,mid+1.8*h]],col,1.6)
    for(const f of [-1,1])stroke([[x+9,mid+f*h*1.8],[x+31,mid+f*h*1.8]],col,2.2)
    box(x+4,mid-h,32,h*2,v,6);stroke([[x+4,mid],[x+36,mid]],'white',2.4)
    point(x+20,mid-2.09*h,3,col);track(x+20,mid,Math.round(220-mid),(english?'Median':'中位数'));continue
   }
   const bw=dx*(type==='histogram'?.93:.69)
   box(x,214-y,bw,y,v,min(9,dx*.26))
   if(type==='combo')series.push([x+dx*.44,202-(112+37*sin(10*r+t*.34)+20*r)*growth])
   track(x+bw/2,207-y,Math.round(y),english?'Item '+(i+1):'第 '+(i+1)+' 项')
  }
  if(series.length){
   if(type==='pareto')for(const p of series)p[1]=202-164*p[1]/max(total,.1)
   stroke(series,'#ffd8ee',3.4)
   series.forEach(([x,y])=>{point(x,y,5.1,'#ffc7ed');point(x,y,2.3,'white')})
  }
 }
 if(tip){
  g.font='600 13px "Studio Text",-apple-system, sans-serif';g.textAlign='center';g.textBaseline='middle'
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
function riverAt(phase,now,target){
 if(!resultGL&&!resultUnavailable){
  try{resultGL=makeSunset();}catch(error){resultUnavailable=true}
 }
 if(!resultGL)return false
 const clock=reduce?5:10+(now-started)/1000
 resultGL(phase-ramp(clock,0,10),clock,10,target)
 return true
}
function sampleArtAt(now,sec,width,height){
 riverAt(frames(sec,[[0,3.92],[1.1,3.92],[3.9,.09],[6.8,.82],[10.65,1.78],[14.5,2.99],[18.1,3.92]])[0],now,sample)
 if(lastSample>=0&&lastFrame===sec&&sampleArtAt.w===width&&sampleArtAt.h===height)return
 sampleArtAt.w=width;sampleArtAt.h=height
 lastSample=now;lastFrame=sec
 const ratio=width/height
 const w=Math.max(1,Math.round(Math.min(1600,ratio*1250))),h=Math.round(w/ratio)
 if(sampleInk.canvas.width!==w||sampleInk.canvas.height!==h){sampleInk.canvas.width=w;sampleInk.canvas.height=h}
 const phase=frames(sec,[[0,3.92],[1.1,3.92],[3.9,.09],[6.8,.82],[10.65,1.78],[14.5,2.99],[18.1,3.92]])[0]
 const page=sec<2.15?3:sec<6.8?0:sec<10.65?1:sec<14.5?2:3
 if(samplePage!==page){
   samplePage=page
   el('sampleStage').setAttribute('aria-label',tr(sampleWords[page]))
 }
 const g=sampleInk
 g.clearRect(0,0,w,h)
 const lines=[[3,-2,2.15],[1,6.8,10.65],[2,10.65,14.5],[3,14.5,18.5]]
 for(const [index,enter,leave] of lines){
   const opacity=reduce?Number(sec>=enter&&sec<leave):ramp(sec,enter-.37,enter+.47)*(1-ramp(sec,leave-.48,leave+.32))
   if(!opacity)continue
   const font=Math.min(h*(index===3?.066:.055),w*(index===1?.054:.071))
   g.save();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff7f1'
   g.font='580 '+font+'px "Studio Song","Songti SC","STSong",serif'
   g.letterSpacing=font*(english?.009:.115)+'px'
   g.shadowColor='rgba(32,4,41,.66)';g.shadowBlur=font*.28;g.shadowOffsetY=2
   g.globalAlpha=opacity
   const shift=reduce?0:font*1.22*(1-ramp(sec,enter-.37,enter+.47)-ramp(sec,leave-.48,leave+.32))
   const cy=mix(.334,.272,ramp(sec,1.05,3.7))
   if(english){
     const words=tr(sampleWords[index]).split(' ')
     const size=Math.min(font*.95,w*.049)
     g.font='500 '+size+'px "Studio Song",Georgia,serif'
     const lines=['']
     for(const word of words){
       const str=(lines.at(-1)+' '+word).trim()
       if(g.measureText(str).width>w*.86)lines.push(word)
       else lines[lines.length-1]=str
     }
     lines.forEach((line,i)=>g.fillText(line,w*.5,cy*h+shift+(i-(lines.length-1)*.5)*size*1.26))
   }else g.fillText(sampleWords[index],w*.5,cy*h+font*.03+shift)
   g.restore()
 }
}
function sampleAndCharts(now,iw,ih,sw,sh){
 const sec=t-featureAt,cam=el('camera')
 const live=sec>0&&sec<22.31,into=ramp(sec,0,3.7),out=ramp(sec,18.2,22.35)

 if(live){
  const fit=readingBounds(iw,ih,18)
  const fromX=fit.originX+317.5*fit.s
  const fromY=fit.originY+206.5*fit.s
  const fromW=357.5*fit.s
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
${artGLSL}
uniform vec2 cellOrigin;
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
 vec3 art=artworkCell(material,cellOrigin,clamp(st-bend,.004,.996));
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
 const uniforms=Object.fromEntries(['time','box','stepUV','paint','turn','insetRatio','cellSize','radius','material','cellOrigin','artClock'].map(k=>[k,gl.getUniformLocation(p,k)]))
 const textures=new Map()
 gl.uniform1i(uniforms.paint,0)
 function begin(w,h){
  const k=Math.min(devicePixelRatio,1.6,Math.sqrt((economical?570000:1024000)/(w*h)))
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
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.activeTexture(gl.TEXTURE0)
 function artInput(tile){
   let turn=tile&&composites?tile.turn:0
   if(turn>0){
     gl.activeTexture(gl.TEXTURE1)
     const src=poster
     if(imageReady(src)&&!artTextures.has(src)){
       try{
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)
        artTextures.clear()
        artTextures.set(src,lastAtlas)
       }catch{composites=false;turn=0;lastLayout=''}
     }
     gl.uniform2f(uniforms.cellOrigin,tile.tx,tile.ty)
     gl.activeTexture(gl.TEXTURE0)
     gl.uniform2f(uniforms.insetRatio,tile.scaleX,tile.scaleY)
     gl.uniform2f(uniforms.cellSize,tile.box.width,tile.box.height)
     gl.uniform1f(uniforms.radius,Math.min(16,Math.max(6,innerWidth*.01)))
   }
   if(turn>0)gl.uniform1f(uniforms.artClock,galleryClock())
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
 let prepared=false
 function prime(){
   if(!composites||prepared||!imageReady(poster))return
   prepared=true
   const load=()=>{
    if(document.hidden||t<featureAt+18||t>featureAt+meltEnd){prepared=false;return}
    if(artTextures.has(poster))return
    gl.activeTexture(gl.TEXTURE1)
    try{
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,poster)
     artTextures.set(poster,0)
    }catch{composites=false}
    gl.activeTexture(gl.TEXTURE0)
   }
   if(window.requestIdleCallback)requestIdleCallback(load,{timeout:460})
   else setTimeout(load,100)
 }
 return {begin,draw,prime,get composites(){return composites}}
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


function openLarge(i){
 studioEffects.sound('tap',-25,1.23,.13)
 largeIndex=(i+26)%26;largeHover=null
 largeOrigin=performance.now();recentBeat=0
 el('largeTitle').textContent=tr(chartNames[plotKinds[largeIndex]])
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
 show(chartStage,visible,sec>=dockStart)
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
 if(glassPlots)glassPlots.prime()
 if(!chartOn){
  chartOn=true;lastMove=ms;recentBeat=0
  for(const o of galleryTiles){o.on=false;o.hover=null}
 }
 if(plotPanel.open){
  if(ms-recentBeat<12)return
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
 // Repaint chart detail in a rolling budget. Glass lighting and all transforms
 // still run on every refresh, including during the handover.
 const refresh=galleryTiles.filter(o=>o.on&&!docking&&ms>=o.next).sort((a,b)=>a.next-b.next)
 const repaintSlot=refresh[0]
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
   if(!glassPlots||!docking){
    link.style.width=w+'px';link.style.height=h+'px'
   }
   if(!glassPlots||!docking)link.style.transform='translate3d('+x+'px,'+y+'px,0)'
   const desired=Math.max(288,Math.min(economical?416:544,Math.round(step*devicePixelRatio/24)*24))
   if(canvas.width!==desired){canvas.width=desired;canvas.height=Math.round(desired*.55);item.next=0}
   const repaint=item.next===0||item===repaintSlot
   if(repaint){
     drawPlot(canvas,type,reduce?2:now+index*.273,(ms-item.begin)*.001,null)
     item.next=ms+(['voxel3D','map','surface'].includes(type)?390:60)
   }
   const composite=glassPlots?.composites&&turn>0
   // For file URLs a tile might be unavailable as a texture. In that
   // case its existing 2D silhouette and the gallery's own mask take over.
   canvas.style.opacity=!composite&&turn>0?'1':''
   link.style.opacity=composite?'1':String(1-turn)
   if(composite){
     const card=cards[tileY*5+tileX]
     glassPlots.draw(canvas,box.x/iw,box.y/ih,box.width/iw,box.height/ih,now+index*.47,repaint,{box,card,turn,tx:tileX,ty:tileY,scaleX:box.width/w,scaleY:box.height/h})
   }else if(glassPlots&&turn===0)glassPlots.draw(canvas,x/iw,y/ih,w/iw,h/ih,now+index*.47,repaint)
 }
}

function render(now){
 upcomingAssets(t-featureAt)
 const seconds=(now-started)/1000,L=reduce||!first?6:Math.max(seconds,6*ramp(t,0,.96))
 const camera=el('camera')
 if(t<featureAt+3.7&&camera.hasAttribute('data-sleep'))camera.removeAttribute('data-sleep')
 let iw=innerWidth,ih=innerHeight,w=0,h=0
 if(t<featureAt+3.7)shotBounds=framing(cutAt(t),iw,ih,t)
 const compact=iw/ih<.8
 const chrome=ramp(L,3.7,5.26)
 if(t<3.18){
  texture(reduce?0:seconds)
  const shrink=ramp(t,.06,peekTime),alpha=Number(t<3.115)
  const dest=shotBounds.start
  show(intro,alpha)
  const tw=mix(iw,dest.width,shrink),th=mix(ih,dest.height,shrink)
  intro.style.width=tw+'px';intro.style.height=th+'px'
  intro.style.transform='translate3d('+shrink*dest.left+'px,'+shrink*dest.top+'px,0)'
  openingArt(now,L,tw,th)
  const text=ramp(L,2.56,4.68)
  const hdr=$('h1')
  show(hdr,text)
  const displaySize=Math.min(iw*(english?(compact?.108:.088):(compact?.106:.092)),ih*.097,124)
  hdr.style.fontSize=mix(displaySize,th*mix(titleRatio,.114,ramp(t,2.88,3.10)),shrink)+'px'
  const captionLift=th*(-(compact?.186:iw<=780?.196:.214)*(1-ramp(t,.09,1.62))+.017*(1-text))
  hdr.style.transform='translateY('+captionLift+'px) scale('+(mix(.96,1,text))+')'
  hdr.style.filter=text>=1?'none':'blur('+(1-text)*10+'px)'
  show(bg,ramp(L,1.38,4.95));show($('.shade'),ramp(L,1.36,4.89))
  bg.style.transform='translateY('+((1-ramp(L,1.29,4.93))*18)+'%) scale('+(1.02+(1-ramp(L,1.32,4.93))*.51)+')'
  bg.style.maskImage=L>=4.93?'none':'linear-gradient(0deg,#000 '+(ramp(L,1.32,4.93)*155-50)+'%,transparent '+(ramp(L,1.32,4.93)*155+24)+'%)'
 }else show(intro,0)
 show(el('back'),ramp(t,.15,2.5)*(1-ramp(t,17.5,20)))
 show(win,0)
 renderReel(t,now)
 if(t>=featureAt+3.7&&!camera.hasAttribute('data-sleep'))camera.setAttribute('data-sleep','')
 exhibits(now,iw,ih)
 frameWidth=shotBounds?.sw||iw;frameHeight=frameWidth/1.7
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
 studioEffects.sync(L)
 el('end').inert=done<.7||lift>=.25
 let idx=chapters.findLastIndex(c=>t>=c[0]-.02)
 if(idx!==lastChapter){
   lastChapter=idx
   el('chapter').textContent=idx?tr(chapters[idx][1]):''
 }
 const fade=1
 const headerIn=ramp(t,heroExit,editorReady)
 for(const action of headerActions){
   show(action,headerIn)
   if(action.inert!==(headerIn<.5))action.inert=headerIn<.5
 }
 const clearance=iw/ih>.98?(1-ramp(t,14.27,14.61)*(1-ramp(t,18.07,18.55))):1
 show(el('top'),chrome*fade)
 const header=el('top')
 if(header.hasAttribute('data-presenting')!==(clearance<1))header.toggleAttribute('data-presenting',clearance<1)
 if(header.style.getPropertyValue('--clearance')!==String(clearance))header.style.setProperty('--clearance',clearance)
 const hasCaption=t<1.52||(t>featureAt+41.7&&t<featureAt+52.35)||Number(el('voice-note')?.style.opacity)>.01
 el('bar').classList.toggle('with-caption',hasCaption)
 show(el('bar'),chrome);el('bar').style.textShadow='0 1px 8px #000b';const cue=el('scroll'),hint=ramp(L,3.57,4.69)*(1-ramp(t,0,.72))
 show(cue,hint)
 cue.inert=hint<.5
 cue.style.pointerEvents=cue.inert?'none':'auto'
 el('progress').style.transform='scaleX('+fraction(t)+')'
 if(auto!==wasPlaying){play.classList.toggle('running',auto);play.lastElementChild.textContent=tr(auto?'暂停':'自动播放');wasPlaying=auto}
}
// A frame is requested only for visible continuous work or a state change.
// A page in the background holds no scheduled frames, decoder or CSS animation.
let frameHandle=0,dirty=true,pausedAt=null,surfaceDirty=false,wasIdle=true,loopNow=0
const privateScreen=false
function schedule(){
 if(!studioBoot.started)return
 if(!frameHandle&&pausedAt===null&&!document.hidden)frameHandle=requestAnimationFrame(tick)
}
function invalidate(){
 dirty=true
 schedule()
}
function pageSleep(){
 if(pausedAt!==null)return
 pausedAt=performance.now()
 studioEffects.sleep()
 document.documentElement.classList.add('pageAsleep')
 pauseReel()
 feedAtlas(false)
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
  studioEffects.wake()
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
 if(feeding)return true
 if(at>73.04&&at<85.05&&weave&&!weaveFailed)return true
 return t<11.9||(t>=16.15&&t<17.23)
}
// Bypass the editor, page chrome, chapter positioning and all nonparticipating
// scenes while only the current illustration or material is changing.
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
 if(sec<=0){if(t>=3.51&&t<11.9)renderReel(t,now);else render(now)}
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
  const rate=t>=peekTime&&t<featureAt?reelRate(t):t>=storyStop&&t<storyFinish?reading.rate:t>featureAt+3.7&&t<featureAt+18.5?.63:t>=featureAt+22.31&&t<featureAt+31.75?.54:1
  if(!(first&&t===0&&!reduce&&now-started<5530)){goal=t=Math.min(end,t+dt*rate);writePosition(t)}
  if(t>=demoStop||t>=end)stop()
 }else{
  runGlide(dt)
 }

  render(now)
  loopNow=now
 }else if(fresh||liveDrawing()){
  loopNow=now
  animateVisible(now)
 }
 if(dirty||surfaceDirty||auto||goal!==t||wasPlaying!==auto||liveDrawing())schedule()
 else wasIdle=true
}

addEventListener('resize',retainFrame)
for(const img of [markSource,sky,poster])img.addEventListener("load",()=>{invalidate()})
const anchors={entry1:8.61,entry2:8.71,entry3:8.84,entry4:9.01,activity:6.04,progress1:6.30,progress2:6.97,closing:6.11,monitor:14.1322,handoff:14.54,switching:17.407,reviewMid:17.449,log:17.20,compact:3.16,expand1:3.170,expand2:3.177,expand3:3.201,expanded:3.31,shrink:6.14,menu:3.403,build2:7.12,transcript:16.693,recap:17.84,notes1:15.09,notes2:15.4,notes3:15.68,notes4:15.945,match:12.62473684,smile:3.045,blink:2.351,near:14.25184210526,aisle:13.23,lectern:13.72,behind:14.15,tunnel:14.43,exit:14.598,hint:4.25,typing:5.16,send:5.67,thinking:5.89,forming:6.15,peek:2.365,fly:2.685,dock:3.13,avatar:1.92,enter:8.78,compose:2.365,input:4.54,ask:5.55,fold:6.01,generated:7.35,stage:9.75,corner:12.7,walk:11.85,presenter:14.8,notes:15.18,voice:16.19,review:17.55,morph:51.6,docked:53.23,materialize:54.71,unfold:48.25,focus:19.83,sample:23.25,sample2:26.58,sample3:30.22,sample4:34.4,nightfall:38.15,charts:41.5,chart2:42.2,chart3:43.2,chart4:49.2,intro:0,result:8.26,sunset:9.16,river:9.9,twilight:10.91,city:11.49,night:11.49,wall:57.5,grid4:63,grid5:68.25,creative:54.5,sources:75.8,author:86,sdk:93.78,edit:93.65,mcp:108.45,agents:108.45,download:118,story:storyStop,storynight:130.5,community:138.8}
function openScene(){
 const name=location.hash.slice(1)
 if(Object.hasOwn(anchors,name)){jump(anchors[name]);if(name==='avatar'&&!reduce){auto=true;demoStop=3.21}if(name==='unfold'&&!reduce){auto=true;demoStop=featureAt+39.85}if(name==='edit')demoStop=100.46;if((name==='edit'||name==='creative')&&!reduce)auto=true}
 else jump(0)
}
function replaceLogo(){
 if(!fullMark.complete||!fullMark.naturalWidth)return
 for(const img of document.querySelectorAll('[data-logo],#openMark'))img.src=fullMark.src
}
fullMark.addEventListener('load',replaceLogo)
async function loadStudioFaces(){
 if(!document.fonts)return
 const faces=['500 16px "Studio Text"', '500 16px "Studio Song"']
 const loaded=await Promise.allSettled(faces.map(face=>document.fonts.load(face,'余晖')))
 if(!loaded.some(v=>v.status==='fulfilled'&&v.value.length))return
 // Canvas text is rasterized at draw time. Discard fallback glyphs once
 // the same typefaces as the DOM become available, even on a cold visit.
 previewCache.length=0;currentUI='';castKey='';roomIndex=-1
 samplePage=-1;lastSample=-1;previousResult=-1;lastFrame=-1
 invalidate()
}
requestNotebook()
studioBoot.start(()=>{
 loadStudioFaces()
 for(const img of document.querySelectorAll('[data-logo]'))img.src=markSource.src
 replaceLogo()
 prepareDesk()
 setLanguage(selectedLanguage)
 sizeStory()
 addEventListener('hashchange',openScene)
 openScene()
 if(first&&!reduce)started-=620
 schedule()
 studioEffects.start()
})
