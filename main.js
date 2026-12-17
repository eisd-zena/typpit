'use strict'
const $=id=>document.getElementById(id)
const icons={
 bars:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 more:'<g fill="currentColor" stroke="none"><circle cx="4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="12" r="2"/></g>',
 down:'<path d="m6 9 6 6 6-6"/>',
 cards:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 10h18"/>',
 list:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 calendar:'<path d="M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM8 2v6m8-6v6M3 11h18"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 save:'<path d="M6 3h12v18l-6-4-6 4Z"/>',
 saved:'<path fill="currentColor" d="M6 3h12v18l-6-4-6 4Z"/>',
 search:'<circle cx="10" cy="10" r="7.3"/><path d="m15.4 15.4 5.7 5.7"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5M7.5 4.5l9 5"/>',
 share:'<path d="M3 19C4 10 9 8 14 8V3l8 8-8 8v-5C9 14 5 16 3 19Z"/>',
 users:'<circle cx="9" cy="8" r="3.4"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.3 3.3 0 0 1 0 6.3M18 14a6 6 0 0 1 4 6"/>',
 tag:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.4"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>', plus:'<path d="M4 12h16M12 4v16"/>',
 comment:'<path d="M20 16a8.6 8.6 0 0 0 1.5-5C21.5 6 17 2.5 12 2.5S2.5 6 2.5 11c0 2.1.8 4 2.3 5.6L3 21.5l6.1-1.9c4.4 1.1 8.5-.3 10.9-3.6Z"/>',
 back:'<path d="M15 5 8 12l7 7"/>',person:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-1a8 6 0 0 1 16 0v1"/>',
 pin:'<path d="m15 3 6 6-3 1-4 4 .4 4L6 10l4 .4 4-4ZM10 14l-7 7"/>'
}
const ic=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="ic">'+icons[n]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(n=>n.outerHTML=ic(n.dataset.icon))
const esc=t=>String(t??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
const imgKeys=[{"id":"19","topic":"문자와 폴리곤","english":"letters & polygons"},{"id":"01","topic":"로드무비","english":"road movie"},{"id":"02","topic":"파란색","english":"blue"},{"id":"03","topic":"안경 쓴 여성","english":"woman in glasses"},{"id":"04","topic":"shower thoughts","english":"shower thoughts"},{"id":"05","topic":"Ye","english":"Ye"},{"id":"07","topic":"영화 속 문자","english":"text in film"},{"id":"08","topic":"신발","english":"shoes"},{"id":"09","topic":"티백","english":"tea bag"},{"id":"10","topic":"통조림","english":"canned food"},{"id":"11","topic":"뜨개","english":"knitting"},{"id":"12","topic":"나비목 Lepidoptera","english":"lepidoptera"},{"id":"13","topic":"드라마 속 이름","english":"names in TV dramas"},{"id":"14","topic":"만화를 즐기는 법","english":"how to enjoy comics"},{"id":"15","topic":"고생물(선캄브리아~캄브리아기)","english":"prehistoric life"},{"id":"16","topic":"SZA와 자연물 모티프","english":"SZA & nature"},{"id":"17","topic":"칵테일","english":"cocktail"},{"id":"18","topic":"애착 인형","english":"comfort plushie"},{"id":"20","topic":"시트콤","english":"sitcom"},{"id":"21","topic":"찻잎점 Tasseography","english":"tasseography"},{"id":"22","topic":"행운","english":"good luck"},{"id":"23","topic":"사과 껍질","english":"apple peel"},{"id":"24","topic":"부틀렉","english":"bootleg"}]
const mono=['M4 5h12v2h2v8h-2v2H4v-2H2V7h2zm1 4v3h2V9zm8 0v3h2V9zM8 13v1h4v-1Z','M2 3h3v2h2v2h6V5h2V3h3v13H2zm3 6v3h2V9zm8 0v3h2V9zM9 12v2h2v-2Z','M4 4h4v2h4V4h4v2h2v4h-2v2h-2v2h-2v2H8v-2H6v-2H4v-2H2V6h2ZM6 7v2h2V7z','M8 1h4v5h3v2h3v5h-3v3H5v-3H2V8h3V6h3zm-2 8v3h2V9zm6 0v3h2V9z','M6 2h8v3h3v3h2v5H2V8h2V5h2zm0 5v3h2V7zm6 0v3h2V7zM6 14h8v4H6Z','M6 2h8v2h2v2h2v12h-3v-2h-3v2H8v-2H5v2H2V6h2V4h2zM5 7v4h3V7zm7 0v4h3V7z']
const av=n=>'<span aria-hidden="true" class="avatar"><svg viewBox="0 0 20 20"><path fill="currentColor" fill-rule="evenodd" d="'+mono[n%6]+'"/></svg></span>'
const displayDate=s=>s.replaceAll('-','.')
const localDate=n=>new Date(n+32400000).toISOString().slice(0,16).replace('T',' ').replaceAll('-','.')
const notice=m=>{$('notice').textContent=m;$('notice').hidden=false;clearTimeout(notice.timer);notice.timer=setTimeout(()=>$('notice').hidden=true,2700)}
const home=new URL('./',location.href)
const goPath=id=>'?p='+encodeURIComponent(id)
const getId=()=>{
 const id=new URLSearchParams(location.search).get('p')||''
 return /^[a-z0-9-]{1,48}$/.test(id)?id:''
}
let active=getId(),posts=[],sort='original',current=null,version=0,polling=false,feedKey='',commentKey='',feedScroll=0
const drafts=new Map()

const publicAPI='https://typhography3.predict1021.chatgpt.site/public/'
let browserId
function visitorId(){
 if(browserId)return browserId
 try{browserId=localStorage.getItem('typpit-visitor')}catch{}
 if(!/^[0-9a-f]{32}$/.test(browserId||'')){
  browserId=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
  try{localStorage.setItem('typpit-visitor',browserId)}catch{}
 }
 return browserId
}
async function api(path,method='GET',body){
 const options={method,mode:'cors',credentials:'omit',cache:'no-store'}
 if(method==='POST')options.body=JSON.stringify({body:body.body,visitor:visitorId()})
 let res
 try{res=await fetch(publicAPI+path,options)}catch{throw new Error('서버에 연결할 수 없어요. 네트워크를 확인해 주세요.')}
 const value=await res.json().catch(()=>null)
 if(!res.ok||!value){const error=new Error(value?.error||'잠시 후 다시 시도해 주세요.');error.status=res.status;throw error}
 return value
}
function art(id,eager=false){
 if(!id)return ''
 const details=imgKeys.find(p=>p.id===id)
 if(!details)return ''
 const alt=(id==='19'?'해그리드와 링크':details.topic)+' 로우폴리 밈 · '+details.english+' ❤️'
 return '<div class="art"><img loading="'+(eager?'eager':'lazy')+'" alt="'+esc(alt)+'" src="./meme-'+id+'.svg"></div>'
}
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('typpit-saved-posts')||'[]'))}catch{}
function savedBtn(p){
 const has=saved.has(p.id)
 return '<button class="savebtn" data-save="'+p.id+'" aria-pressed="'+has+'">'+ic(has?'saved':'save')+'<span>'+(has?'Saved':'Save')+'</span></button>'
}
function thumb(p){
 return p.image?'<img src="./meme-'+p.image+'.svg" alt="" loading="lazy">':av(p.avatar)
}
function meta(p){
 return '<div class="meta"><span class="profile theme'+p.avatar+'">'+av(p.avatar)+'<span class="name">u/익명</span></span><span>•</span><time class="date" datetime="'+p.date+'">'+displayDate(p.date)+'</time>'+(p.id==='19'?'<span class="pin" title="고정 글">'+ic('pin')+'</span>':'')+'<button aria-label="게시물 더보기" class="circle" data-opt="'+p.id+'">'+ic('more')+'</button></div>'
}
function tag(p){
 return '<span class="flair f'+((Number.parseInt(p.image||'0',10)+2)%6)+'">'+esc(p.topic)+'</span>'
}
function actions(p,detail=false){
 return '<div class="actions"><a href="'+goPath(p.id)+'#comments" data-reply="'+p.id+'" aria-label="댓글 '+p.count+'개">'+ic('comment')+'<span'+(detail?' id="replycount"':'')+'>'+p.count+'</span></a><button data-share="'+p.id+'">'+ic('share')+'Share</button>'+savedBtn(p)+'</div>'
}
function renderFeed(){
 const input=$('search').value.trim(),q=input.normalize('NFC').toLowerCase().replace(/\s+/g,'')
 let show=posts.filter(p=>{
 const full=[p.id,p.topic,p.title,p.body,imgKeys.find(k=>k.id===p.image)?.english,({'03':'안경 여성','05':'칸예 웨스트 Kanye','19':'해그리드 젤다 링크 Hagrid Haggord Link 닌텐도 N64','21':'찻잔 점','24':'LP bootleg','02':'blue 파란색','15':'삼엽충','16':'시저'})[p.image]||''].join(' ')
 return full.normalize('NFC').toLowerCase().replace(/\s+/g,'').includes(q)})
 if(sort==='saved')show=show.filter(p=>saved.has(p.id))
 if(sort==='number')show.sort((a,b)=>(a.id.length-b.id.length)||a.id.localeCompare(b.id))
 else if(sort==='count')show.sort((a,b)=>b.count-a.count)
 else if(sort==='original')show.sort((a,b)=>Number(b.id==='19')-Number(a.id==='19'))
 $('amount').textContent=show.length+(show.length===1?' post':' posts');$('highlights').hidden=!!q||sort==='saved'
 $('results').hidden=!q;$('results').textContent='“'+input+'” 검색 결과'
 $('list').innerHTML=show.map((p,i)=>'<article class="post '+(p.image?'':'nopic')+'">'+meta(p)+'<div class="postcontent"><div class="copy"><h2><a data-post="'+p.id+'" href="'+goPath(p.id)+'">'+esc(p.title)+'</a></h2>'+tag(p)+'<p>'+esc(p.body)+'</p></div>'+art(p.image,i<2)+'</div>'+actions(p)+'</article>').join('')||'<div class="empty">'+(q?'해당하는 글을 찾지 못했어요.':sort==='saved'?'이 기기에 저장한 게시물이 없어요.':'아직 게시물이 없어요.')+'<br><button class="pill" data-home>전체 글 보기</button></div>'
}
function count(){
 $('posttotal').textContent=posts.length
 $('replytotal').textContent=posts.reduce((n,p)=>n+p.count,0)
}
function commentLabel(n){return n+(n===1?' comment':' comments')}
let topicStructure
function topicLinks(){

 const ordered=[...posts].sort((a,b)=>(a.id.length-b.id.length)||a.id.localeCompare(b.id))
 const structure=JSON.stringify(ordered.map(p=>[p.id,p.topic,p.image,p.avatar]))
 if(structure===topicStructure){
  const totals=new Map(ordered.map(p=>[p.id,p.count]))
  for(const a of document.querySelectorAll('.topiclink')){
   const id=a.dataset.post,s=a.querySelector('small'),n=commentLabel(totals.get(id))
   if(s.textContent!==n)s.textContent=n
   a.setAttribute('aria-current',String(id===active))
  }
  return
 }
 topicStructure=structure
 const links=ordered.map(p=>'<a class="topiclink" data-post="'+p.id+'" aria-current="'+(p.id===active)+'" href="'+goPath(p.id)+'"><div class="topicpic">'+thumb(p)+'</div><div>'+esc(p.topic)+'<small>'+commentLabel(p.count)+'</small></div></a>').join('')
 $('topics').innerHTML=links;$('alltopics').innerHTML=links
}
async function fetchFeed(force=false){
 const data=await api('feed')
 if(!force&&feedKey===JSON.stringify(data))return
 feedKey=JSON.stringify(data);posts=data.posts;
 count();topicLinks()
 if(!active)renderFeed()
}
function displayComments(data){
 const post=data.post,comments=data.comments
 if(commentKey===JSON.stringify(comments))return
 commentKey=JSON.stringify(comments)
 $('replycount').textContent=comments.length
 $('replycount').parentElement.setAttribute('aria-label','댓글 '+comments.length+'개')
 $('replytitle').textContent='댓글 '+comments.length
 $('replies').innerHTML=comments.map(c=>'<article class="reply"><div class="commenthead">'+av(parseInt(c.alias,16))+'<strong>익명 '+esc(c.alias)+'</strong>· <time>'+localDate(c.posted)+'</time>'+'</div><p class="replytext">'+esc(c.body)+'</p></article>').join('')||'<p class="none">아직 댓글이 없어요. 첫 단서를 남겨주세요.</p>'
 const entry=posts.find(p=>p.id===post.id);if(entry)entry.count=comments.length
 count();topicLinks()
}
function fail(e){
 const box=active?'thread':'list'
 $(box).innerHTML='<div class="empty">'+esc(e.message||'게시판을 불러오지 못했어요.')+'<br><button data-home class="pill">목록으로</button> <button class="pill" id="retry">다시 시도</button></div>'
 $('retry').onclick=()=>boot()
}
let requestNum=0
async function openPost(initial=false,reply=false){
 const id=active,n=++requestNum
 if(!id)return
 const data=await api('posts/'+id)
 if(id!==active||n!==requestNum)return
 const p=data.post
 const changed=!current||current.id!==p.id||p.revision!==current.revision
 if(initial||changed){
  current=p;commentKey=''
  document.title=p.title+' · Typpit'

  $('thread').innerHTML='<a href="./" class="return" data-back>'+ic('back')+' r/Typhography3</a><article><div class="row">'+meta(p)+'</div><h2 class="threadtitle">'+esc(p.title)+'</h2>'+tag(p)+'<p class="postbody">'+esc(p.body)+'</p>'+art(p.image,true)+actions(p,true)+'</article><form class="replybox" id="comments"><textarea rows="2" maxlength="1000" aria-label="익명 댓글" required id="message" placeholder="기억나는 원본이나 떠오르는 말을 남겨주세요."></textarea><div class="contrib"><label for="message">익명으로 모두에게 공개돼요</label><small id="length">0 / 1000</small><button type="submit" class="pill ink" id="send">댓글 달기</button></div><p class="error" role="alert" id="replyerr"></p></form><h3 class="replyhead" id="replytitle"></h3><div id="replies" aria-live="polite"></div>'

  const message=$('message')
  message.value=drafts.get(p.id)||''
  message.oninput=()=>{drafts.set(p.id,message.value);$('length').textContent=message.value.length+' / 1000';$('send').disabled=!message.value.trim()}
  message.oninput()
  $('comments').onsubmit=saveReply
 }
 displayComments(data)
 if(reply)showReply()
}
function showReply(){const box=$('comments');if(box){box.scrollIntoView({block:'center'});$('message').focus({preventScroll:true})}}
async function saveReply(e){
 e.preventDefault()
 const id=active,btn=$('send'),input=$('message'),body=input.value.trim()
 if(!body||btn.disabled)return
 $('replyerr').textContent='';btn.disabled=true;input.readOnly=true;btn.textContent='저장 중'
 try{
  await api('posts/'+id+'/comments','POST',{body})
  drafts.delete(id);input.value=''
  if(active!==id)return
  notice('댓글을 등록했어요.')
  try{await openPost();if(active===id)$('replies')?.lastElementChild?.scrollIntoView({block:'nearest'})}
  catch{notice('댓글이 저장됐어요. 목록을 다시 불러와 주세요.')}
 }catch(e){if(id===active&&$('replyerr'))$('replyerr').textContent=e.message}
 finally{input.readOnly=false;btn.textContent='댓글 달기';if(input===$('message'))input.oninput()}
}
function share(id){
 const link=new URL(id?goPath(id):'./',home).href
 $('copytext').value=link;$('copyhint').textContent='링크를 가진 사람은 누구나 보고 익명으로 댓글을 쓸 수 있어요.'
 $('sharing').showModal();$('copytext').select()
}
$('copybtn').onclick=async()=>{
 const el=$('copytext');el.select()
 let copied=false
 try{await navigator.clipboard.writeText(el.value);copied=true}catch{try{copied=document.execCommand('copy')}catch{}}
 if(copied){$('sharing').close();notice('링크를 복사했어요.')}else $('copyhint').textContent='선택된 주소를 길게 눌러 복사해 주세요.'
}
$('share').onclick=()=>share()
// Keep the entire topic list reachable even while the channel banner is visible.
const rail=$('rail'),layout=rail.parentElement,wide=matchMedia('(min-width:801px)')
let lastRailTop
function fitRail(){
 if(!wide.matches)return
 const top=Math.max(80,Math.ceil(layout.getBoundingClientRect().top))
 if(top===lastRailTop)return
 lastRailTop=top
 rail.style.setProperty('--rail-top',top+'px')
}
window.addEventListener('scroll',fitRail,{passive:true})
window.addEventListener('resize',fitRail)
new ResizeObserver(fitRail).observe($('channel'))
async function go(id='',reply=false,refresh=false,push=true){
 const cur=++version,old=active
 if(!old&&id)feedScroll=window.scrollY
 if(push&&id!==old)history.pushState({},'',id?goPath(id):'./')
 active=id;current=null;commentKey='';requestNum++
 document.body.classList.toggle('detailmode',!!active)
 $('thread').hidden=!id;$('feed').hidden=!!id
 window.scrollTo(0,0);fitRail();topicLinks()
 if(id)$('thread').innerHTML='<p class="waiting">게시글을 불러오는 중…</p>'
 else {document.title='Typpit · r/Typhography3';renderFeed()}
 try{
  if(refresh||!posts.length||!id)await fetchFeed(true)
  if(cur!==version)return
  if(id)await openPost(true,reply)
  else if(old&&!refresh)window.scrollTo(0,feedScroll)
 }catch(e){if(cur===version)fail(e)}
}
function clearQuery(){
 $('search').value='';feedScroll=0
}
document.addEventListener('click',e=>{
 const m=e.target.closest('button,a')
 if(!m||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 const k=m.dataset
 if(m.hasAttribute('data-drawer')){$('drawer').showModal();return}
 if(k.opt||m.id==='globalMenu'){options(k.opt);return}
 if(k.save){
  if(saved.has(k.save))saved.delete(k.save);else saved.add(k.save)
  try{localStorage.setItem('typpit-saved-posts',JSON.stringify([...saved]))}catch{}
  const p=posts.find(p=>p.id===k.save)
  if(p)m.outerHTML=savedBtn(p)
  if(sort==='saved'&&!active)renderFeed()
  notice(saved.has(k.save)?'이 기기에 게시물을 저장했어요.':'저장 목록에서 뺐어요.')
  return
 }
 if(k.view){setMode(k.view);return}
 if(m.closest('#drawer,#options')&&(m.hasAttribute('data-home')||k.post||k.share))m.closest('dialog').close()

 if(k.post||k.reply||m.hasAttribute('data-home')||m.hasAttribute('data-back')){
  e.preventDefault()
  if(m.hasAttribute('data-home')){clearQuery();setSort('original')}
  if(k.reply===active&&active)showReply();else go(k.post||k.reply||'',!!k.reply)
 }else if(k.order){
  setSort(k.order); renderFeed()
 }else if(k.share)share(k.share)

 else if(m.hasAttribute('data-dismiss'))m.closest('dialog').close()
})
$('lookup').onsubmit=e=>{e.preventDefault();if(active)go('');else renderFeed();$('search').blur();window.scrollTo(0,0)}
$('search').oninput=()=>{feedScroll=0;if(active)go('');else {renderFeed();window.scrollTo(0,0)}}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.onpopstate=()=>go(getId(),location.hash==='#comments',false,false)
window.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();$('search').focus()}})
async function refresh(){
 if(document.hidden||polling||document.querySelector('dialog[open]'))return
 polling=true
 const id=active
 try{if(id&&current)await openPost();else if(!id)await fetchFeed()}
 catch(e){if(e.status===404&&id&&id===active)fail(e)}
 finally{polling=false}
}
function toggle(menu,visible){
 $(menu).hidden=!visible
 $(menu==='sorts'?'sortLabel':'viewLabel').setAttribute('aria-expanded',visible)
}
function setSort(key){
 sort=key
 for(const btn of $('sorts').children){
  const match=btn.dataset.order===key
  if(match)$('order').textContent=btn.textContent
  btn.setAttribute('aria-pressed',String(match))
 }
 toggle('sorts',false)
}
function setMode(key){
 $('list').classList.toggle('compact',key==='list')
 $('displayIcon').innerHTML=ic(key)
 for(const btn of $('modes').children)btn.setAttribute('aria-pressed',String(btn.dataset.view===key))
 toggle('modes',false)
}
function options(id){
 const p=posts.find(p=>p.id===id)
 $('optTitle').textContent=p?p.topic:'Typpit'
 const link='<a class="bookmark" target="_blank" rel="noopener" href="./viewer.html">3D 뷰어 · 도안 받기</a>'
 $('optionLinks').innerHTML=p?'<a class="bookmark" data-post="'+p.id+'" href="'+goPath(p.id)+'">글과 댓글 보기</a><button class="bookmark" data-share="'+p.id+'">게시물 공유</button>'+link:'<a data-home class="bookmark" href="./">r/Typhography3</a><button class="bookmark" id="shareChannel">채널 공유</button><button class="bookmark" id="openSaves">저장한 글</button>'+link+'<p class="parody">Typpit은 타이포그래피 수업을 위한 패러디 커뮤니티입니다. 로그인 없이 댓글을 남길 수 있어요.</p>'
 if(!p){
  $('shareChannel').onclick=()=>{$('options').close();share()}
  $('openSaves').onclick=()=>{$('options').close();clearQuery();setSort('saved');go('')}

 }
 $('options').showModal()
}
$('sortLabel').onclick=()=>toggle('sorts',$('sorts').hidden)
$('viewLabel').onclick=()=>toggle('modes',$('modes').hidden)
document.addEventListener('click',e=>{
 if(!e.target.closest('#sortLabel'))toggle('sorts',false)
 if(!e.target.closest('#viewLabel'))toggle('modes',false)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle('sorts',false);toggle('modes',false)}})
async function boot(){await go(getId(),location.hash==='#comments',true,false)}
window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh)
setInterval(refresh,7000);boot()
