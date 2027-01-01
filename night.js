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
// Monitor and presentation
box(280,223,135,6,ink);box(336,188,22,34,ink);box(340,201,14,17,'#464366')
box(320,218,54,6,ink);box(323,218,48,2,'#777398')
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
// Keyboard, mouse, mug
for(let y=0;y<17;y++){let d=Math.floor(y/3);box(294-d,234+y,106+2*d,1,ink)}
for(let i=0;i<3;i++)for(let j=0;j<13;j++)box(297+j*8-i,236+i*4,7,3,j===12?gold:'#aca4c5')
box(322,246,43,2,cream);disk(429,241,8,ink);box(423,234,13,11,'#b3aecb');box(429,234,1,5,ink)
box(237,234,39,4,ink);box(233,211,15,17,ink);box(236,214,10,11,'#6c4051')
box(242,206,29,29,ink);box(245,209,23,22,'#eb7548');box(245,209,19,21,gold);box(245,209,23,3,'#612f38')
box(252,218,9,5,cream);box(254,223,5,2,cream)
for(let i=0;i<17;i++)box(256+Math.round(Math.sin(i/3)*2),185+i,2,1,'#ffecd497')
for(let [x,y] of [[438,179],[450,163],[467,169],[477,185],[442,193]]){
 line(458,207,x,y,'#194048',3);line(458,202,x,y,'#3b967e',5);line(459,203,x,y,'#74cf9c',2)
}
box(444,201,31,26,ink);box(447,204,25,20,'#8377b8');box(447,204,25,4,'#c0aee2');box(465,209,7,15,'#54477b')
if(stacked){
 const fade=c.createLinearGradient(0,0,0,94)
 fade.addColorStop(0,'#101229')
 fade.addColorStop(1,'#10122900')
 box(left,top,right-left,94-top,fade)
}
}

// Seven-column glyph masks. Rasterize the slant one scanline at a time.
const glyphs={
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
function paintIntro(){
 if(intro.hidden)return
 const bounds=intro.getBoundingClientRect()
 const dpr=devicePixelRatio
 const stacked=bounds.width<=760
 const panel=intro.querySelector('section:not([hidden])')
 const room=bounds.bottom-panel.getBoundingClientRect().bottom
 const scale=Math.max(1,stacked?
  Math.floor(dpr*Math.min(bounds.width/200,room/184)):
  Math.round(dpr*Math.min(bounds.width/480,bounds.height/270)))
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
  word('SLIDE',x,y,size,cream,'#817ca5')
  word('MASTER',x,y+size+3,size,gold,'#c66030')
 }
 for(const el of intro.querySelectorAll('button,select,kbd')){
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
document.fonts.ready.then(paintIntro)
paintIntro()
