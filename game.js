const $=s=>document.querySelector(s)
const proposal=[
 ['駅前に、朝のカフェを。','新店舗オープン計画　｜　企画チーム'],
 ['朝の駅前には、空白がある','近隣のカフェは、ほとんどが朝9時開店。\n通勤前の一杯を求める人に、居場所がない。'],
 ['朝7時、改札から徒歩1分','01　注文から90秒で提供\n02　片手で食べられる朝食セット\n03　事前注文で待ち時間を短縮'],
 ['開店までの3か月','4月　物件の契約と内装設計\n5月　スタッフ採用とメニュー開発\n6月　試験営業を経てグランドオープン'],
 ['まずは、1週間の試験出店へ','目標は、朝の2時間で100杯。\n利用者の声を集め、出店計画を磨きます。']
]
const levels=[
 {name:'提案スライド',stamp:'23:00',limit:180,format:'slides',pages:proposal,
 chapter:'明日の朝、君が発表だ。',
 scene:'終電まであと少し。パソコンを閉じかけた瞬間、店長からメッセージが届いた。',
 message:'「駅前の空き店舗、明朝の会議で借り手が決まるって。例の朝カフェの案、出してみない？」'},
 {name:'告知ポスター',stamp:'00:15',limit:120,format:'poster',
 chapter:'駅前で、足を止めてもらえ。',
 scene:'提案書を送ると、店長からすぐに返信が来た。どうやら、もう一仕事あるらしい。',
 message:'「会議で店の雰囲気も見せたいな。駅に貼る開店告知と、店頭のメニュー、両方お願い！」',
 pages:[
 ['朝7時、駅前で。','MORNING COFFEE','6月1日　試験オープン','東口から徒歩1分　｜　7:00 – 10:00'],
 ['焼きたての朝。','TOAST & COFFEE','厚切りトーストと深煎りコーヒー','朝限定セット　税込 550円']
 ]},
 {name:'配布資料',stamp:'02:40',limit:150,format:'handout',
 chapter:'最後に、手元に残る一冊を。',
 scene:'プリンターの横に、店長が残した走り書きを見つけた。会議には商店街の人たちも来るらしい。',
 message:'「質問が出そうな数字と運営の流れをまとめておいて。朝一番で、参加者に配ろう」',
 pages:[
 ['出店のねらい','01　駅前の朝を変える','朝9時より前に開く店が少ない東口。通勤途中に立ち寄れる小さなカフェを、まずは1週間だけ開きます。','営業時間　7:00 – 10:00'],
 ['試験営業の目標','02　何を測るか','最初の2時間で100杯が目標です。30分ごとの注文数と待ち時間を記録し、混み合う時間帯を調べます。','提供時間　1杯あたり90秒以内'],
 ['運営スケジュール','03　開店までの準備','4月に物件を決め、5月は採用と試作へ。6月の試験営業後、来店者の声と販売数から本出店を判断します。','次回会議　6月10日　午前9時']
 ]}
]
$('#os').selectedIndex=/Mac|iPhone|iPad/.test(navigator.platform)?1:0
levels.forEach(l=>l.app='PowerPoint')
levels.push(...practiceLevels)
let level,mac,deck,tasks,stageNo,lesson
const summaries=[
 'マスター設定・表紙・スライド追加',
 '中央揃え・斜体・告知文の入力',
 '小見出し・下線・ページ作成',
 '文字色・上付きと下付き・図形の複製',
 '空白の表に入力・移動・修正',
 'フィルター・数式コピー・合計',
 '絶対参照・集計範囲の修正と検算',
 '見出し・中央揃え・行間調整',
 '切り取り・貼り付け・改ページ'
]
const appButtons=[...document.querySelectorAll('#apps button')]
function showPanel(id){
 for(const section of document.querySelectorAll('#intro section'))section.hidden=section.id!==id
 $('#intro').hidden=false
 $('#game').hidden=true
 $('#home').hidden=id!=='story'
 document.activeElement.blur()
 window.scrollTo(0,0)
 paintIntro()
}
function chooseApp(app,restore){
 $('#appName').textContent=app
 $('#stages').dataset.program=app
 const list=$('#level')
 list.replaceChildren()
 levels.forEach((item,n)=>{
  if(item.app!==app)return
  const button=document.createElement('button')
  button.dataset.stage=n
  button.innerHTML=`<span>0${list.childElementCount+1}</span><div>${item.name}<small>${summaries[n]}</small></div>`
  button.onclick=()=>story(n)
  list.append(button)
 })
 showPanel('stages')
 if(restore!==undefined)list.querySelector('[data-stage="'+restore+'"]').focus()
}
appButtons.forEach(b=>b.onclick=()=>chooseApp(b.dataset.app))
function backToApps(){
 showPanel('title')
 appButtons.find(b=>b.dataset.app===$('#appName').textContent).focus()
}
$('#back').onclick=backToApps
function story(n){
 stageNo=n
 level=levels[n]

 mac=$('#os').selectedIndex===1
 lesson=level.lesson?makeLesson(level,mac):null
 deck=level.pages
 $('#stamp').textContent=level.stamp+'　 /　 '+level.app+'　0'+levels.slice(0,n+1).filter(l=>l.app===level.app).length
 $('#chapter').textContent=level.chapter
 $('#scene').textContent=level.scene
 $('#message').textContent=level.message
 $('#quota').textContent=level.name+'　'+(lesson?lesson.steps.length+'操作':deck.length+'枚')+'　 /　 '+level.limit+'秒'
 showPanel('story')
}
function buildTasks(){
 tasks=[]
 function add(page,label,keys,action,field){
  tasks.push({page,label,keys:keys.split(' '),action,field})
 }
 const mod=mac?'⌘':'Ctrl'
 if(!stageNo){
  add(0,'スライドマスターを開こう',mac?'⌘+⌥+1':'Alt W M','master')
  add(0,'共通ヘッダーを太字にしよう',mod+'+B','bold')
  add(0,'通常表示に戻ろう',mac?'⌘+1':'Enter','apply')
  add(0,mac?'「ホーム」からレイアウトを開こう':'レイアウトの一覧を開こう',mac?'Enter':'Alt H L','layout')
  add(0,'「タイトル スライド」を選ぼう','Enter','cover')
 }
 deck.forEach((page,i)=>{
  if(i)add(i,'新しいスライドを追加しよう',mac?'⌘+⇧+N':'Ctrl+M','new')
  const names=stageNo===1?['キャッチコピー','英字ロゴ','告知文','店舗情報']:stageNo===2?['タイトル','小見出し','本文','重要事項']:['タイトル',i?'本文':'サブタイトル']
  page.forEach((_,field)=>{
   const name=names[field]
   if(field){
    add(i,'テキスト編集を抜けよう','Esc','exit')
    add(i,'次のボックスへ移動しよう','Tab','next')
   }
   add(i,name+'を入力しよう','type','type',field)
   if(!field||stageNo===1||stageNo===2&&field!==2){
    add(i,name+'をすべて選択しよう',mod+'+A','select',field)
    if(!field||stageNo===2&&field===1)add(i,name+'を太字にしよう',mod+'+B','bold',field)
    if(stageNo===1){
     add(i,name+'を中央揃えにしよう',mod+'+E','center',field)
     if(field===1)add(i,'英字ロゴを斜体にしよう',mod+'+I','italic',field)
    }
    if(stageNo===2&&field===3)add(i,'重要事項に下線を引こう',mod+'+U','underline',field)
   }
  })
 })
}
let index,part,slides,started,paused,elapsed,miss,hints,reveal,finished,review,master,layout,selected,headingBold
const current=()=>tasks[index]
const blank=()=>({fields:deck[0].map(()=>({text:''}))})
function start(){
 mac=$('#os').selectedIndex===1
 if(level.lesson){
  lesson=makeLesson(level,mac)
  tasks=lesson.steps
 }else buildTasks()
 $('#editor').hidden=!!lesson
 $('#practice').hidden=!lesson
 $('#practice').dataset.program=level.app
 $('#game').dataset.format=level.format||'practice'
 index=part=miss=hints=elapsed=0
 slides=lesson?[]:[blank()]
 headingBold=finished=reveal=layout=selected=master=false
 started=performance.now()
 $('#intro').hidden=$('#story').hidden=true
 $('#game').hidden=$('#home').hidden=false
 document.activeElement.blur()
 draw()
}
function clock(){
 if($('#game').hidden)return
 if(!finished&&!$('dialog').open)elapsed=performance.now()-started
 const left=level.limit-Math.floor(elapsed/1000)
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
 const field=j=>{
  const data=s.fields[j]
  const active=editing&&current()?.field===j
  const styles=['bold','center','italic','underline'].filter(k=>data[k]).join(' ')
  return `<div class="field f${j} ${styles} ${active&&!selected?'edit':''}"><span class="${active&&selected?'selected':''}">${data.text}</span></div>`
 }
 if(stageNo===1)return `<div class="print promo p${i}"><small>STATION EAST　 /　 0${i+1}</small>${field(0)}${graphic(2)}${field(1)}${field(2)}${field(3)}</div>`
 if(stageNo===2)return `<div class="print notes"><small>MORNING COFFEE　 /　 0${i+1}</small>${field(0)}${field(1)}${field(2)}${field(3)}<footer>MEMO</footer></div>`
 return `<div class="sheet ${i===0&&s.cover?'cover':''}">
 <small style="font-weight:${headingBold?900:400}">MORNING COFFEE　 /　 PROJECT PLAN</small>
 ${field(0)}${field(1)}${graphic(i)}<footer>0${i+1}　/　05</footer></div>`
}
function draw(){
 clock()
 $('#game').classList.toggle('finished',finished)
 const task=current(),i=finished?review:slides.length-1
 $('#stage').textContent=level.app+'　'+level.name
 $('progress').max=tasks.length
 $('progress').value=index
 if(lesson){
  $('#count').textContent=index+' / '+tasks.length
  const ext={Word:'docx',Excel:'xlsx',PowerPoint:'pptx'}[level.app]
  $('#practice').innerHTML=`<div class="ribbon"><b>${level.name}.${ext}</b><span>ホーム　　挿入　　${level.app==='Excel'?'数式　　データ':'レイアウト'}</span></div><div class="workspace">${lesson.render()}</div>`
  return promptTask(task,i)
 }
 $('#count').textContent=slides.filter(s=>s.complete).length+' / '+deck.length+' 枚'
 $('#bar').innerHTML='<b>'+level.name+'.pptx</b>'+(master?'スライドマスター':part&&task?.keys[1]==='W'?'表示　 ›　 マスター表示':part&&task?.keys[1]==='H'?'ホーム　 ›　 レイアウト':'ホーム　　挿入　　デザイン　　表示')
 $('aside').innerHTML=slides.map((s,j)=>`<div class="slide ${j===i?'active':''}">${slide(s,j)}</div>`).join('')
 const paper=$('#paper')
 paper.className='slide'
 if(master)paper.innerHTML=`<div class="sheet"><small style="font-weight:${master.bold?900:400}" class="selected">MORNING COFFEE　 /　 PROJECT PLAN</small><div class="title">スライドマスター</div><div class="body">共通の書式を設定します</div></div>`
 else if(layout)paper.innerHTML='<div class="sheet"><small>レイアウト</small><div class="title edit">タイトル スライド</div><div class="body">タイトルとコンテンツ<br>白紙</div></div>'
 else if(!stageNo&&index===0)paper.innerHTML='<div class="sheet"><div class="title">新しいプレゼンテーション</div><div class="body">マスターは未設定です</div></div>'
 else paper.innerHTML=slide(slides[i],i,!finished)
 promptTask(task,i)
}
function promptTask(task,i){
 if(finished)return result()
 const typing=task.keys[0]==='type',hide=$('#hard').checked&&!reveal&&!typing
 let tip=typing?'好きな文字を連打すると、自動で文章に変わります':task.keys.length>1?'左から順番に押す（Alt は押して離す）':task.keys[0].includes('+')?'＋ は同時押し':'表示されたキーを押す'
 if((task.action==='apply'&&!mac)||(task.action==='layout'&&mac))tip='ゲーム内のメニュー操作です'
 if(mac&&['new','master','apply'].includes(task.action))tip='ブラウザと競合するため、画面のキーをクリック推奨'
 if(mac&&task.action==='new')tip='新規ウィンドウが開く場合は画面のキーをクリック'
 if(task.tip)tip=task.tip
 if(task.exact)tip='半角で見本どおりに入力。英字は小文字でもOK。画面のキーでも入力できます。'
 if(!typing&&task.keys.length>1&&task.keys[0]!=='Alt')tip='左から順に押します。＋ は同時押しです'
 if(!typing&&/^(⌘|Ctrl)\+(⇧\+)?(T|N|D|U|E|5|1|=)$/.test(task.keys[part])&&!tip.includes('ブラウザ'))tip+='　／　ブラウザと競合する場合は画面のキーをクリック'
 const typed=typing?(lesson?task.typed:slides[i].fields[task.field].text.length):0
 const length=typing?(lesson?task.total:deck[i][task.field].length):0
 const keys=task.keys.map((key,j)=>`<button class="${j<part?'done':''}" ${j!==part?'disabled':''}>${typing?(task.exact?'次の文字　'+task.exact[typed]+'　':'文字入力　')+typed+' / '+length:key.replaceAll('+',' + ')}</button>`).join(' → ')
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
 if(lesson){
  const done=t.run()
  if(t.keys[0]==='type'&&!done)return draw()
 }else{
 switch(t.action){
 case 'master':master={title:'スライドマスター',body:'共通の書式を設定します'};break
 case 'apply':headingBold=master.bold;master=false;break
 case 'layout':layout=true;break
 case 'cover':layout=false;s.cover=true;break
 case 'new':slides.push(blank());break
 case 'select':selected=true;break
 case 'bold':case 'center':case 'italic':case 'underline':
  if(master)master.bold=true
  else s.fields[t.field][t.action]=true
  break
 case 'exit':selected=false;break
 case 'type':{
  const field=s.fields[t.field],target=deck[t.page][t.field]
  field.text=target.slice(0,field.text.length+(stageNo===1?1:stageNo===2?2:t.field?4:2))
  if(field.text!==target)return draw()
  break
 }
 }
 if(tasks[index+1]?.page!==t.page){s.complete=true;selected=false}
 }
 reveal=false
 if(++index===tasks.length){
 clock();finished=true;review=slides.length-1
 }
 draw()
}
function advance(){
 if(levels[stageNo+1]?.app===level.app)story(stageNo+1)
 else home()
}
function result(){
 const last=levels[stageNo+1]?.app!==level.app
 $('#prompt').innerHTML=`<h2>${level.name+' 完成！'}</h2>
 <p>${elapsed<level.limit*1000?'時間内クリア':'時間外で完成'}　${(elapsed/1000).toFixed(1)} 秒　｜　ミス ${miss} 回　｜　${$('#hard').checked?'ヒント '+hints+' 回':'ガイドあり'}</p>
 <div class="result">${slides.map((_,i)=>`<button data-page="${i}" ${i===review?'disabled':''}>${i+1}</button>`).join('')}<button id="retry">再挑戦</button>
 <button class="primary" id="advance">${last?'ステージ選択':'次のステージへ'}　Enter</button></div>`
 document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{review=Number(b.dataset.page);draw()})
 $('#retry').onclick=start
 $('#advance').onclick=advance
}
$('#go').onclick=start
$('#home').onclick=home
function home(){
 chooseApp(level.app,stageNo)
}
$('#help').onclick=()=>{paused=performance.now();$('dialog').showModal()}
$('dialog').onclose=()=>{started+=performance.now()-paused;document.activeElement.blur()}
document.addEventListener('keydown',e=>{
 if($('dialog').open)return
 const k=e.key
 if(!$('#intro').hidden||finished){
  const panel=$('#intro section:not([hidden])')
  const buttons=panel?[...panel.querySelectorAll('.choices button')]:[]
  if(k==='Escape'&&!e.repeat){
   if(panel?.id==='stages')backToApps()
   else if(panel?.id==='story')home()
   return
  }
  if(document.activeElement.matches('select,input'))return
  if(buttons.length&&['ArrowUp','ArrowDown'].includes(k)){
   e.preventDefault()
   const i=buttons.indexOf(document.activeElement)
   const next=k==='ArrowDown'?i+1:i<0?buttons.length-1:i-1
   buttons[(next+buttons.length)%buttons.length].focus()
  }
  if(k==='Enter'&&!e.repeat&&!document.activeElement.matches('button')){
   e.preventDefault()
   if(buttons.length)buttons[0].click()
   else if(panel?.id==='story')start()
   else advance()
  }
  return
 }
 if(['Control','Shift','Meta','CapsLock'].includes(k)||mac&&k==='Alt')return
 const expected=current().keys[part]
 const symbols={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Escape:'Esc'}
 let letter=symbols[k]||(/^(Key[A-Z]|Digit[0-9])$/.test(e.code)?e.code.at(-1):k)
 if(e.code==='Period'&&e.shiftKey)letter='>'
 if(e.code==='Equal'||k==='='||k==='+')letter='='
 if(expected.endsWith('+=')&&k==='='&&e.shiftKey&&!expected.includes('Shift')&&!expected.includes('⇧')){
  if(expected===(e.ctrlKey?'Ctrl+=':e.altKey?'Alt+=':'')){e.preventDefault();if(!e.repeat)input(expected);return}
 }
 const sequential=current().keys[0]==='Alt'
 const combo=[e.metaKey&&'⌘',e.ctrlKey&&'Ctrl',e.altKey&&!sequential&&k!=='Alt'&&(mac?'⌥':'Alt'),e.shiftKey&&(mac?'⇧':'Shift'),letter].filter(Boolean).join('+')
 if((e.ctrlKey||e.metaKey||e.altKey)&&!tasks.some(t=>t.keys.includes(combo))&&k!=='Alt')return
 if(/^F\d+$/.test(k)&&k!==expected)return
 e.preventDefault()
 if(e.repeat)return
 if(current().exact&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  const match=k.toUpperCase()===current().exact[current().typed]
  input(match?'type':'wrong')
  if(!match)$('#prompt p').innerHTML='<span class="warn">次は「'+current().exact[current().typed]+'」です。半角で入力してください。</span>'
  return
 }
 if(current().keys[0]==='type'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(k.length===1||/^Key|^Digit/.test(e.code)))input('type')
 else if(k!=='Alt'||sequential)input(combo)
})
