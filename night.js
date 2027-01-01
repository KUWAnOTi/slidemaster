// One logical cell always occupies an integer square of device pixels.
const intro=document.querySelector('#intro')
const screenArt=intro.querySelector('canvas')
const buffer=document.createElement('canvas')
const c=buffer.getContext('2d')
const ink='#111127', cream='#fff4d6', gold='#ffcc55'
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function line(x,y,X,Y,color,width=1){
 const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
 for(let i=0;i<=n;i++)box(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),width,width,color)
}
let seed=83
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function disk(x,y,r,color){
 for(let i=-r;i<=r;i++){const w=Math.floor(Math.sqrt(r*r-i*i));box(x-w,y+i,w*2+1,1,color)}
}
function oval(x,y,rx,ry,color){
 for(let j=-ry;j<=ry;j++){
  const w=Math.round(rx*Math.sqrt(1-(j/ry)**2))
  box(x-w,y+j,w*2+1,1,color)
 }
}
// Shadows spread away from the monitor, fading at the edges.
function contactShadow(x,base,direction){
 for(const [offset,top,widths,tint] of [
  [3,-2,[12,16,18,18,15,10],'#160f2938'],
  [2,-1,[11,15,15,12],'#170f2b59'],
  [1,0,[12,12,9],'#17112588']
 ]){
  widths.forEach((r,j)=>box(x+direction*offset-r,base+top+j,2*r+1,1,tint))
 }
}
function vessel(x,top,base,r,foot,palette){
 oval(x,base-1,foot,2,ink)
 for(let y=top;y<base;y++){
  const t=(y-top)/(base-top)
  const w=r-Math.floor((r-foot)*t*t)
  box(x-w,y,2*w+1,1,ink)
  box(x-w+1,y,2*w-1,1,palette[0])
  box(x-w+2,y,2*w-5,1,palette[1])
  box(x-w+2,y,2*w-8,1,palette[2])
  box(x-2,y,Math.max(2,w-6),1,palette[3])
  if(t<.78)box(x+w-6,y,t<.5?2:1,1,palette[4])
 }
 box(x-foot+2,base,foot*2-4,1,palette[1])
}
function office(left,top,right,bottom,stacked){
seed=83
const sky=c.createLinearGradient(0,0,0,214)
;['#10152f','#202659','#584999','#ec819a'].forEach((s,i)=>sky.addColorStop(i/3,s))
box(left,top,right-left,bottom-top,sky)
for(let i=0;i<Math.max(175,(right-left)*(150-top)/410);i++){
 let x=Math.floor(random()*(right-left)+left),y=Math.floor(random()*(150-top)+top)
 box(x,y,1,1,'#a3a0ef')
 if(i%12===0){box(x-1,y,3,1,cream);box(x,y-2,1,5,cream)}
}
disk(401,49,21,'#fff2ae10');disk(401,49,16,'#fff2ae18')
for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++)
 if(x*x+y*y<151&&(x-5)**2+(y+5)**2>115)box(401+x,49+y,1,1,cream)
