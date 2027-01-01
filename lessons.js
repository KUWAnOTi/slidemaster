// Each lesson owns its document and changes it only after a correct operation.
const practiceLevels=[
 {app:'PowerPoint',name:'書式と図形',stamp:'03:10',limit:120,lesson:designLesson,
 chapter:'数字で伝える、店のこだわり。',
 scene:'「広さは25m2、CO2排出量は20%削減」。設計担当から最後の一枚が届いた。',
 message:'「単位を正しく整えて、見出しと図形も読みやすくしてくれる？」'},
 {app:'Excel',name:'基本① 表を作る',stamp:'07:00',limit:150,lesson:entryLesson,
 chapter:'白紙から、最初の売上表を。',
 scene:'試験営業が始まった。手元にあるのはコーヒーとトーストの注文メモだけ。',
 message:'「まずは自分で見出しと数字を入れよう。最後に価格の修正もお願い！」'},
 {app:'Excel',name:'基本② 売上を集計',stamp:'10:00',limit:120,lesson:totalLesson,
 chapter:'今日の売上、いくら？',
 scene:'朝の営業が終わった。自分で記録した単価と注文数を使って、売上表を完成させよう。',
 message:'「掛け算は一度だけ。あとは式を下までコピーして、合計を出してね」'},
 {app:'Excel',name:'応用 AIの表を修正',stamp:'11:30',limit:150,lesson:auditLesson,
 chapter:'AIが作った表、合計が変だ。',
 scene:'全品10%引きの日。AIの表では、2行目から割引が消え、合計にも最後の商品が入っていない。',
 message:'「割引率はE2で固定。合計は3品すべてが対象だよ。数式バーで確かめてから直そう」'},
 {app:'Word',name:'案内状の作成',stamp:'14:00',limit:100,lesson:letterLesson,
 chapter:'商店街の皆さんをご招待。',
 scene:'試験営業に協力してくれた人たちへ、お礼も兼ねて試食会の案内を送ることになった。',
 message:'「見出し、本文、日時の順に書いて、読みやすい案内状にしてね」'},
 {app:'Word',name:'原稿の編集',stamp:'16:30',limit:90,lesson:editLesson,
 chapter:'印刷前、最後のひと手間。',
 scene:'試食会の案内と申込票が一枚に混ざっている。印刷に回す前に整えよう。',
 message:'「会場は両方に載せて、締切は申込票へ移動。申込票だけ切り離せるようにしてね」'}
]
function makeLesson(level,mac){
 const steps=[]
 const mod=mac?'⌘':'Ctrl'
 const shift=mac?'⇧':'Shift'
 function add(label,keys,run,tip=''){
  const task={label,keys:keys.split(' '),run,tip,action:'practice'}
  steps.push(task)
  return task
 }
 function type(label,value,write){
  const exact=level.app==='Excel'&&/^[=0-9]/.test(value)
  const task={label,keys:['type'],action:'practice',typed:0,total:value.length,exact:exact?value:''}
  task.run=()=>{
   task.typed=Math.min(task.total,task.typed+(exact?1:2))
   write(value.slice(0,task.typed))
   return task.typed===task.total
  }
  steps.push(task)
 }
 const render=level.lesson({add,type,mod,shift,mac})
 return {steps,render}
}
function designLesson({add,mod,shift,mac}){
 let bold=false,large=false,color=false,palette=false,sup=false,sub=false,wide=false,copy=false
 let target='title',clip='',first='',second='',source='計画値'
 function step(label,key,run,tip){
  add(label,key,run,tip).target=target
 }
 step('見出しを太字にする',mod+'+B',()=>bold=true)
 step('見出しを一段階大きくする',mod+'+'+shift+'+>',()=>large=true,'Shift を押しながらピリオド（.）を押します')
 step('文字色を選ぶメニューを開く',mac?'⌘+T':'Alt H F C',()=>palette=true,mac?'フォント画面から色を選びます。ブラウザでは下のキーをクリック':'Alt、H、F、C を順に押します')
 step('アクセントカラーのオレンジを適用','Enter',()=>{color=true;palette=false},'ゲーム内で選択中の文字色を確定します')
 target='area'
 step('面積の「2」を上付き文字にする',mac?'⌘+Ctrl+⇧+=':'Ctrl+Shift+=',()=>sup=true,'英語配列の = キーを使用。ブラウザの拡大と重なる場合は画面のキーをクリック')
 target='gas'
 step('CO₂の「2」を下付き文字にする',mac?'⌘+Ctrl+=':'Ctrl+=',()=>sub=true)
 target='box'
 step('図形の幅を広げる',shift+'+→',()=>wide=true,'図形を選択して Shift と方向キーを同時に押します')
 step('図形を複製する',mod+'+D',()=>copy=true)
 step('複製を取り消す',mod+'+Z',()=>{copy=false})
 step('複製をやり直す',mod+'+Y',()=>copy=true)
 target='source'
 step('注記の「計画値」を切り取る',mod+'+X',()=>{clip=source;source=''})
 target='first'
 step('左の図形に貼り付ける',mod+'+V',()=>first=clip)
 step('左の図形の文字をコピー',mod+'+C',()=>clip=first)
 target='second'
 step('右の図形にも貼り付ける',mod+'+V',()=>second=clip)
 return ()=>{
  const mark=(id,html)=>!finished&&current().target===id?'<span class="focus">'+html+'</span>':html
  return `<div class="design"><small>MORNING COFFEE　 /　 STORE DESIGN <span style="float:right">${mark('source',source)}${!finished&&clip?'　クリップボード　'+clip:''}</span></small>
  <div style="font-size:${large?6:5}cqw;font-weight:${bold?900:400};color:${color?'#ce4926':'inherit'}">${mark('title','小さな店で、環境に配慮。')}</div>
  <div class="facts"><div>店舗面積<br><b>25 m${mark('area',sup?'<sup>2</sup>':'2')}</b></div><div>排出量<br><b>CO${mark('gas',sub?'<sub>2</sub>':'2')} −20%</b></div></div>
  <div class="shapes">${mark('box','<i style="width:'+(wide?32:22)+'cqw">'+mark('first',first||'　')+'</i>')}${copy?'<i style="width:32cqw">'+mark('second',second||'　')+'</i>':''}</div>
  ${palette?'<div class="palette">フォントの色　🟧 オレンジ ✓</div>':''}</div>`
 }
}
const products=['コーヒー','トースト','紅茶']
const prices=[350,500,300],units=[12,8,5]
function sheet(cells){
 const state={at:'A1',formula:'',note:'',editing:false}
 function move(at){state.at=at;state.formula='';state.editing=false}
 function render(){
  const [from,to=from]=state.at.split(':')
  const count=cells[0].length
  const letters='ABCDE'.slice(0,count).split('')
  const table=cells.map((row,i)=>'<tr><th>'+(i+1)+'</th>'+row.map((v,j)=>{
   const address=letters[j]+(i+1)
   const active=!finished&&letters[j]>=from[0]&&letters[j]<=to[0]&&i+1>=+from.slice(1)&&i+1<=+to.slice(1)
   return `<td class="${active?'cell ':''}${state.bold&&i===0?'headerRow':''}">${v}${state.filter&&!i?' ▾':''}</td>`
  }).join('')+'</tr>').join('')
  return `<div class="gridview"><div class="formula"><b>${state.at}</b><em>fx</em> ${state.formula||cells[+from.slice(1)-1][letters.indexOf(from[0])]}${state.editing?'▏':''}</div>
  <table><thead><tr><th></th>${letters.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${table}</tbody></table>
  <div class="sheetNote">${state.note}</div></div>`
 }
 return {state,move,render}
}
function entryLesson({add,type,mod,shift,mac}){
 const cells=Array.from({length:5},()=>Array(4).fill(''))
 const {state,move,render}=sheet(cells)
 state.note='注文メモ　コーヒー 350円 × 12杯　／　トースト 550円 × 8皿'
 const values=[['商品','単価','数量','売上'],['コーヒー','350','12'],['トースト','550','8']]
 values.forEach((row,i)=>row.forEach((v,j)=>{
  const addr='ABCD'[j]+(i+1)
  type(addr+' に「'+v+'」を入力',v,text=>cells[i][j]=text)
  if(j<row.length-1)add('右のセルへ移動','Tab',()=>move('ABCD'[j+1]+(i+1)))
  else if(!i){
   add('左端まで見出しを選択',mod+'+'+shift+'+←',()=>move('A1:D1'))
   add('見出しを太字にする',mod+'+B',()=>state.bold=true)
   add('D2へ移動','↓',()=>move('D2'))
   add('左端のA2へ移動',mod+'+←',()=>move('A2'))
  }else if(i===1)add('次の行の先頭へ移動','Enter',()=>move('A3'),'Tab で横に進んだ後の Enter で次の行へ')
 }))
 add('単価のセル B3 に戻る','←',()=>{move('B3');state.note='値札を訂正　トーストは 550円 → 500円'})
 add('セルの中身を編集する',mac?'Ctrl+U':'F2',()=>state.editing=true)
 add('末尾の「0」を選択',shift+'+←',()=>{state.editing=false;state.formula='55【0】'})
 add('左へ選択を広げて「50」を選択',shift+'+←',()=>state.formula='5【50】')
 type('「00」に書き換える','00',v=>{cells[2][1]='5'+v;state.formula=cells[2][1]})
 add('500円で確定','Enter',()=>{move('B4');state.note='入力完了　次は売上を計算しよう'})
 return render
}
function totalLesson({add,type,mod,shift,mac}){
 const cells=[['商品','単価','数量','売上'],...products.map((p,i)=>[p,prices[i],units[i],'']),['合計','','','']]
 const {state,move,render}=sheet(cells)
 move('D2');state.bold=true;state.note='売上 ＝ 単価 × 数量'
 add('絞り込み用のフィルターを付ける',mac?'⌘+⇧+F':'Ctrl+Shift+L',()=>{state.filter=true;state.note='見出しの ▾ で商品を絞り込めます'})
 add('フィルターを外して計算へ',mac?'⌘+⇧+F':'Ctrl+Shift+L',()=>{state.filter=false;state.note='売上 ＝ 単価 × 数量'})
 type('D2 に =B2*C2 を入力','=B2*C2',v=>state.formula=v)
 add('売上の数式を確定','Enter',()=>{cells[1][3]=cells[1][1]*cells[1][2];move('D3')})
 add('数式の入ったセルに戻る','↑',()=>{move('D2');state.formula='=B2*C2'})
 add('D3まで範囲を広げる',shift+'+↓',()=>move('D2:D3'))
 add('D4まで範囲を広げる',shift+'+↓',()=>move('D2:D4'))
 add('先頭の式を下までコピー','Ctrl+D',()=>{
  for(let i=2;i<=3;i++)cells[i][3]=cells[i][1]*cells[i][2]
  state.note='各行の参照も移動　D3 =B3*C3　／　D4 =B4*C4'
 })
 add('売上列の末尾へ移動',mod+'+↓',()=>{move('D4');state.formula='=B4*C4'})
 add('合計欄へ移動','↓',()=>move('D5'))
 add('オートSUMで合計式を挿入',mac?'⌘+⇧+T':'Alt+=',()=>{state.formula='=SUM(D2:D4)';state.note='合計範囲が D2:D4 か確認しよう'})
 add('合計を確定','Enter',()=>{cells[4][3]=cells.slice(1,4).reduce((n,r)=>n+r[3],0);state.note='売上合計　'+cells[4][3].toLocaleString()+' 円'})
 return render
}
function auditLesson({add,type,mod,shift,mac}){
 const cells=[['商品','定価','数量','割引後','割引率'],...products.map((p,i)=>[p,prices[i],units[i],prices[i]*units[i]*(i?1:.9),i?'':'10%']),['売上計','','',7780,'']]
 const {state,move,render}=sheet(cells)
 move('D2');state.bold=true;state.formula='=B2*C2*(1-E2)';state.note='AIの式　D3 は E3、D4 は E4 を参照。割引率は E2 だけに入力済み。'
 add('D2の数式を編集',mac?'Ctrl+U':'F2',()=>state.editing=true)
 add('閉じ括弧の前に移動','←',()=>{state.formula='=B2*C2*(1-E2▏)';state.editing=false})
 add('E2を絶対参照に切り替える',mac?'⌘+T':'F4',()=>{state.formula='=B2*C2*(1-$E$2)';state.note='列と行を固定。下にコピーしても割引率は E2 のまま。'})
 add('編集を確定してD2に留まる','Ctrl+Enter',()=>state.editing=false)
 add('D3まで選択',shift+'+↓',()=>move('D2:D3'))
 add('D4まで選択',shift+'+↓',()=>move('D2:D4'))
 add('修正した式を下までコピー','Ctrl+D',()=>{
  for(let i=1;i<=3;i++)cells[i][3]=Math.round(cells[i][1]*cells[i][2]*.9)
  cells[4][3]=cells[1][3]+cells[2][3]
  state.note='割引後の売上は正しくなった。合計はまだ2品分。'
 })
 add('列の末尾にある合計式を確認',mod+'+↓',()=>{move('D5');state.formula='=SUM(D2:D3)'})
 add('式の末尾を確認',mac?'Ctrl+U':'F2',()=>state.editing=true)
 add('編集を解除してセルに戻る','Esc',()=>state.editing=false)
 type('3品が入る =SUM(D2:D4) に修正','=SUM(D2:D4)',v=>state.formula=v)
 add('再計算して検算','Enter',()=>{
  cells[4][3]=cells.slice(1,4).reduce((sum,row)=>sum+row[3],0)
  state.editing=false;state.note='9,700円 × 90% ＝ 8,730円　全品10%引き ✓'
 })
 return render
}
function letterLesson({add,type,mod,mac}){
 let title='',body='',date='',heading=false,center=false,spacing=false,bold=false,paragraph=0
 type('案内状のタイトルを入力','朝の試食会のご案内',v=>title=v)
 add('見出し 1 スタイルを適用',mac?'⌘+⌥+1':'Ctrl+Alt+1',()=>heading=true)
 add('タイトルを中央揃えにする',mod+'+E',()=>center=true)
 add('本文の段落へ移る','Enter',()=>paragraph=1)
 type('お礼と招待の文章を入力','いつも商店街を支えてくださる皆さまへ。開店に先立ち、焼きたてのトーストとコーヒーをご用意します。',v=>body=v)
 add('本文を1.5行間にする',mod+'+5',()=>spacing=true)
 add('次の段落へ移る','Enter',()=>paragraph=2)
 add('日時を太字で入力する準備',mod+'+B',()=>bold=true)
 type('開催日時を入力','6月1日（日） 午前 7:00 〜 9:00',v=>date=v)
 return ()=>{
  const cursor=n=>!finished&&paragraph===n?'<span class="caret">▏</span>':''
  return `<div class="letter"><small>MORNING COFFEE　 /　 ご招待</small>
  <div class="${heading?'heading':''} ${center?'center':''}">${title}${cursor(0)}</div>
  <div style="line-height:${spacing?1.5:1.1}">${body}${cursor(1)}</div>
  <div style="font-weight:${bold?900:400}">${date}${cursor(2)}</div></div>`
 }
}
function editLesson({add,mod}){
 const venue='会場　東口店 1F',deadline='申込締切　5月28日'
 let clip='',second='',moved='',cut=false,split=false
 add('選択中の会場をコピー',mod+'+C',()=>clip=venue)
 add('申込票にも会場を貼り付ける',mod+'+V',()=>second=clip)
 add('案内状から締切を切り取る',mod+'+X',()=>{clip=deadline;cut=true})
 add('申込票へ締切を貼り付ける',mod+'+V',()=>moved=clip)
 add('貼り付けを取り消す',mod+'+Z',()=>{moved=''})
 add('貼り付けをやり直す',mod+'+Y',()=>moved=clip)
 add('申込票の前で改ページ',mod+'+Enter',()=>split=true)
 const mark=(n,v)=>index===n?'<span class="focus">'+(v||'▏')+'</span>':v
 return ()=>`<div class="clip">クリップボード　${clip||'空'}</div><div class="letters ${split?'split':''}">
 <div class="letter"><small>ご案内</small><h3>朝の試食会</h3>${mark(0,venue)}<br>${cut?'':mark(2,deadline)}</div>
 <div class="letter"><small>${mark(6,'')}参加申込票</small><h3>氏名　＿＿＿＿＿＿</h3>${mark(1,second)}<br>${mark(3,moved)}</div></div>`
}
