const $=s=>document.querySelector(s)
const deck=[
 ['駅前に、朝のカフェを。','新店舗オープン計画　｜　企画チーム'],
 ['朝の駅前には、空白がある','近隣のカフェは、ほとんどが朝9時開店。\n通勤前の一杯を求める人に、居場所がない。'],
 ['朝7時、改札から徒歩1分','01　注文から90秒で提供\n02　片手で食べられる朝食セット\n03　事前注文で待ち時間を短縮'],
 ['開店までの3か月','4月　物件の契約と内装設計\n5月　スタッフ採用とメニュー開発\n6月　試験営業を経てグランドオープン'],
 ['まずは、1週間の試験出店へ','目標は、朝の2時間で100杯。\n利用者の声を集め、出店計画を磨きます。']
]
const tasks=[]
function add(page,label,keys,action){
 tasks.push({page,label,keys:keys.split(' '),action})
}
add(-1,'スライドマスターを開こう','Alt W M','master')
add(-1,'共通ヘッダーを太字にしよう','Ctrl+B','bold')
add(-1,'設定を確定して編集画面へ','Enter','apply')
add(0,'レイアウトの一覧を開こう','Alt H L','layout')
add(0,'「タイトル スライド」を選ぼう','Enter','cover')
deck.forEach(([title,body],i)=>{
 if(i)add(i,'新しいスライドを追加しよう','Ctrl+M','new')
 add(i,'タイトルを入力しよう','type','title')
 add(i,'タイトルをすべて選択しよう','Ctrl+A','select')
 add(i,'タイトルを太字にしよう','Ctrl+B','bold')
 add(i,'テキスト編集を抜けよう','Esc','exit')
 add(i,'次のボックスへ移動しよう','Tab','next')
 add(i,i?'本文を入力しよう':'サブタイトルを入力しよう','type','body')
})
let index,part,slides,started,paused,elapsed,miss,hints,reveal,finished,review,master,layout,selected,headingBold
const current=()=>tasks[index]
const blank=()=>({title:'',body:'',bold:false})
function start(){
 index=part=miss=hints=elapsed=0
 slides=[blank()]
 headingBold=finished=reveal=layout=selected=master=false
 started=performance.now()
 $('#intro').hidden=true
 $('#game').hidden=$('#home').hidden=false
 document.activeElement.blur()
 draw()
}
function clock(){
 if(!$('#game').hidden&&!finished&&!$('dialog').open)elapsed=performance.now()-started
 const left=180-Math.floor(elapsed/1000)
 $('time').textContent=left>0?String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):'時間外練習'
 $('time').className=left<=30?'warn':''
}
setInterval(clock,200)
function graphic(i){
 const art=[
 '',
 '<circle cx="60" cy="60" r="48" fill="#ffcb5a"/><path d="M60 25V60L30 60" fill="none" stroke="#202855" stroke-width="8"/><circle cx="60" cy="60" r="6" fill="#f65736"/>',
 '<path d="M83 47H112V66Q112 80 84 80" fill="none" stroke="#202855" stroke-width="8"/><path d="M12 40H91V64Q91 99 51 99T12 64" fill="#fa6845"/><path d="M5 104H100M33 12V28M51 6V28M69 12V28" stroke="#202855" stroke-width="6"/>',
 '<rect x="10" y="20" width="100" height="90" rx="8" fill="#ffca58"/><path d="M10 45H110M35 8V30M85 8V30" stroke="#202855" stroke-width="8"/><path d="M36 74L51 89L82 58" stroke="#202855" stroke-width="9" fill="none"/>',
 '<circle cx="60" cy="60" r="50" fill="#ff6844"/><path d="M30 58L52 80L91 39" stroke="white" stroke-width="12" fill="none"/>'
 ]
 return i?`<svg viewBox="0 0 120 120" aria-hidden="true">${art[i]}</svg>`:''
}
function slide(s,i,editing=false){
 const action=editing?current()?.action:''
 const field=k=>action===k?' edit':''
 return `<div class="sheet ${i===0&&s.cover?'cover':''}">
 <small style="font-weight:${(master||{}).bold||headingBold?900:400};${master&&!master.bold?'background:#ffdc99':''}">MORNING COFFEE　 /　 PROJECT PLAN</small>
 <div class="title${field('title')}" style="font-weight:${!master&&s.bold?900:400}"><span style="background:${editing&&selected?'#6599ff88':'transparent'}">${s.title}</span></div>
 <div class="body${field('body')}">${s.body}</div>${graphic(i)}<footer>0${i+1}　/　05</footer></div>`
}
function draw(){
 clock()
 $('#game').classList.toggle('finished',finished)
 const task=current(),i=finished?review:slides.length-1
 $('#stage').textContent=finished?'資料完成':index<5?'初期設定':i===0?'表紙':('スライド '+(i+1))
 $('#count').textContent=slides.filter(s=>s.complete).length+' / 5 枚'
 $('progress').max=tasks.length
 $('progress').value=index
 $('#bar').innerHTML='<b>企画提案.pptx</b>'+(master?'スライドマスター':part&&task?.keys[1]==='W'?'表示　 ›　 マスター表示':part&&task?.keys[1]==='H'?'ホーム　 ›　 レイアウト':'ホーム　　挿入　　デザイン　　表示')
 $('aside').innerHTML=slides.map((s,j)=>`<div class="slide ${j===i?'active':''}">${slide(s,j)}</div>`).join('')
 const paper=$('#paper')
 paper.className='slide'
 if(master)paper.innerHTML=slide(master,0)
 else if(layout)paper.innerHTML='<div class="sheet"><small>レイアウト</small><div class="title edit">タイトル スライド</div><div class="body">タイトルとコンテンツ<br>白紙</div></div>'
 else if(index===0)paper.innerHTML='<div class="sheet"><div class="title">新しいプレゼンテーション</div><div class="body">マスターは未設定です</div></div>'
 else paper.innerHTML=slide(slides[i],i,!finished)
 if(finished)return result()
 const typing=task.keys[0]==='type',hide=$('#hard').checked&&!reveal&&!typing
 let tip=typing?'好きな文字を連打すると、自動で文章に変わります':task.keys.length>1?'左から順番に押す（Alt は押して離す）':task.keys[0].includes('+')?'＋ は同時押し':'表示されたキーを押す'
 if(task.action==='apply')tip='ゲーム内の確定操作です'
 const keys=task.keys.map((key,j)=>`<button class="${j<part?'done':''}" ${j!==part?'disabled':''}>${typing?'文字入力　'+slides[i][task.action].length+' / '+deck[i][task.action==='title'?0:1].length:key.replace('+',' + ')}</button>`).join(' → ')
 $('#prompt').innerHTML=`<h2>${task.label}</h2><div class="keys">${hide?'<button>ヒントを見る</button>':keys}</div><p>${hide?'覚えたキーを押してみよう':tip}</p>`
 $('.keys button:not(:disabled)').onclick=()=>{
 if(hide){reveal=true;hints++;draw()}else input(task.keys[part])
 }
}
function input(key){
 const t=current(),s=slides.at(-1)
 if(t.keys[part]!==key){
 miss++
 $('#prompt p').innerHTML='<span class="warn">もう一度！　'+(part?'次のキーを押そう':'操作を確認しよう')+'</span>'
 return
 }
 if(++part<t.keys.length)return draw()
 part=0
 switch(t.action){
 case 'master':master={title:'スライドマスター',body:'共通の書式を設定します'};break
 case 'apply':headingBold=master.bold;master=false;break
 case 'layout':layout=true;break
 case 'cover':layout=false;s.cover=true;break
 case 'new':slides.push(blank());break
 case 'select':selected=true;break
 case 'bold':(master||s).bold=true;break
 case 'exit':selected=false;break
 case 'title':case 'body':{
 const k=t.action,target=deck[t.page][k==='title'?0:1]
 s[k]=target.slice(0,s[k].length+(k==='title'?2:4))
 if(s[k]!==target)return draw()
 if(k==='body')s.complete=true
 break
 }
 }
 reveal=false
 if(++index===tasks.length){
 clock();finished=true;review=slides.length-1
 }
 draw()
}
function result(){
 $('#prompt').innerHTML=`<h2>${elapsed<180000?'CLEAR!　プレゼンに間に合った！':'CLEAR!　時間外で完成。次は3分以内に挑戦しよう'}</h2>
 <p>所要時間 ${(elapsed/1000).toFixed(1)} 秒　｜　ミス ${miss} 回　｜　${$('#hard').checked?'ヒント '+hints+' 回':'ガイドあり'}</p>
 <div class="result">${slides.map((_,i)=>`<button data-page="${i}" ${i===review?'disabled':''}>${i+1}</button>`).join('')}</div>
 <button class="primary" id="retry">もう一度　Enter</button>`
 document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{review=Number(b.dataset.page);draw()})
 $('#retry').onclick=start
}
$('#start').onclick=start
$('#home').onclick=()=>{
 $('#game').hidden=$('#home').hidden=true
 $('#intro').hidden=false
 document.activeElement.blur()
}
$('#help').onclick=()=>{paused=performance.now();$('dialog').showModal()}
$('dialog').onclose=()=>{started+=performance.now()-paused;document.activeElement.blur()}
document.addEventListener('keydown',e=>{
 if($('dialog').open||e.metaKey)return
 const k=e.key
 if(!$('#intro').hidden||finished){
 if(k==='Enter'&&!e.repeat&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();start()}
 return
 }
 if(['Control','Shift','CapsLock'].includes(k))return
 const letter=/^Key[A-Z]$/.test(e.code)?e.code.slice(-1):k
 if(e.ctrlKey&&!['A','B','M'].includes(letter))return
 if(e.altKey&&!['Alt','W','M','H','L'].includes(letter))return
 if(k.startsWith('F')&&k.length>1&&/^F\d+$/.test(k))return
 e.preventDefault()
 if(e.repeat||e.isComposing&&current().keys[0]!=='type')return
 const typing=current().keys[0]==='type'
 if(typing&&!e.ctrlKey&&!e.altKey&&(k.length===1||/^Key|^Digit/.test(e.code)))input('type')
 else input(e.ctrlKey?'Ctrl+'+letter:k==='Escape'?'Esc':letter)
})