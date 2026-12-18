'use strict'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const copy={
 site:'澳門酒店 · 影像作品|澳门酒店 · 影像作品|Macau Hotel Stories',
 name:'澳門新濠影滙<br>W 酒店|澳门新濠影汇<br>W 酒店|W Macau<br>Studio City',
 films:'瀏覽作品|浏览作品|View work',watch:'播放精選|播放精选|Play reel',
 retry:'重新播放|重新播放|Try again',
 open:'查看原帖|查看原帖|View post',next:'下一項|下一项|Next',prev:'上一項|上一项|Previous',
 close:'關閉|关闭|Close',back:'回到頂部|回到顶部|Back to top',
 wShort:'W 社媒|W 社媒|W Social',worksShort:'W 影像|W 影像|W Gallery',tShort:'古堡酒店|古堡酒店|São Tiago',aShort:'澳門航空|澳门航空|Air Macau',
 wFilms:'W 酒店 · 原作與發布|W 酒店 · 原作与发布|Originals & social posts',
 published:'發布原片|发布原片|Published film',shot:'影片拍攝|影片拍摄|Cinematography',
 original:'原版影片|原版影片|Original film',image:'攝影原作|摄影原作|Original photo',capture:'發布截圖|发布截图|Post screenshot',
 goto:'前往|前往|View on',platformCut:'播放發布版|播放发布版|Play posted edit',
 show:'查看大圖|查看大图|Open image',fullFilm:'完整影片|完整影片|Full film',
 wPhotos:'W 酒店 · 影片與攝影|W 酒店 · 影片与摄影|Film & photography',
 tiago:'澳門聖地牙哥<br>古堡酒店|澳门圣地牙哥<br>古堡酒店|Social films',
 air:'澳門航空 · 酒店禮遇系列|澳门航空 · 酒店礼遇系列|Hotel & resort privileges',
 photo:'張|张|photos',edited:'編輯於 |编辑于 |Edited ',
}
const platforms=['全部|全部|All','Instagram','小紅書|小红书|Rednote']
const ig=post=>'https://www.instagram.com/wmacaustudiocity/'+post+'/'
const red=post=>'https://www.xiaohongshu.com/explore/'+post
const film=(id,title,time,label,cover=id+'.jpg',post='',date='')=>({id,title,time,label,cover,post,date})
const story=(id,title,photos,post,date,edited=false)=>({id,title,photos,cover:photos[0]+'.jpg',post,date,edited})
const reel=film('social','社媒精選|社媒精选|Showreel','00:19','W Macau – Studio City','entrance.jpg')
const workshop='AWAY Spa · 擴香石工作坊|AWAY Spa · 扩香石工作坊|AWAY Spa · Scent workshop'
const wFilms=[
 film('spa-ig',workshop,'00:41','','entrance.jpg',ig('reel/DTsElQpE6uj'),'2026.01.19'),
 film('spa',workshop,'00:41','','ritual.jpg',red('6973838a000000000a03cfe1'),'2026.01.23'),
 film('champagne','香檳暢飲之夜|香槟畅饮之夜|Champagne night','00:14','',undefined,red('6836a115000000001101f2ba'),'2025.05.28'),
 film('diva','嬅 · 高空粵菜午餐|嬅 · 高空粤菜午餐|DIVA · Cantonese lunch','00:32','',undefined,red('6814997e000000000e004d86'),'2025.05.02'),
 film('breakfast','套房與觀景早餐|套房与观景早餐|Breakfast with a view','00:23','',undefined,red('6808c623000000001202fee2'),'2025.04.23'),
 film('wow','Extreme WOW · 入住體驗|Extreme WOW · 入住体验|A stay in the Extreme WOW Suite','00:23','社媒製作版|社媒制作版|Social edit')
]
const stories=[
 story('wet','年末假期 · 泳池|年末假期 · 泳池|Winter escape · Pool',['pool'],red('67371f78000000003c019012'),'2024.11.18',true),
 story('read','年末假期 · 套房閱讀|年末假期 · 套房阅读|Winter escape · In the suite',['read'],red('67371f78000000003c019012'),'2024.11.18',true),
 story('suite-window','年末假期 · 窗前早餐|年末假期 · 窗前早餐|Winter escape · By the window',['window'],red('67371f78000000003c019012'),'2024.11.18',true),
 story('dining','餐廳 · 海鮮自助餐|餐厅 · 海鲜自助餐|Dining · Seafood buffet',['w-08'],red('660f6c51000000000401a733'),'2024.04.24',true),
 story('morning','假日 · 窗邊晨光|假日 · 窗边晨光|Morning by the window',['window'],red('6817798c0000000021019687'),'2025.05.14',true),
 story('robe','客房 · 浴袍細節|客房 · 浴袍细节|In the room · Bathrobe',['w-07'],ig('p/C5nfgANpaNP'),'2024.04.11'),
 story('pour','早 C 晚 A · 咖啡時光|早 C 晚 A · 咖啡时光|Coffee by day, cocktails by night',['drip'],red('6523d6bb000000001e023269'),'2023.10.09'),
 story('lounge','潮堂 · 酒廊|潮堂 · 酒廊|Living Room · Lounge',['w-19'],ig('p/Cx7p9PkSoLK'),'2023.10.03'),
 story('coffee','冰滴咖啡 · 光影|冰滴咖啡 · 光影|Cold drip · Light and shadow',['w-20'],ig('p/Cxg977KAJgA'),'2023.09.23')
]
const added=[
 ["w-175", "嬅 · 悅享滋味|嬅 · 悦享滋味|DIVA · Featured menu", "00:15", "67b9acfa000000002901f7bd", "2025.02.22"],
 ["w-177", "Blind Tiger · 香檳海鮮塔|Blind Tiger · 香槟海鲜塔|Blind Tiger · Champagne & seafood", "00:18", "67aea7ba0000000029018f9d", "2025.02.14"],
 ["w-180", "嬅 · 情人節晚餐|嬅 · 情人节晚餐|DIVA · Valentine’s dinner", "00:14", "67a56ab00000000029010fec", "2025.02.07"],
 ["w-183", "津津 · 新春自助餐|津津 · 新春自助餐|Hawker Hawker · New Year buffet", "00:30", "6789ef0f0000000019015009", "2025.01.17"],
 ["w-188", "嬅 · 新春團年宴|嬅 · 新春团年宴|DIVA · Reunion dinner", "00:32", "6784d432000000001703a490", "2025.01.13"],
 ["w-195", "津津 · 節慶自助餐|津津 · 节庆自助餐|Hawker Hawker · Festive buffet", "00:22", "676512c1000000000b02241e", "2024.12.20"],
 ["w-197", "聖誕 · 玩轉節日驚喜|圣诞 · 玩转节日惊喜|Christmas at W Macau", "01:17", "675bd58300000000010297f4", "2024.12.13"],
 ["w-199", "嬅 · 冬日粵菜|嬅 · 冬日粤菜|DIVA · Winter flavours", "00:23", "6752d5d50000000006014f77", "2024.12.06"],
 ["w-201", "Blind Tiger · 冬日特調|Blind Tiger · 冬日特调|Blind Tiger · Winter cocktails", "00:30", "67499aeb000000000202c01b", "2024.11.29"]
].map(([id,title,time,post,date])=>({...film(id,title,time,'',undefined,red(post),date),clip:true}))
const cases=[wFilms[0],added[0],wFilms[2],added[1],wFilms[3],added[2],wFilms[4],wFilms[1],...added.slice(3),...stories]
const cuts={'spa-ig':['spa-cut','00:41'],spa:['spa-cut','00:41'],diva:['diva-cut','00:34'],breakfast:['breakfast-cut','00:25'],champagne:['champagne-cut','00:14']}
const proofNames={wet:'pool',morning:'window'}
const proof=x=>'assets/posts/'+(proofNames[x.id]||x.id)+'.jpg'
const preview=url=>url.replace(/^assets\/(photo|posts)\//,'assets/lite/$1-').replace(/\.(jpg|webp)$/i,'.webp')
const frame=x=>'assets/photo/'+x.cover
const phone=new Set(['social','spa-cut','champagne-cut','suites','wow'])
const repository='https://raw.githubusercontent.com/MAX-0289/hotel-portfolio/a6018a5834a05d85378fec05ec199dbca2bfc9b4/assets/'
const locationFor=id=>phone.has(id)?'mobile':'film'
function movie(id){
 const dir=location.protocol==='file:'?'film':locationFor(id)
 return 'assets/'+dir+'/'+id+'.mp4'
}
const source=x=>x.photos?frame(x):movie(cuts[x.id]?.[0]||x.id)
const released=x=>movie(x.id)
const showcase=[wFilms[5]]
const sets={"suite": ["scene-16", "scene-17", "scene-18", "scene-19"], "room": ["w-03", "w-09", "w-10", "scene-26", "scene-43", "scene-45", "scene-48"], "living": ["w-02", "w-13", "w-18", "scene-20", "scene-24", "scene-28", "scene-41"], "dine": ["scene-37", "w-01", "scene-35", "scene-22", "w-04", "w-12", "w-11"], "sip": ["w-05", "w-14", "w-06", "scene-40", "scene-33", "scene-32", "w-16", "w-17", "w-15"], "swim": ["scene-12", "scene-13", "scene-15"], "cover": ["scene-01", "scene-02", "scene-03", "scene-04", "scene-05", "scene-06"]}
const albums=[
 ['suite','Extreme WOW · 套房全景|Extreme WOW · 套房全景|Extreme WOW Suite','空間攝影|空间摄影|Interiors'],
 ['room','客房與陳設|客房与陈设|Inside the room','空間攝影|空间摄影|Interiors'],
 ['living','潮堂與光影|潮堂与光影|Living Room · Light and shadow','空間攝影|空间摄影|Interiors'],
 ['dine','餐廳與餐桌|餐厅与餐桌|Dining rooms & tables','餐飲攝影|餐饮摄影|Dining'],
 ['sip','酒水與迷你吧|酒水与迷你吧|Drinks & minibar','餐飲攝影|餐饮摄影|Dining'],
 ['swim','泳池與度假時光|泳池与度假时光|Poolside moments','人物攝影|人物摄影|Portraits'],
 ['cover','嬅與津津 · 餐桌人像|嬅与津津 · 餐桌人像|DIVA & Hawker Hawker · Portraits','餐飲攝影|餐饮摄影|Dining'],
].map(([id,title,label])=>{
 const photos=sets[id].map(k=>k+'.jpg')
 return {id,title,label,photos,cover:photos[0]}
})
const feed='信息流短片|信息流短片|Social film'
const tiago=[
 film('garden','濠江暮色|濠江暮色|Dusk over the harbour','00:26',feed),
 film('stay','古堡露台午餐|古堡露台午餐|Lunch on the terrace','00:55',feed),
 film('suites','手工薄餅出爐|手工披萨出炉|Pizza from the oven','02:05',feed)
]
const stay='住宿禮遇|住宿礼遇|Stay', dining='餐飲禮遇|餐饮礼遇|Dining', privileges='登機牌禮遇|登机牌礼遇|Boarding pass privileges'
const air=[
 ['airmacau-andaz','澳門安達仕酒店|澳门安达仕酒店|Andaz Macau','00:43',stay],
 ['mandarin','澳門文華東方酒店|澳门文华东方酒店|Mandarin Oriental, Macau','00:26',privileges],
 ['airmacau-buffet','上葡京 · 自助山|上葡京 · 自助山|Grand Lisboa Palace · The Grand Buffet','00:47',dining],
 ['airmacau-mgm','美高梅 · 餐飲|美高梅 · 餐饮|MGM · Restaurants','00:41',dining],
 ['airmacau-lisboeta','澳門葡京人 · 餐飲|澳门葡京人 · 餐饮|Lisboeta Macau · Restaurants','00:47',dining],
 ['airmacau-cod','新濠天地|新濠天地|City of Dreams','00:50',privileges],
 ['airmacau-galaxy','澳門銀河|澳门银河|Galaxy Macau','00:42',privileges],
 ['studio','新濠影滙 · 水上樂園|新濠影汇 · 水上乐园|Studio City · Water Park','00:45','親子遊|亲子游|Family travel'],
 ['sands','澳門金沙度假區 · 2024|澳门金沙度假区 · 2024|Sands Resorts Macao · 2024','00:50',privileges],
 ['fest','美高梅啤酒節|美高梅啤酒节|MGM Oktoberfest','00:45','節慶活動|节庆活动|Festival'],
 ['galaxy25','澳門銀河 · 2025|澳门银河 · 2025|Galaxy Macau · 2025','01:03',privileges],
 ['mgm25','美高梅 · 2025|美高梅 · 2025|MGM · 2025','00:37',privileges],
 ['lisboeta24','澳門葡京人 · 2024|澳门葡京人 · 2024|Lisboeta Macau · 2024','00:58',privileges],
 ['galaxy24','澳門銀河 · 2024|澳门银河 · 2024|Galaxy Macau · 2024','01:08',privileges],
 ['mgm24','美高梅 · 2024|美高梅 · 2024|MGM · 2024','00:29',privileges]
].map(([id,title,time,label])=>film(id,title,time,label,id.startsWith('airmacau-')?id+'-poster.webp':undefined))
let lang=0,filter=0,cur=0,queue=[],from
const tr=t=>t.split('|')[lang]||t, w=k=>tr(copy[k])
const channel=x=>!x.post?0:x.post.includes('instagram.com')?1:2
const label=x=>tr(channel(x)?platforms[channel(x)]:x.label)
const date=x=>x.date?(x.edited?w('edited'):'')+x.date:''
const dlg=$('dialog'),video=$('video'),full=$('#full')
const retry=$('#retry'),busy=$('#busy')
let timer,active=0,mediaBlob,download
function releaseMovie(){
 clearTimeout(timer)
 busy.hidden=true
 if(download){download.abort();download=null}
 if(mediaBlob){URL.revokeObjectURL(mediaBlob);mediaBlob=null}
}
function startMovie(url){
 const key=++active
 releaseMovie()
 const filename=url.split('/').pop(),id=filename.slice(0,-4)
 // Native range requests first. Download a full blob only as a compatibility fallback.
 const backup=repository+locationFor(id)+'/'+filename
 const choices=location.protocol==='file:'?[url]:[url,url,backup]
 let index=0,resume=0
 const cancel=()=>clearTimeout(timer)
 async function start(){
  cancel()
  if(download){download.abort();download=null}
  const n=index++
  const valid=()=>key===active&&n===index-1
  retry.hidden=true
  function fallback(){
   if(!valid())return
   cancel()
   resume=video.currentTime||resume
   if(index<choices.length){start();return}
   video.onerror=video.onwaiting=null
   busy.hidden=true
   retry.hidden=false
   retry.textContent=w('retry')
   retry.onclick=()=>startMovie(url)
  }
  function watch(){cancel();timer=setTimeout(()=>{if(video.readyState<3&&(!video.paused||!video.currentTime))fallback()},8500)}
  let src=choices[n]
  busy.hidden=false
  if((n>0&&src===url)||src.startsWith(repository)){
   // Some mobile players require byte ranges. A complete local blob is seekable.
   video.onerror=video.onwaiting=video.onplaying=video.onpause=video.onloadedmetadata=null
   download=new AbortController()
   const abort=download
   timer=setTimeout(()=>abort.abort(),35000)
   try{
    const r=await fetch(src,{signal:abort.signal})
    if(!r.ok||(!src.startsWith(repository)&&!r.headers.get('content-type')?.startsWith('video/')))throw Error('media')
    const raw=await r.blob()
    if((await raw.slice(4,8).text())!=='ftyp')throw Error('mp4')
    const data=raw.slice(0,raw.size,'video/mp4')
    if(!valid())return
    src=mediaBlob=URL.createObjectURL(data)
    cancel()
   }catch{fallback();return}
  }
  if(!valid())return
  video.onerror=fallback
  video.onwaiting=watch
  video.onplaying=video.onpause=()=>{cancel();busy.hidden=true}
  video.onloadedmetadata=()=>{if(resume>0&&video.duration>resume)video.currentTime=resume}
  $('#direct').href=src.startsWith('blob:')?src:choices[n]
  video.dataset.file=filename
  video.src=src
  watch()
  video.play().catch(err=>{
   if(!valid()||err.name==='AbortError')return
   if(err.name!=='NotAllowedError'){fallback();return}
   cancel()
   busy.hidden=true
   retry.hidden=false
   retry.textContent=w('retry')
   retry.onclick=()=>{retry.hidden=true;video.play().catch(fallback)}
  })
 }
 start()
}
const stop=()=>{active++;releaseMovie();retry.hidden=true
 video.onerror=video.onwaiting=video.onplaying=video.onpause=video.onloadedmetadata=null
 if(video.hasAttribute('src')){video.pause();video.removeAttribute('src');video.load()}}
function play(i){
 cur=i
 const {item:x,page,mode}=queue[i]
 stop()
 const photo=!!x.photos||mode==='proof'
 video.hidden=photo
 full.hidden=!photo
 dlg.classList.toggle('image-view',photo)
 const link=$('#post')
 link.hidden=!x.post
 if(x.post){link.href=x.post;link.textContent=w('goto')+' '+label(x)+' ↗'}
 const direct=$('#direct')
 direct.textContent=(photo?w('show'):w('fullFilm'))+' ↗'
 $('#now').textContent=tr(x.title)
 const number=photo&&x.photos?.length>1?(page+1)+' / '+x.photos.length:''
 $('#version').textContent=[x.post?(mode==='proof'?w('capture'):mode==='posted'?label(x):w(photo?'image':x.clip?'published':'original')):label(x),number].filter(Boolean).join('　·　')
 if(photo){
  full.alt=tr(x.title)+' '+number
  full.src=mode==='proof'?proof(x):x.post?frame(x):'assets/photo/'+x.photos[page]
  direct.href=full.src
 }else{
  full.removeAttribute('src')
  video.poster=x.id==='social' ? document.querySelector('.art picture:nth-child(2) img').currentSrc : preview(frame(x))
  video.setAttribute('aria-label',tr(x.title))
 }
 if(!dlg.open){from=document.activeElement;dlg.showModal()}
 for(let b of [$('#next'),$('#prev')])b.style.visibility=queue.length<2?'hidden':'visible'
 if(!photo)startMovie(mode==='posted'?released(x):source(x))
}
function openGroup(items,selected,mode='source'){
 queue=items.flatMap(item=>(item.photos||[null]).map((_,page)=>({item,page,mode})))
 play(queue.findIndex(entry=>entry.item===selected))
}
function move(d){play((cur+d+queue.length)%queue.length)}
// Request thumbnails only near the viewport. Open originals on demand.
const previews = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  const im=entry.target
  previews.unobserve(im)
  if(im.isConnected)im.src=im.dataset.lite
 }
},{rootMargin:'260px 0px'}) : null
function activate(parent){
 parent.querySelectorAll('img[data-lite]').forEach(im=>{
  if(previews)previews.observe(im)
  else im.src=im.dataset.lite
 })
}
function resetImages(parent){
 if(previews)parent.querySelectorAll('img[data-lite]').forEach(im=>previews.unobserve(im))
}
document.addEventListener('error',e=>{
 const im=e.target
 if(!im.matches?.('img[data-lite]')||im.dataset.recovered)return
 im.dataset.recovered='1'
 im.src=im.dataset.lite.replace('assets/lite/photo-','assets/photo/').replace('assets/lite/posts-','assets/posts/').replace(/(-poster)?\.webp$/,(s,p)=>p?s:'.jpg')
},true)
function render(target,items){
 const parent=$(target)
 resetImages(parent)
 parent.innerHTML=items.map(x=>{
  const n=x.photos?.length
  const count=n?(n>1?n+' '+w('photo'):''):x.time
  const link=x.post?'<a class="text-link" href="'+x.post+'" rel="noreferrer" target="_blank" aria-label="'+w('open')+' · '+tr(x.title)+' · '+label(x)+'">'+w('open')+' ↗</a>':''
  return '<article data-id="'+x.id+'"><button class="play" aria-haspopup="dialog"><span class="cover"><img loading="lazy" decoding="async" fetchpriority="low" alt="" src="'+preview(frame(x))+'">'+(n?'':'<i></i>')+(count?'<span class="count">'+count+'</span>':'')+'</span><span class="meta"><span>'+label(x)+'</span>'+(date(x)?'<span>'+date(x)+'</span>':'')+'</span><h3>'+tr(x.title)+'</h3></button>'+link+'</article>'
 }).join('')
 activate(parent)
 parent.querySelectorAll('.play').forEach((b,j)=>b.onclick=()=>openGroup(items.filter(x=>!!x.photos===!!items[j].photos),items[j]))
}
const filters=platforms.concat(['短片|短片|Films','圖文|图文|Photos'])
function wGroup(){
 $('.filters').innerHTML=filters.map((t,i)=>'<button aria-pressed="'+(i===filter)+'">'+tr(t)+'</button>').join('')
 all('.filters button').forEach((b,i)=>b.onclick=()=>{filter=i;wGroup();all('.filters button')[i].focus({preventScroll:true})})
 const selection=cases.filter(x=>!filter||channel(x)===filter||(filter===3&&!x.photos)||(filter===4&&x.photos))
 resetImages($('#pairs'))
 $('#pairs').innerHTML=selection.map(x=>{
  const title=tr(x.title),original=w(x.photos?'image':x.clip?'published':'original'),site=label(x)
  const stamp=x.photos?'':'<i></i><span class="count">'+(x.clip?x.time:cuts[x.id][1])+'</span>'
  const posted=x.photos?'':x.clip?'<span class="role">'+w('shot')+'</span>':'<button class="text-link posted">'+w('platformCut')+'</button>'
  return '<article class="pair'+(x.photos?' still':'')+'" data-id="'+x.id+'"><div class="pair-meta"><h3>'+title+'</h3><span>'+date(x)+'</span></div>'+
   '<div class="duo"><button class="original" aria-haspopup="dialog" aria-label="'+original+' · '+title+'"><span>'+original+'</span><span class="visual"><img loading="lazy" decoding="async" fetchpriority="low" data-lite="'+preview(frame(x))+'" alt="'+title+'">'+stamp+'</span></button>'+
   '<button class="proof" aria-haspopup="dialog" aria-label="'+site+' · '+w('capture')+'"><span>'+site+' · '+w('capture')+' ↗</span><span class="visual"><img loading="lazy" decoding="async" fetchpriority="low" data-lite="'+preview(proof(x))+'" alt="'+title+' · '+site+'"></span></button></div>'+
   '<div class="actions"><a class="text-link asset" target="_blank" rel="noreferrer" href="'+source(x)+'">'+w(x.photos?'show':'fullFilm')+' ↗</a>'+posted+
   '<a class="platform" href="'+x.post+'" target="_blank" rel="noreferrer">'+w('goto')+' '+site+' ↗</a></div></article>'
 }).join('')
 activate($('#pairs'))
 all('.pair').forEach((a,i)=>{
  a.querySelector('.original').onclick=()=>openGroup(selection,selection[i])
  if(!selection[i].photos)a.querySelector('.asset').onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();openGroup(selection,selection[i])}}
  a.querySelector('.proof').onclick=()=>openGroup(selection,selection[i],'proof')
  const btn=a.querySelector('.posted')
  if(btn)btn.onclick=()=>openGroup(selection.filter(x=>!x.photos&&!x.clip),selection[i],'posted')
 })
}
function draw(){
 document.documentElement.lang=['zh-Hant','zh-Hans','en'][lang]
 document.title=w('site')
 all('[data-copy]').forEach(el=>el.innerHTML=w(el.dataset.copy))
 all('nav button').forEach((b,i)=>{b.setAttribute('aria-pressed',lang===i);b.onclick=()=>{lang=i;draw()}})
 for(let k of ['close','prev','next'])$('#'+k).setAttribute('aria-label',w(k))
 wGroup()
 render('#albums',showcase.concat(albums))
 render('#terrace',tiago)
 render('#offers',air)
}
$('#watch').onclick=()=>openGroup([reel,...cases.filter(x=>x.time),...showcase],reel)
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
$('#close').onclick=()=>dlg.close()
dlg.onclose=()=>{stop();full.removeAttribute('src');from?.focus({preventScroll:true})}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onkeydown=e=>{if(e.target!==video&&queue.length>1){if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}
let touch
full.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null}
full.ontouchend=e=>{
 if(!touch||e.touches.length)return
 const d=e.changedTouches[0].clientX-touch.clientX
 if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-touch.clientY))move(d<0?1:-1)
 touch=null
}
function head(){
 $('.site-header').classList.toggle('is-scrolled',scrollY>35)
 const current=['#air','#tiago','#works','#films'].find(id=>$(id).getBoundingClientRect().top<innerHeight*.38)
 all('.jump a').forEach(a=>a.setAttribute('aria-current',a.hash===current?'location':'false'))
}
addEventListener('scroll',head,{passive:true});draw();head()
