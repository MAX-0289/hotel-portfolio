'use strict'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const films=[
 ['social','社媒精選|社媒精选|Showreel','00:19','entrance'],
 ['spa-ig','AWAY Spa · 擴香石工作坊|AWAY Spa · 扩香石工作坊|AWAY Spa · Scent workshop','00:41','entrance','2026.01.19','https://www.instagram.com/wmacaustudiocity/reel/DTsElQpE6uj/'],
 ['spa','AWAY Spa · 擴香石工作坊|AWAY Spa · 扩香石工作坊|AWAY Spa · Scent workshop','00:41','ritual','2026.01.23','6973838a000000000a03cfe1'],
 ['champagne','香檳暢飲之夜|香槟畅饮之夜|Champagne night','00:14','champagne','2025.05.28','6836a115000000001101f2ba'],
 ['diva','嬅 · 高空粵菜午餐|嬅 · 高空粤菜午餐|DIVA · Cantonese lunch','00:32','diva','2025.05.02','6814997e000000000e004d86'],
 ['breakfast','套房與觀景早餐|套房与观景早餐|A suite with a view','00:23','breakfast','2025.04.23','6808c623000000001202fee2']
]
const text={name:'澳門新濠影滙<br>W 酒店|澳门新濠影汇<br>W 酒店|W Macau<br>Studio City',films:'社媒短片|社媒短片|Social films',watch:'播放精選|播放精选|Play reel',open:'查看原帖|查看原帖|View post',next:'下一條|下一条|Next',prev:'上一條|上一条|Previous',close:'關閉|关闭|Close'}
const platforms=['全部|全部|All','Instagram','小紅書|小红书|Rednote']
let lang=0,filter=0,cur=0,queue=[],from
const tr=t=>t.split('|')[lang]||t, w=k=>tr(text[k]), platform=i=>i===1?1:2
const dlg=$('dialog'),video=$('video')
function play(i){
 cur=i
 let [id,title,duration,cover,date]=films[i]
 $('#now').textContent=tr(title)
 $('#version').textContent=i?tr(platforms[platform(i)])+'　/　'+date:'W Macau – Studio City'
 video.poster='assets/photo/'+cover+'.jpg'
 video.src='assets/film/'+id+'.mp4'
 video.setAttribute('aria-label',tr(title))
 if(!dlg.open){from=document.activeElement;dlg.showModal()}
 for(let b of [$('#next'),$('#prev')])b.style.visibility=queue.length<2?'hidden':'visible'
 video.play().catch(()=>{})
}
function move(d){play(queue[(queue.indexOf(cur)+d+queue.length)%queue.length])}
function draw(){
 document.documentElement.lang=['zh-Hant','zh-Hans','en'][lang]
 document.title=w('name').replace('<br>',' ')+' · '+w('films')
 all('[data-copy]').forEach(el=>el.innerHTML=w(el.dataset.copy))
 all('nav button').forEach((b,i)=>{b.setAttribute('aria-pressed',lang===i);b.onclick=()=>{lang=i;draw()}})
 for(let k of ['close','prev','next'])$('#'+k).setAttribute('aria-label',w(k))
 $('.filters').innerHTML=platforms.map((t,i)=>'<button aria-pressed="'+(i===filter)+'">'+tr(t)+'</button>').join('')
 all('.filters button').forEach((b,i)=>b.onclick=()=>{filter=i;draw()})
 let list=[1,2,3,4,5].filter(i=>!filter||platform(i)===filter)
 $('#grid').innerHTML=list.map(i=>{
  let [id,title,duration,cover,date,post]=films[i]
  let url=i===1?post:'https://www.xiaohongshu.com/explore/'+post
  return '<article><button class="play"><span class="cover"><img loading="lazy" alt="" src="assets/photo/'+cover+'.jpg"><i></i><span class="count">'+duration+'</span></span><span class="meta"><span>'+tr(platforms[platform(i)])+'</span><span>'+date+'</span></span><h3>'+tr(title)+'</h3></button><a class="text-link" href="'+url+'" rel="noreferrer" target="_blank">'+w('open')+' ↗</a></article>'
 }).join('')
 all('.play').forEach((b,j)=>b.onclick=()=>{queue=list;play(list[j])})
}
$('#watch').onclick=()=>{queue=[0,1,2,3,4,5];play(0)}
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
$('#close').onclick=()=>dlg.close()
dlg.onclose=()=>{video.pause();video.removeAttribute('src');video.load();from?.focus({preventScroll:true})}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onkeydown=e=>{if(e.target!==video&&queue.length>1){if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}
function head(){$('.site-header').classList.toggle('is-scrolled',scrollY>35)}
addEventListener('scroll',head,{passive:true});head();draw()
