// Draw the office at a fixed pixel resolution.
const c=document.querySelector('canvas').getContext('2d')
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
const sky=c.createLinearGradient(0,0,0,214)
;['#10152f','#202659','#584999','#ec819a'].forEach((s,i)=>sky.addColorStop(i/3,s))
box(0,0,480,270,sky)
for(let i=0;i<175;i++){
 let x=Math.floor(random()*480),y=Math.floor(random()*150)
 box(x,y,1,1,'#a3a0ef')
 if(i%12===0){box(x-1,y,3,1,cream);box(x,y-2,1,5,cream)}
}
disk(401,49,21,'#fff2ae10');disk(401,49,16,'#fff2ae18')
for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++)
 if(x*x+y*y<151&&(x-5)**2+(y+5)**2>115)box(401+x,49+y,1,1,cream)
for(let i=0;i<30;i++)box(Math.floor(random()*480),79+Math.floor(random()*71),10+Math.floor(random()*44),2,'#b39bf522')
for(let j=0;j<3;j++)for(let x=0;x<480;){
 const w=12+Math.floor(random()*25),y=105+j*29+Math.floor(random()*49),color=['#49477e','#303260','#1b2045'][j]
 box(x,y,w,218-y,color);box(x+3,y-4,w-10,4,color)
 if(random()<.45){box(x+6,y-18,1,16,color);box(x+6,y-18,1,2,'#ff747e')}
 for(let a=x+3;a<x+w-3;a+=5)for(let b=y+4;b<214;b+=7)
 box(a,b,2,3,random()<.22?['#ffba82','#ffdf8a','#93caff'][Math.floor(random()*3)]:'#747ac055')
 x+=w+2
}
for(let x of [248,444]){box(x,0,7,211,ink);box(x,0,1,211,'#474571')}
box(0,206,480,9,ink);box(0,208,480,2,'#544876')
box(0,215,480,55,'#50324a');box(0,215,480,3,'#a05a59')
for(let i=0;i<95;i++)box(Math.floor(random()*480),219+Math.floor(random()*51),Math.floor(random()*43),1,'#35233f')
const shade=c.createLinearGradient(0,0,317,0)
shade.addColorStop(0,'#101229');shade.addColorStop(.54,'#101229f9');shade.addColorStop(1,'#10122900')
box(0,0,320,270,shade)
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