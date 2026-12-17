const cases=[],pic=s=>s.includes('.')?s:s+'.webp', seq=(stem,count)=>Array.from({length:count},(_,i)=>stem+'-'+String(i+1).padStart(2,'0')+'.jpg')
function project(id,name,sub,items,films=[],style='',covers=[]){
 const photos=items.map(pic);
 cases.push({id,name:name.split('|'),sub:sub.split('|'),photos,films:films.map(([file,label,land,cover])=>({file,label:label.split('|'),land,cover:cover||file+'.jpg'})),style,covers:covers.length?covers.map(pic):photos.slice(0,2)})
}
project('w','澳門新濠影滙 W 酒店|澳门新濠影汇 W 酒店|W Macau – Studio City','Extreme WOW 套房、餐飲及水療體驗|Extreme WOW 套房、餐饮及水疗体验|Extreme WOW Suite, dining and spa rituals',
 ['w-macau-window-lounge','w-wow-suite','w-macau-window-bath',...seq('w',20)],
 [['spa','AWAY Spa · 香氛體驗|AWAY Spa · 香氛体验|AWAY Spa · Scent ritual'],['champagne','香檳派對|香槟派对|Champagne night'],['diva','DIVA · 粵式點心|DIVA · 粤式点心|DIVA · Dim sum'],['breakfast','客房導覽|客房导览|A room tour'],['wow','Extreme WOW · 入住體驗|Extreme WOW · 入住体验|A stay in the Extreme WOW Suite']],'',['w-macau-window-lounge','w-01.jpg'])
project('tiago','澳門聖地牙哥古堡酒店|澳门圣地牙哥古堡酒店|Pousada de São Tiago','古堡航拍、套房、庭院與餐飲|古堡航拍、套房、庭院与餐饮|Fortress aerials, suites, courtyard and dining',
 ['pousada-suite-bedroom','pousada-courtyard-pool','pousada-suite-lounge','pousada-bathroom','pousada-reading-lamp','pousada-private-terrace','pousada-garden-steps','pousada-chapel','pousada-fortress',...seq('ps',13),'pousada-cocktail'],
 [['fortress','沿着古堡石牆|沿着古堡石墙|Along the fortress walls'],['garden','濠江暮色|濠江暮色|Dusk over the harbour'],['suites','廚房裡的手工薄餅|厨房里的手工披萨|Handmade pizza in the kitchen']])
project('crowne','澳門皇冠假日酒店|澳门皇冠假日酒店|Crowne Plaza Macau','主廚個人形象片及後廚紀實|主厨个人形象片及后厨纪实|Chef portrait and life in the kitchen',
 ['chef-0','chef-4','chef-6',...seq('cp',5)],[['crowne-chef','皇廚 · 主廚形象片|皇厨 · 主厨形象片|Imperial Kitchen · Chef portrait',true,'crowne-chef-centred-cover.webp']])
