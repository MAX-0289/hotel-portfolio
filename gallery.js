'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), num=n=>String(n).padStart(2,'0')
const words={index:'客戶索引|客户索引|Client index',film:'影片|影片|Films',photo:'攝影|摄影|Photography',open:'瀏覽作品|浏览作品|View project',client:'客戶|客户|Client',flip:'翻面|翻面|Flip cover',all:'全部|全部|All',close:'關閉|关闭|Close',next:'下一項|下一项|Next',prev:'上一項|上一项|Previous',play:'繼續輪播|继续轮播|Resume',pause:'暫停輪播|暂停轮播|Pause',title:'酒店作品|酒店作品|Hotel portfolio'}
let lang=0,slide=0,filter='all',active=cases[0],timer,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,view=[],pos=0
const tr=v=>typeof v==='string'?v.split('|')[lang]||v:v[lang],w=k=>tr(words[k]),img=id=>'./assets/photo/'+id,link=c=>'#case/'+c.id
const stars=['w','tiago','crowne','centre','hilton'].map(id=>cases.find(c=>c.id===id))
const gallery=$('dialog'),buttons=$$('.languages button')
let from=null
function init(){
 const slides=$('.hero-slides')
 stars.forEach((c,i)=>{
  if(i){let el=document.createElement('div');el.className='hero-slide';el.innerHTML='<picture>'+(i===1?'<source media="(max-width:650px)" data-src="./assets/photo/pousada-mobile.webp">':'')+'<img alt="" data-src="'+img(c.covers[0])+'"></picture>';slides.append(el)}
  const a=document.createElement('button');a.className='hero-dot';a.textContent=num(i+1);a.onclick=()=>{paused=true;setSlide(i)};$('.hero-dots').append(a)
 })
 buttons.forEach((b,i)=>b.onclick=()=>{lang=i;draw(false)})
 $('.auto').onclick=()=>{paused=!paused;setSlide(slide)}
 $('.flip-button').onclick=()=>$('.case-stage').classList.toggle('is-flipped')
 $('.close').onclick=()=>gallery.close()
 $('.prev').onclick=()=>move(-1);$('.next').onclick=()=>move(1)
 gallery.onclose=()=>{$('#media').replaceChildren();if(from?.isConnected)from.focus({preventScroll:true});from=null}
 gallery.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)})
 let swipe=el=>{let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(y-e.changedTouches[0].clientY)*1.3||e.target.tagName==='VIDEO')return;if(el===gallery)move(Math.sign(dx));else{paused=true;setSlide(slide+Math.sign(dx))}},{passive:true})}
 swipe(gallery);swipe($('.hero'))
 addEventListener('hashchange',()=>draw(true))
 addEventListener('scroll',header,{passive:true});document.addEventListener('visibilitychange',cycle)
 draw(true)
}
function header(){$('.site-header').classList.toggle('is-scrolled',scrollY>36||$('main').hidden)}
function cycle(){clearInterval(timer);if(!paused&&!document.hidden&&!$('main').hidden)timer=setInterval(()=>{if(scrollY<innerHeight*.7&&!$('.hero').contains(document.activeElement))setSlide(slide+1)},8200)}
function setSlide(i){
 slide=(i+stars.length)%stars.length;let c=stars[slide]
 const el=$$('.hero-slide')[slide]
 for(let n of el.querySelectorAll('[data-src]')){n[n.tagName==='SOURCE'?'srcset':'src']=n.dataset.src;n.removeAttribute('data-src')}
 $$('.hero-slide').forEach((n,j)=>n.classList.toggle('is-active',j===slide))
 $$('.hero-dot').forEach((n,j)=>{n.classList.toggle('is-active',j===slide);n.setAttribute('aria-pressed',j===slide);n.setAttribute('aria-label',tr(stars[j].name))})
 $('.hero-eyebrow').textContent=c.name[lang===2?0:2];$('.hero h1').textContent=tr(c.name);$('.hero-subtitle').textContent=tr(c.sub)
 $('.hero .pill-btn-ivory').href=link(c);$('.hero-slide-caption').textContent=[c.films.length?w('film'):'',w('photo')].filter(Boolean).join('　/　')
 $('.auto').textContent=paused?'▷':'Ⅱ';$('.auto').setAttribute('aria-label',w(paused?'play':'pause'));cycle()
}
function preview(c){
 active=c;$('.case-stage').classList.remove('is-flipped')
 $$('.case-face img').forEach((im,i)=>{im.src=img(c.covers[i]);im.alt=tr(c.name)})
 $('.case-stage').classList.toggle('tall',!!c.style);$('.flip-button').hidden=c.covers[0]===c.covers[1]
 $('.case-copy h3').textContent=tr(c.name)
 $('.case-copy .eyebrow').textContent=c.name[lang===2?0:2]
 $('.synopsis').textContent=tr(c.sub)
 $('.case-link').href=$('.case-rotator').href=link(c)
 $$('.case-row').forEach(b=>{b.classList.toggle('is-selected',b.dataset.id===c.id);b.setAttribute('aria-pressed',b.dataset.id===c.id)})
}
function renderIndex(){
 let list=cases.filter(c=>filter==='all'||c[filter+'s'].length)
 $('.work-filters').innerHTML=['all','film','photo'].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+w(k)+'</button>').join('')
 $$('.work-filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderIndex()})
 $('#counter').textContent=num(list.length)
 $('.case-index').innerHTML=list.map(c=>'<li class="case-item"><button class="case-row" data-id="'+c.id+'"><strong>'+tr(c.name)+'</strong><span class="case-type">'+tr(c.sub)+'</span></button><a class="case-open" href="'+link(c)+'" aria-label="'+w('open')+' · '+tr(c.name)+'">↗</a></li>').join('')
 $$('.case-row').forEach((b,i)=>{
   let c=list[i];b.onpointerenter=e=>{if(e.pointerType==='mouse')preview(c)}
   b.onfocus=()=>preview(c);b.onclick=()=>{preview(c);location.hash=link(c)}
 })
 preview(list.includes(active)?active:list[0])
}
function move(diff){show((pos+diff+view.length)%view.length)}
function show(i){
 let item=view[i];pos=i
 const m=document.createElement(item.file?'video':'img')
 if(item.file){m.controls=true;m.playsInline=true;m.poster=img(item.cover);m.src='./assets/film/'+item.file+'.mp4';m.setAttribute('aria-label',item.title)}
 else{m.src=img(item.photo);m.alt=item.title}
 $('#media').replaceChildren(m);$('.caption').textContent=item.title;$('.count').textContent=num(i+1)+' / '+num(view.length)
 $('.prev').hidden=$('.next').hidden=view.length<2
 if(!gallery.open)gallery.showModal()
 if(item.file)m.play().catch(()=>{})
}
function detail(c,cat){
 let title=c?tr(c.name):w(cat),data=c?[c]:cases
 let body='<div class="inside"><div class="backline"><a href="#projects">←　'+w('index')+'</a><span class="eyebrow">'+(c?c.name[lang===2?0:2]:'Hotel Portfolio')+'</span></div><h1>'+title+'</h1>'
 if(c)body+='<p class="summary">'+tr(c.sub)+'</p>'
 view=[]
 for(let d of data){
  let films=cat!=='photo'&&d.films.length,photos=cat!=='film'&&d.photos.length
  if(!films&&!photos)continue
  if(!c)body+='<h2><a href="'+link(d)+'">'+tr(d.name)+' ↗</a></h2>'
  if(films){
   body+=(c?'<h2>'+w('film')+'</h2>':'')+'<div class="entries">'
   for(let f of d.films){
    let title=tr(d.name)+' · '+tr(f.label)
    body+='<button class="movie'+(f.land?' land':'')+'" data-media="'+view.length+'"><div class="tile"><img loading="lazy" alt="" src="'+img(f.cover)+'"></div><span>'+tr(f.label)+'</span></button>'
    view.push({...f,title})
   }
   body+='</div>'
  }
  if(photos){
   body+=(c?'<h2>'+w('photo')+'</h2>':'')+'<div class="entries stills '+d.style+'">'
   for(let [i,p] of d.photos.entries()){
    let title=tr(d.name)+' · '+w('photo')+' '+num(i+1)
    body+='<button data-media="'+view.length+'"><div class="tile"><img loading="lazy" src="'+img(p)+'" alt="'+title+'"></div></button>'
    view.push({photo:p,title})
   }
   body+='</div>'
  }
 }
 const next=cases[(cases.indexOf(c)+1)%cases.length]
 body+='<div class="bottom"><a href="#projects">← '+w('index')+'</a><a href="'+link(next)+'">'+tr(next.name)+' →</a></div></div>'
 $('#collection').innerHTML=body
 $$('[data-media]').forEach(b=>b.onclick=()=>{from=b;show(Number(b.dataset.media))})
 document.title=title+' · Hotel Portfolio'
}
function draw(nav){
 if(gallery.open)gallery.close()
 document.documentElement.lang=buttons[lang].lang
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===lang))
 $$('[data-i]').forEach(n=>n.textContent=w(n.dataset.i))
 for(let k of ['next','prev','close'])$('.'+k).setAttribute('aria-label',w(k))
 const h=location.hash, c=cases.find(x=>link(x)===h), cat=h==='#films'?'film':h==='#photos'?'photo':null
 $('main').hidden=!!(c||cat);$('#collection').hidden=!$('main').hidden
 if(c||cat){if(c)active=c;detail(c,cat);clearInterval(timer)}
 else{if(h==='#top')filter='all';document.title=w('title')+' · Hotel Portfolio';$('#collection').replaceChildren();setSlide(slide);renderIndex()}
 if(nav)scrollTo({top:h==='#projects'?$('#projects').offsetTop-$('.site-header').offsetHeight:0,behavior:'instant'})
 header()
}
init()