for(let i=0;i<30;i++)box(Math.floor(random()*(right-left)+left),79+Math.floor(random()*71),10+Math.floor(random()*44),2,'#b39bf522')
for(let j=0;j<3;j++)for(let x=left;x<right;){
 const w=12+Math.floor(random()*25),y=105+j*29+Math.floor(random()*49),color=['#49477e','#303260','#1b2045'][j]
 box(x,y,w,218-y,color);box(x+3,y-4,w-10,4,color)
 if(random()<.45){box(x+6,y-18,1,16,color);box(x+6,y-18,1,2,'#ff747e')}
 for(let a=x+3;a<x+w-3;a+=5)for(let b=y+4;b<214;b+=7)
 box(a,b,2,3,random()<.22?['#ffba82','#ffdf8a','#93caff'][Math.floor(random()*3)]:'#747ac055')
 x+=w+2
}
for(let x of [248,444]){box(x,top,7,211-top,ink);box(x,top,1,211-top,'#474571')}
box(left,206,right-left,9,ink);box(left,208,right-left,2,'#544876')
box(left,215,right-left,bottom-215,'#50324a');box(left,215,right-left,3,'#a05a59')
for(let i=0;i<95;i++)box(Math.floor(random()*(right-left)+left),219+Math.floor(random()*(bottom-219)),Math.floor(random()*43),1,'#35233f')
if(!stacked){
const shade=c.createLinearGradient(left,0,317,0)
shade.addColorStop(0,'#101229');shade.addColorStop(.54,'#101229f9');shade.addColorStop(1,'#10122900')
box(left,top,320-left,bottom-top,shade)
}
// A pool of screen light on the desk, with the foot casting a short shadow.
oval(347,231,93,14,'#db8e8321')
oval(347,225,55,7,'#eda69120')
// Project every horizontal span on the desk from the same vanishing point.
const deskX=(x,y)=>347+Math.round((x-347)*(1+(y-231)/160))
function span(x,y,end,color){
 const start=deskX(x,y)
 box(start,y,deskX(end,y)-start,1,color)
}
for(const x of [208,285,410,490]){
 line(deskX(x,218),218,deskX(x,bottom),bottom,'#40283f')
}
oval(349,226,35,3,'#301f39')
oval(347,226,30,2,ink)
for(let y=216;y<=225;y++){
 span(317,y,378,ink)
 if(y>216)span(318,y,377,y===225?'#28263f':y===224?'#aaa2bb':y<220?'#777398':'#5a5579')
}
box(318,226,59,1,ink)
box(336,200,23,20,ink);box(337,201,21,18,'#383654')
box(338,203,2,15,'#8b8aa8');box(341,205,10,14,'#5c5a80')
box(351,205,2,13,'#717194');box(337,202,21,3,'#27253f')
box(337,218,21,1,'#34314e');box(334,219,27,1,'#44405d')
box(331,220,33,1,'#514b68');box(322,221,10,1,'#b2a6b2')
// Monitor and presentation
box(272,91,150,108,ink);box(275,88,144,114,ink);box(276,90,142,2,'#696b94')
box(278,95,138,94,'#c3c3db');box(278,95,138,9,'#ed6441')
for(let x=282;x<295;x+=5)box(x,98,3,3,cream)
box(278,104,138,8,cream)
for(let x=281;x<402;x+=8)box(x,107,5,2,'#9695b5')
for(let y of [117,137,157]){box(282,y,23,15,cream);box(284,y+3,12,2,'#ed6441');box(284,y+8,18,2,'#9295b7')}
box(310,117,102,65,cream);box(317,125,46,4,'#353458');box(317,132,27,2,'#aba0b0')
for(let i=0;i<4;i++){let h=[8,17,14,28][i];box(324+i*20,173-h,11,h,['#9687fa','#6b63d0','#ffb633','#fa6742'][i])}
line(323,158,346,144,'#ef5837',2);line(346,144,369,148,'#ef5837',2);line(369,148,398,126,'#ef5837',2)
box(391,126,9,2,'#ef5837');box(398,126,2,9,'#ef5837');box(318,173,86,1,ink);box(405,194,4,2,'#7fffb5')
// A beveled keyboard with individually lit keycaps.
oval(347,249,64,3,'#291c35')
for(let y=231;y<=248;y++){
 span(291,y,403,ink)
 if(y>231)span(292,y,402,y===232?'#b2aac1':y===247?'#968aa4':y===248?'#544962':'#393651')
}
box(deskX(291,248),249,deskX(403,248)-deskX(291,248),1,ink)
const rows=[
 [7,7,7,7,7,7,7,7,7,7,7,7,7,15],
 [11,7,7,7,7,7,7,7,7,7,7,7,7,11],
 [14,7,7,7,7,7,7,7,7,7,7,7,15],
 [10,10,10,42,10,10,8,6]
]
rows.forEach((row,j)=>{
 let x=294
 row.forEach((w,i)=>{
  const y=233+j*3,accent=(!i&&!j)||(i===row.length-1&&j===2)
  const tone=accent?['#ffe5a1','#e88d46']:w===7||w>20?
   ['#ece1d9','#9593b0']:['#aaa6c3','#6e6a8f']
  tone.forEach((color,k)=>span(x,y+k,x+w-1,color))
  if(w<20)span(x+1,y+1,x+3,accent?'#a44634':'#575775')
  x+=w
 })
})
// Rounded shell: the cable leaves the far end, the palm rest faces the viewer.
line(423,231,414,229,'#241b31');line(414,229,410,221,'#241b31')
line(410,221,411,215,'#241b31')
// Keep the contact shadow tight against the lower-right edge.
box(433,242,4,2,'#392239')
box(423,244,15,2,'#392239')
box(425,246,12,2,'#301d34')
box(427,248,8,1,'#392239')
function sprite(x,y,rows,colors){
 rows.forEach((row,j)=>[...row].forEach((key,i)=>{
  if(colors[key])box(x+i,y+j,1,1,colors[key])
 }))
}
sprite(416,231,[
 '....#######',
 '..##wbwwwww##',
 '.#wwwwbwwwwll#',
 '#wwwwwwbbbwlll#',
 '#wwwwwwbggbllll#',
 '#wwwwwwbggblllll#',
 '#wwwwwwwbggblllls#',
 '#wwwwwwwwbbblllls#',
 '.#wwwwwwllllllllss#',
 '.#wwwwllllllllllss#',
 '..#llllllllllllsssd#',
 '..#lllllllllllssssd#',
 '...#llllllllssssssd#',
 '....#llllsssssssdd#',
 '.....##ssssssdddd#',
 '.......##dddddd##',
 '.........######'
],{'#':ink,w:'#f5e8d6',l:'#c2bfd0',s:'#8987a8',d:'#524f72',b:'#544f70',g:gold})
// Stoneware cup, handle, coffee and steam.
contactShadow(256,234,-1)
sprite(231,211,[
 '.....#########',
 '...##wwwwwwww#',
 '..#wyyyyyyyyy#',
 '.#wyyo########',
 '#wyyo#',
 '#wyo#',
 '#wyo#',
 '#wyo#',
 '#wyo#',
 '#wyo#',
 '.#yyo#',
 '.#yyyo#',
 '..#yyyo#######',
 '...#yyyyyyyyy#',
 '....##oooooooo#',
 '......#########'
],{'#':ink,w:cream,y:'#ffbf51',o:'#b7552e'})
vessel(256,209,234,14,10,['#983f32','#d76736','#f69342','#ffbe50','#ffe29a'])
// Flat runs at the top and bottom avoid a single protruding center pixel.
;[8,12,14,14,14,12,8].forEach((r,j)=>{
 box(256-r,206+j,2*r+1,1,ink)
 if(j>0&&j<6)box(257-r,206+j,2*r-1,1,'#fff2c2')
})
box(247,208,19,1,'#a95a36')
box(245,209,23,1,'#52263a')
box(247,210,19,1,'#52263a')
box(259,209,5,1,'#f4b070')
for(let i=0;i<2;i++)for(let j=0;j<15;j++){
 const x=251+i*8+Math.round(2*Math.sin(j/3+i))
 box(x,203-j-i*3,1,1,j<8?'#ffe4bd95':'#ffe4bd55')
}
oval(255,222,4,5,'#fff0c5')
line(257,218,254,222,'#d07c43');line(254,222,254,226,'#d07c43')
// Potted plant with tapered leaves, a recessed rim and matte ceramic.
const px=Math.min(445,Math.max(439,right-18))
contactShadow(px,226,1)
box(px-10,226,21,2,ink)
vessel(px,206,226,14,10,['#493e62','#69587f','#8977a1','#8977a1','#8977a1'])
// A thin shaded back lip above the soil.
for(const [j,r] of [9,13,15,15,15,15,14,12].entries()){
 box(px-r,202+j,2*r+1,1,ink)
 if(j>0)box(px-r+1,202+j,2*r-1,1,'#79698e')
}
box(px-10,204,21,3,'#493044')
box(px-12,205,25,1,'#493044')
// A young rubber tree. Each leaf joins the stem on a short petiole.
const stem=[[0,205],[-1,196],[1,186],[0,177],[2,168]]
for(let i=1;i<stem.length;i++){
 const [x,y]=stem[i-1],[u,v]=stem[i]
 line(px+x,y,px+u,v,'#213538',2)
 line(px+x,y,px+u,v,'#8a9457')
}
function leaf(x,y,side,rows,shade=false){
 const colors=shade?
  {e:'#142f35',s:'#174442',m:'#276852',l:'#41865e',h:'#75ab72'}:
  {e:'#173839',s:'#205949',m:'#338059',l:'#61a76b',h:'#a4cc81'}
 const pixels=side>0?rows:rows.map(row=>[...row].reverse().join(''))
 sprite(px+x,y,pixels,colors)
}
const raised=[
 '.........eeee.',
 '......eeellhle',
 '....eellhhhlle',
 '...ellllhhllme',
 '..ellllllmmme.',
 '.elllllmmsse..',
 '.elmmlmssse...',
 '.emmllssse....',
 '.emlsssee.....',
 '..lssee.......'
]
const broad=[
 '.....eeeeee......',
 '...eellllllee....',
 '..ellhhlllllmee..',
 '.elllllllmmmmme..',
 '.mmlmmmmmmsssmme.',
 '..essssssssssmme.',
 '...eesssssssee.me',
 '.....eeeeeee....e'
]
line(px+1,173,px+4,168,'#74995c')
leaf(2,159,1,raised)
leaf(-3,160,1,[
 'he....',
 'elle..',
 'ellle.',
 '.elme.',
 '..elme',
 '...eme',
 '....me',
 '.....m'
])
line(px,180,px-4,176,'#779c61')
leaf(-15,167,-1,raised)
line(px+1,186,px+5,182,'#779c61')
leaf(4,178,1,broad,true)
line(px,192,px-5,188,'#719763')
leaf(-20,184,-1,broad)
line(px,198,px+4,194,'#779c61')
leaf(3,191,1,[
 '......eeeeee...',
 '...eeelllllle..',
 '..elllhhhllmme.',
 '.ellllllmmmmsme',
 '..mmmmmmmsssse.',
 '...esssssssee..',
 '.....eeeeee....'
])
// Keep the near rim two pixels thick, with a single shaded row beneath.
for(let dx=-14;dx<=14;dx++){
 const y=Math.abs(dx)>12?205:Math.abs(dx)>10?206:207
 box(px+dx,y,1,2,'#b5a1c2')
 box(px+dx,y+2,1,1,Math.abs(dx)>12?ink:'#635374')
}
if(stacked){
 const fade=c.createLinearGradient(0,0,0,94)
 fade.addColorStop(0,'#101229')
 fade.addColorStop(1,'#10122900')
 box(left,top,right-left,94-top,fade)
}
}