project('centre','澳門公教中心|澳门公教中心|Catholic Centre of Macao','客房、聚會空間與建築細節|客房、聚会空间与建筑细节|Guest rooms, gathering spaces and architecture',seq('cc',16),[],'',['cc-01.jpg','cc-05.jpg'])
project('sofitel','澳門十六浦索菲特酒店|澳门十六浦索菲特酒店|Sofitel Macau at Ponte 16','內港水岸、酒店外觀及黃昏航拍|内港水岸、酒店外观及黄昏航拍|Inner Harbour, façades and dusk aerials',['sofitel-dusk','sofitel-waterfront','sofitel-facade','sofitel-harbour'])
project('hilton','惠州中海希爾頓酒店|惠州中海希尔顿酒店|Hilton Huizhou','客房配置、浴室與天台泳池|客房配置、浴室与天台泳池|Room layouts, bathrooms and rooftop pool',seq('hh',12),[],'',['hh-01.jpg','hh-04.jpg'])
project('garden','惠州希爾頓花園酒店|惠州希尔顿花园酒店|Hilton Garden Inn Huizhou','睡房色調與室內陳設|卧室色调与室内陈设|Guest room colours and interior details',seq('hg',6))
project('penguin','長隆企鵝酒店|长隆企鹅酒店|Chimelong Penguin Hotel','企鵝寶寶見面會 · 影片選幀|企鹅宝宝见面会 · 视频选帧|Penguin encounter · Film stills',['penguin-2.jpg','penguin-1.jpg'],[],'portraits')
project('bay','長隆橫琴灣酒店|长隆横琴湾酒店|Chimelong Hengqin Bay Hotel','園區外景 · 影片選幀|园区外景 · 视频选帧|Hotel grounds · Film stills',['bay-1.jpg'],[],'solo',['bay-1.jpg','bay-1.jpg'])
project('air','澳門航空|澳门航空|Air Macau','酒店及度假區登機牌禮遇系列|酒店及度假区登机牌礼遇系列|Boarding pass privileges at hotels and resorts',[],
 [['andaz','澳門安達仕酒店|澳门安达仕酒店|Andaz Macau'],['galaxy','澳門銀河|澳门银河|Galaxy Macau'],['lisboeta','澳門葡京人|澳门葡京人|Lisboeta Macau'],['mgm','美高梅|美高梅|MGM'],['buffet','上葡京 · 自助山|上葡京 · 自助山|Grand Lisboa Palace · The Grand Buffet'],['cod','新濠天地|新濠天地|City of Dreams']].map(([id,title])=>['airmacau-'+id,title,false,'airmacau-'+id+'-poster.webp']).concat([
 ['mandarin','文華東方酒店|文华东方酒店|Mandarin Oriental'],['sands','金沙度假區|金沙度假区|Sands Resorts'],['studio','新濠影滙|新濠影汇|Studio City'],['fest','美高梅啤酒節|美高梅啤酒节|MGM Oktoberfest'],['mgm25','美高梅 · 2025|美高梅 · 2025|MGM · 2025'],['mgm24','美高梅 · 2024|美高梅 · 2024|MGM · 2024'],['galaxy25','澳門銀河 · 2025|澳门银河 · 2025|Galaxy Macau · 2025'],['galaxy24','澳門銀河 · 2024|澳门银河 · 2024|Galaxy Macau · 2024'],['lisboeta24','澳門葡京人 · 2024|澳门葡京人 · 2024|Lisboeta Macau · 2024'],['buffet-film','上葡京 · 自助山餐飲影片|上葡京 · 自助山餐饮影片|Dining at The Grand Buffet',true]]),'',['buffet-film.jpg','airmacau-andaz-poster'])
project('diasorin','DiaSorin|DiaSorin|DiaSorin','澳門 W 酒店 · 亞太區經銷商年會|澳门 W 酒店 · 亚太区经销商年会|Asia Pacific distributor meeting at W Macau',['live-diasorin-1','live-diasorin-2','diasorin-award','diasorin-trophies'])
project('lexinda','Lexinda|Lexinda|Lexinda','澳門上葡京 · 花園人像|澳门上葡京 · 花园人像|Portraits in the Grand Lisboa Palace gardens',Array.from({length:8},(_,i)=>'lex-published-'+(i+1)),[],'portraits')
project('handa','Nayamat Handa|Nayamat Handa|Nayamat Handa','永利皇宮 · 旅拍人像|永利皇宫 · 旅拍人像|Travel portraits at Wynn Palace',['wynn-6','wynn-7'],[],'portraits')
project('yusuke','Yusuke|Yusuke|Yusuke','新濠影滙 · 入住紀錄|新濠影汇 · 入住记录|A stay at Studio City',['yusuke'],[],'solo',['yusuke','yusuke'])
project('forum','第十二屆兩岸暨港澳服務業論壇|第十二届两岸暨港澳服务业论坛|12th Cross-Strait, Hong Kong and Macao Services Forum','澳門威尼斯人金光會展 · 論壇現場|澳门威尼斯人金光会展 · 论坛现场|Cotai Expo at The Venetian Macao · Conference photography',['forum-DSC01445','forum-DSC01576','forum-DSC01520'])
