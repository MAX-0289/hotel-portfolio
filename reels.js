'use strict'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const copy={
 site:'澳門酒店 · 社媒作品|澳门酒店 · 社媒作品|Macau Hotels · Social Stories',
 name:'澳門新濠影滙<br>W 酒店|澳门新濠影汇<br>W 酒店|W Macau<br>Studio City',
 films:'社媒作品|社媒作品|Social stories',watch:'播放精選|播放精选|Play reel',
 open:'查看原帖|查看原帖|View post',next:'下一項|下一项|Next',prev:'上一項|上一项|Previous',
 close:'關閉|关闭|Close',back:'回到頂部|回到顶部|Back to top',
 wShort:'W 酒店|W 酒店|W Macau',tShort:'古堡酒店|古堡酒店|São Tiago',aShort:'澳門航空|澳门航空|Air Macau',
 wFilms:'W 酒店 · 社媒短片|W 酒店 · 社媒短片|Social films',
 wPhotos:'W 酒店 · 社媒圖文|W 酒店 · 社媒图文|Photo stories',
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
 story('wet','年末假期 · 泳池與套房|年末假期 · 泳池与套房|A winter escape · Pool and suite',['pool','read','window'],red('67371f78000000003c019012'),'2024.11.18',true),
 story('dining','餐廳 · 海鮮自助餐|餐厅 · 海鲜自助餐|Dining · Seafood buffet',['w-08'],red('660f6c51000000000401a733'),'2024.04.24',true),
 story('morning','假日 · 窗邊晨光|假日 · 窗边晨光|Morning by the window',['window'],red('6817798c0000000021019687'),'2025.05.14',true),
 story('robe','客房 · 浴袍細節|客房 · 浴袍细节|In the room · Bathrobe',['w-07'],ig('p/C5nfgANpaNP'),'2024.04.11'),
 story('pour','早 C 晚 A · 咖啡時光|早 C 晚 A · 咖啡时光|Coffee by day, cocktails by night',['drip'],red('6523d6bb000000001e023269'),'2023.10.09'),
 story('lounge','潮堂 · 酒廊|潮堂 · 酒廊|Living Room · Lounge',['w-19'],ig('p/Cx7p9PkSoLK'),'2023.10.03'),
 story('coffee','冰滴咖啡 · 光影|冰滴咖啡 · 光影|Cold drip · Light and shadow',['w-20'],ig('p/Cxg977KAJgA'),'2023.09.23')
]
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
const stop=()=>{if(video.hasAttribute('src')){video.pause();video.removeAttribute('src');video.load()}}
function play(i){
 cur=i
 const {item:x,page}=queue[i]
 stop()
 const photo=!!x.photos
 video.hidden=photo
 full.hidden=!photo
 dlg.classList.toggle('image-view',photo)
 $('#now').textContent=tr(x.title)
 const number=photo&&x.photos.length>1?(page+1)+' / '+x.photos.length:''
 $('#version').textContent=[label(x),date(x),number].filter(Boolean).join('　·　')
 if(photo){
  full.alt=tr(x.title)+' '+number
  full.src='assets/photo/'+x.photos[page]+'.jpg'
 }else{
  full.removeAttribute('src')
  video.poster='assets/photo/'+x.cover
  video.src='assets/film/'+x.id+'.mp4'
  video.setAttribute('aria-label',tr(x.title))
 }
 if(!dlg.open){from=document.activeElement;dlg.showModal()}
 for(let b of [$('#next'),$('#prev')])b.style.visibility=queue.length<2?'hidden':'visible'
 if(!photo)video.play().catch(()=>{})
}
function openGroup(items,selected){
 queue=items.flatMap(item=>(item.photos||[null]).map((_,page)=>({item,page})))
 play(queue.findIndex(entry=>entry.item===selected))
}
function move(d){play((cur+d+queue.length)%queue.length)}
function render(target,items){
 const parent=$(target)
 parent.innerHTML=items.map(x=>{
  const n=x.photos?.length
  const count=n?(n>1?n+' '+w('photo'):''):x.time
  const link=x.post?'<a class="text-link" href="'+x.post+'" rel="noreferrer" target="_blank" aria-label="'+w('open')+' · '+tr(x.title)+' · '+label(x)+'">'+w('open')+' ↗</a>':''
  return '<article data-id="'+x.id+'"><button class="play" aria-haspopup="dialog"><span class="cover"><img loading="lazy" alt="" src="assets/photo/'+x.cover+'">'+(n?'':'<i></i>')+(count?'<span class="count">'+count+'</span>':'')+'</span><span class="meta"><span>'+label(x)+'</span>'+(date(x)?'<span>'+date(x)+'</span>':'')+'</span><h3>'+tr(x.title)+'</h3></button>'+link+'</article>'
 }).join('')
 parent.querySelectorAll('.play').forEach((b,j)=>b.onclick=()=>openGroup(items,items[j]))
}
function wGroup(){
 $('.filters').innerHTML=platforms.map((t,i)=>'<button aria-pressed="'+(i===filter)+'">'+tr(t)+'</button>').join('')
 all('.filters button').forEach((b,i)=>b.onclick=()=>{filter=i;wGroup();all('.filters button')[i].focus({preventScroll:true})})
 const keep=x=>!filter||channel(x)===filter
 render('#grid',wFilms.filter(keep))
 render('#stills',stories.filter(keep))
}
function draw(){
 document.documentElement.lang=['zh-Hant','zh-Hans','en'][lang]
 document.title=w('site')
 all('[data-copy]').forEach(el=>el.innerHTML=w(el.dataset.copy))
 all('nav button').forEach((b,i)=>{b.setAttribute('aria-pressed',lang===i);b.onclick=()=>{lang=i;draw()}})
 for(let k of ['close','prev','next'])$('#'+k).setAttribute('aria-label',w(k))
 wGroup()
 render('#terrace',tiago)
 render('#offers',air)
}
$('#watch').onclick=()=>openGroup([reel,...wFilms],reel)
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
 const current=['#air','#tiago','#films'].find(id=>$(id).getBoundingClientRect().top<innerHeight*.38)
 all('.jump a').forEach(a=>a.setAttribute('aria-current',a.hash===current?'location':'false'))
}
addEventListener('scroll',head,{passive:true});draw();head()