// Seven-column glyph masks. Rasterize the slant one scanline at a time.
const glyphs={
 O:[62,127,99,99,99,99,99,127,62],
 F:[127,127,96,126,126,96,96,96,96],
 C:[62,127,99,96,96,96,99,127,62],
 S:[62,127,96,124,62,3,3,127,126],
 L:[96,96,96,96,96,96,96,127,127],
 I:[126,126,24,24,24,24,24,126,126],
 D:[124,126,103,99,99,99,103,126,124],
 E:[127,127,96,126,126,96,96,127,127],
 M:[99,119,127,127,107,99,99,99,99],
 A:[28,62,119,99,99,127,127,99,99],
 T:[127,127,28,28,28,28,28,28,28],
 R:[126,127,99,99,126,124,110,103,99]
}
function word(text,x,y,height,color,shadow){
 const unit=height/9
 for(const [dy,paint] of [[3,'#07091b'],[2,shadow],[1,shadow],[0,color]]){
  for(let row=0;row<height;row++){
   const offset=Math.floor((height-row)/7)
   for(let i=0;i<text.length;i++){
    const mask=glyphs[text[i]][Math.floor(row/unit)]
    for(let col=0;col<7;col++){
     if(!(mask & (64>>col)))continue
     const start=Math.round((8*i+col)*unit)
     box(x+offset+start,y+row+dy,Math.round((8*i+col+1)*unit)-start,1,paint)
    }
   }
  }
 }
}
// Text is drawn into the very same low-resolution buffer as the logo.
// The original controls stay in the DOM for focus, touch and screen readers.
function drawMenu(panel,rect,unit){
 const hot=el=>el.matches(':hover,:focus-visible')
 const center=(y,h)=>y+Math.floor((h-8*unit)/2)
 function text(value,x,y,color=cream,size=unit){
  for(const ch of value){
   const mask=pixelLetters.get(ch)||pixelLetters.get('?')
   for(let row=0;row<8;row++){
    const bits=mask.charCodeAt(row)
    for(let col=0;col<8;col++){
     if(bits&(128>>col))box(x+col*size,y+row*size,size,size,color)
    }
   }
   x+=(ch.charCodeAt(0)<128?4:8)*size
  }
 }
 function frame(x,y,w,h,border,fill){
  box(x,y,w,h,border)
  box(x+1,y+1,w-2,h-2,fill)
 }
 const first=panel.id==='title'
 const [left,sy,,sh]=rect(panel.querySelector('.step'))
 text(first?'STEP 1 / 2':'STEP 2 / 2',left,center(sy,sh),gold)
 text(first?'アプリを選ぶ':'ステージを選ぶ',left+48*unit,center(sy,sh))
 if(first){
  const [x,y,,h]=rect(panel.querySelector('.tag'))
  text('● 23:00  /  プレゼン前夜',x,center(y,h),gold)
 }else{
  const back=panel.querySelector('#back')
  const [x,y,,h]=rect(back)
  text(back.textContent,x,center(y,h),hot(back)?gold:'#d2d7ed')
  const name=panel.querySelector('#appName')
  const [nx,ny,nw,nh]=rect(name)
  const titleUnit=Math.max(1,Math.min(Math.floor(nh/8),Math.floor(nw/44)))
  text(name.textContent,nx,ny+Math.floor((nh-8*titleUnit)/2),cream,titleUnit)
 }
 for(const b of panel.querySelectorAll('.choices button')){
  const [x,y,w,h]=rect(b)
  const cy=y+Math.floor(h/2)
  const size=Math.min(h-4,16*unit)
  const bx=x+4*unit,by=cy-Math.floor(size/2)
  const color=getComputedStyle(b).getPropertyValue('--app').trim()
  box(x,y+2,w,h,'#090c23')
  frame(x,y,w,h,hot(b)?gold:'#535b81',hot(b)?'#303859':'#202644')
  box(bx,by,size,size,color)
  box(bx,by,size,1,'#ffffff55')
  const badge=b.querySelector('span').textContent
  text(badge,bx+Math.floor((size-badge.length*4*unit)/2),cy-4*unit)
  const tx=bx+size+4*unit
  const label=b.querySelector('small').textContent
  if(first){
   const wide=w>=164*unit
   const name=wide?b.dataset.app.replace(/[a-zA-Z]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+0xfee0)):b.dataset.app
   text(name,tx,cy-4*unit)
   text(label,x+w-55*unit,cy-4*unit,'#bcc4e3')
  }else{
   text(b.querySelector('div').firstChild.textContent,tx,cy-9*unit)
   text(label,tx,cy+unit,'#b9c1dd')
  }
  for(let i=-3;i<=3;i++)box(x+w-8*unit,cy+i*unit,(4-Math.abs(i))*unit,unit,gold)
 }
 if(!first){
  const os=panel.querySelector('select')
  const [x,y,w,h]=rect(os)
  frame(x,y,w,h,hot(os)?gold:'#606790','#1d2240')
  text(os.value,x+4*unit,center(y,h))
  for(let i=0;i<3;i++)box(x+w-(9-i)*unit,y+Math.floor(h/2)+i*unit,(5-2*i)*unit,unit,cream)
  const label=panel.querySelector('label')
  const [lx,ly,,lh]=rect(label)
  const checked=label.querySelector('input').checked
  frame(lx,center(ly,lh),7*unit,7*unit,hot(label)||label.matches(':focus-within')?gold:cream,checked?gold:ink)
  if(checked)text('x',lx+2*unit,center(ly,lh),ink)
  text('ヒントを隠す',lx+10*unit,center(ly,lh))
 }
}
function paintIntro(){
 if(intro.hidden)return
 const bounds=intro.getBoundingClientRect()
 const dpr=devicePixelRatio
 const stacked=bounds.width<=760
 const panel=intro.querySelector('section:not([hidden])')
 const scale=Math.max(1,stacked?
  Math.floor(dpr*Math.min(bounds.width/182,2)):
  Math.round(dpr*Math.min(bounds.width/480,bounds.height/270)))
 const dot=scale/dpr
 const unit=Math.max(1,Math.round(1.8/dot))
 document.documentElement.style.setProperty('--pixel',dot*unit+'px')
 const room=bounds.bottom-panel.getBoundingClientRect().bottom
 const width=Math.round(bounds.width*dpr),height=Math.round(bounds.height*dpr)
 const cols=Math.ceil(width/scale),rows=Math.ceil(height/scale)
 buffer.width=cols
 buffer.height=rows
 const ox=Math.round(cols*(stacked ? .5 : .746))-350
 const oy=stacked?
  rows-255-Math.round(Math.max(0,room*dpr/scale-190)*.25):
  rows-253-Math.max(10,Math.round((rows-240)*.36))
 c.save()
 c.translate(ox,oy)
 office(-ox,-oy,cols-ox,rows-oy,stacked)
 c.restore()
 function gridRect(el){
  const r=el.getBoundingClientRect()
  const snap=v=>Math.round(v*dpr/scale)
  return [snap(r.left-bounds.left),snap(r.top-bounds.top),snap(r.width),snap(r.height)]
 }
 if(!intro.querySelector('#title').hidden){
  const [x,y,w,h]=gridRect(intro.querySelector('h1'))
  const size=Math.floor(Math.min((h-5)/2,w/5.45))
  word('OFFICE',x,y,size,cream,'#817ca5')
  word('MASTER',x,y+size+3,size,gold,'#c66030')
 }
 const menu=panel.id!=='story'&&typeof pixelLetters!=='undefined'
 intro.classList.toggle('pixelMenu',menu)
 if(menu)drawMenu(panel,gridRect,unit)
 else for(const el of intro.querySelectorAll('button.primary,select,kbd')){
  const [x,y,w,h]=gridRect(el)
  if(!w)continue
  const primary=el.matches('button'),key=el.matches('kbd')
  if(primary)box(x,y+2,w,h,'#b85332')
  box(x,y,w,h,primary?'#ffe9a3':key?ink:'#606790')
  box(x+1,y+1,w-2,h-2,primary||key?gold:'#1d2240')
 }
 screenArt.width=width
 screenArt.height=height
 const output=screenArt.getContext('2d')
 output.imageSmoothingEnabled=false
 output.drawImage(buffer,0,0,cols*scale,rows*scale)
}
const artObserver=new ResizeObserver(paintIntro)
for(const el of document.querySelectorAll('#intro,#intro section,#intro h1,#intro button,#intro select,#intro kbd'))artObserver.observe(el)
window.addEventListener('resize',paintIntro)
let pendingPaint=false
function queuePaint(){
 if(pendingPaint||intro.hidden)return
 pendingPaint=true
 requestAnimationFrame(()=>{pendingPaint=false;paintIntro()})
}
for(const event of ['pointerover','pointerout','focusin','focusout','change'])intro.addEventListener(event,queuePaint)

document.fonts.ready.then(paintIntro)
paintIntro()
