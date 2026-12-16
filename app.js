(()=>{
'use strict';
const $=id=>document.getElementById(id), all=window.library, by=id=>all.find(x=>x.id===+id), panel=$('panel');
const paths={search:'M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',heart:'M12 21L3 12C-3 4 7 0 12 6C17 0 27 4 21 12Z',moon:'M21 15A10 10 0 0 1 9 3 10 10 0 1 0 21 15Z',copy:'M9 9H21V21H9Z M5 15H3V3H15V5',grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',list:'M3 5H21M3 12H21M3 19H21',filter:'M3 7H9M13 7H21M3 17H14M18 17H21M9 4V10H13V4ZM14 14V20H18V14Z',close:'M5 5L19 19M19 5L5 19',compare:'M2 4H10V20H2ZM14 4H22V20H14Z',chart:'M4 20V13H8V20ZM10 20V4H14V20ZM16 20V9H20V20Z',work:'M2 7H22V21H2ZM8 7V3H16V7M2 12H22M12 11V14',book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',pen:'M4 16L17 3L21 7L8 20L3 21ZM14 6L18 10',box:'M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22',cycle:'M12 2A10 10 0 1 0 22 12H12ZM16 2V8H22Z',tick:'M3 12L9 18L21 5'};
const icon=n=>'<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[n]+'"/></svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(act,label,id='',cls='',hint='')=>`<button data-act="${act}" data-id="${id}" class="${cls}" ${hint?'title="'+esc(hint)+'" aria-label="'+esc(hint)+'"':''}>${label}</button>`;
const unique=k=>[...new Set(all.map(x=>x[k]))],cats=unique('category'), purposes=unique('purpose'),styles=unique('style');
const layouts='추세 차트|전환 퍼널|양쪽 비교표|단계별 로드맵|프로세스|SWOT|피라미드|순환도|타임라인|KPI 대시보드|마인드맵|조직 네트워크|스토리보드|학습 카드|입체 시스템|위험 매트릭스|전략 캔버스|막대 차트|벤 다이어그램|체크리스트|목표 산맥|병풍|픽셀 맵|수채화 방사도'.split('|');
let db={fav:[],recent:[],saved:[],copies:[],dark:false},cat='',purpose='',style='',limit=24,list=false,compare=[],items=[],current=0,timer,folder='';
try{Object.assign(db,JSON.parse(localStorage.getItem('infoPalette1')||'{}'))}catch{}
const toast=t=>{let e=$('toast');(panel.open?panel:document.body).append(e);e.textContent=t;e.hidden=false;clearTimeout(timer);timer=setTimeout(()=>e.hidden=true,2400)};
function persist(){try{localStorage.setItem('infoPalette1',JSON.stringify(db))}catch{toast('브라우저 저장 공간을 확인하세요. JSON 백업을 권장합니다.')}header()}
function header(){document.body.classList.toggle('dark',db.dark);$('vault').innerHTML=icon('heart')+'보관함 <b>'+db.fav.length+'</b>';document.querySelector('[data-act=theme]').innerHTML=icon('moon')}
window.download=(name,text)=>{let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
window.copyText=async text=>{try{await navigator.clipboard.writeText(text)}catch{let field=document.createElement('textarea');field.value=text;(panel.open?panel:document.body).append(field);field.select();let ok=document.execCommand('copy');field.remove();if(!ok){toast('텍스트를 직접 선택해 복사하세요');return false}}
if(text!==location.href){db.copies=[text,...db.copies.filter(v=>v!==text)].slice(0,30);persist()}toast('복사했습니다');return true};
window.savePrompt=(x,text,f)=>{db.saved.unshift({id:x.id,text,folder:(f||'').trim()||'기본'});persist();toast('보관함에 저장했습니다')};
function heart(x){return btn('fav',icon('heart'),x.id,'fav clear'+(db.fav.includes(x.id)?' on':''),db.fav.includes(x.id)?'즐겨찾기 해제':'즐겨찾기 추가')}
function medium(x){
  if(x.id===1)return '생태 지도 일러스트';
  return basic(x).split(' 스타일에 ')[1]?.split('의 표현을 접목한다.')[0] || x.style;
}
function card(x){return `<article>${btn('detail',art(x,true),x.id,'preview',x.title+' 자세히 보기')}<div class="caption row">${btn('detail',x.title,x.id,'title clear',x.title)}${heart(x)}${btn('copy',icon('copy')+'복사',x.id,'','프롬프트 복사')}</div><div class="meta">${esc(medium(x))} · ${layouts[x.layout]}</div>${btn('pick',icon(compare.includes(x.id)?'tick':'compare'),x.id,'check'+(compare.includes(x.id)?' selected':''),'비교 선택')}</article>`}
function render(reset=true){
if(reset)limit=24;
let q=$('query').value.trim().toLowerCase().split(/\s+/);
items=all.filter(x=>(!$('generatedOnly')?.checked||exampleImages[x.id])&&(!cat||cat===x.category)&&(!purpose||purpose===x.purpose)&&(!style||style===x.style)&&q.every(k=>[x.title,x.english,x.purpose,x.category,x.style,medium(x),...x.labels,layouts[x.layout],x.id].join(' ').toLowerCase().includes(k)));
if($('sort').selectedIndex===1)items.sort((a,b)=>a.title.localeCompare(b.title,'ko'));
if(!$('sort').selectedIndex){
  const layoutCounts=new Map();
  items=items.map(x=>{
    const n=layoutCounts.get(x.layout)||0;
    layoutCounts.set(x.layout,n+1);
    return [n,x];
  }).sort(([a,x],[b,y])=>a-b || (x.id<=4||y.id<=4?x.id-y.id:(x.id*137%361)-(y.id*137%361))).map(v=>v[1]);
}
$('count').textContent=items.length+'개 디자인';
$('gallery').classList.toggle('list',list);
$('gallery').innerHTML=items.slice(0,limit).map(card).join('')||'<div class="empty">조건에 맞는 디자인이 없습니다.'+btn('reset','전체 보기')+'</div>';
$('more').hidden=items.length<=limit;
$('chips').innerHTML=['',...cats].map((c,i)=>btn('cat',(i?icon(['chart','cycle','compare','list','work','book','grid','pen','cycle','box','box','book','pen','grid'][i-1]||'grid'):'')+(c.split('·')[0]||'전체'),i,c===cat?'selected':'')).join('');
$('summary').innerHTML=[purpose,style].filter(Boolean).map(esc).join(' · ')+(cat||purpose||style||$('query').value?btn('reset','초기화','','clear'):'');
for(let k of ['grid','list'])document.querySelector('[data-act='+k+']').classList.toggle('selected',list===(k==='list'));
tray()}
function tray(){$('tray').hidden=!compare.length;$('tray').innerHTML='선택 '+compare.length+'/4 '+btn('compare','디자인 비교')+btn('clear','선택 해제')}
function url(id){if(location.protocol!=='file:'){let u=new URL(location.href);if(id)u.searchParams.set('id',id);else u.searchParams.delete('id');history.replaceState(null,'',u)}}
function show(title,html){document.body.append($('toast'));panel.innerHTML='<div class="bar row"><h2 id="heading">'+esc(title)+'</h2>'+btn('close',icon('close'),'','','닫기')+'</div><div class="content">'+html+'</div>';if(!panel.open)panel.showModal();panel.scrollTop=0}
panel.onclose=()=>{if(!panel.open){current=0;url();document.body.append($('toast'))}};
const cards=arr=>'<div class="cards">'+arr.map(card).join('')+'</div>';
function detail(x,initial=''){
current=x.id;url(x.id);db.recent=[x.id,...db.recent.filter(i=>i!==x.id)];persist();
show(x.title,`<div class="detail"><div><div class="bigart">${art(x)}</div><div class="actions row">${btn('zoom','확대')}${heart(x)}${btn('share','링크 복사')}${btn('prev','이전')}${btn('next','다음')}</div><small>${exampleImages[x.id]?"AI 생성 예시입니다. 글자와 수치는 실제 사용 전에 확인하세요.":"아직 실제 생성 이미지가 없습니다."}</small><h3>${esc(medium(x))} · ${layouts[x.layout]}</h3><p>${x.tip} ${x.caution}</p><b>${x.english}</b><section class="source"><h3>${exampleImages[x.id]?'이미지 생성에 사용한 프롬프트':'기본 프롬프트'}</h3><p>${esc(basic(x))}</p><div class="actions row">${btn('copy',icon('copy')+'프롬프트 복사',x.id,'primary')}${exampleImages[x.id]?'<a download="InfoPalette-'+x.id+'.webp" href="'+imagePath(x)+'">예시 저장</a>':''}</div></section></div><div>${maker(x,initial)}</div></div><h3>함께 보면 좋은 디자인</h3>${cards(all.filter(y=>y.category===x.category&&y.id!==x.id).slice(0,4))}`);bindMaker(x)}
function select(id,label,choices,v){return '<label>'+label+'<select id="'+id+'"><option value="">전체</option>'+choices.map(c=>'<option '+(c===v?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label>'}
function vault(tab=0){
let fs=[...new Set(db.saved.map(x=>x.folder))];
if(!fs.includes(folder))folder='';
let rows=tab===2?db.saved:db.copies.map(text=>({text}));
show('내 보관함','<div class="actions row">'+['즐겨찾기','최근 열람','저장한 프롬프트','복사 기록'].map((t,i)=>btn('tab',t,i,i===tab?'primary':'')).join('')+'</div><p>이 브라우저에만 저장됩니다. 백업에는 직접 입력한 내용도 포함됩니다.</p><div class="actions row">'+btn('export','JSON 내보내기')+btn('import','JSON 불러오기')+'</div>'+(tab<2?cards((tab?db.recent:db.fav).map(by).filter(Boolean)):(tab===2?select('folder','폴더 ',fs,folder):'')+rows.map((r,i)=>tab===2&&folder&&r.folder!==folder?'':'<div class="entry"><b>'+esc(tab===2?r.folder+' · '+by(r.id).title:'복사한 프롬프트')+'</b><details><summary>'+esc(r.text.slice(0,55))+'…</summary><pre>'+esc(r.text)+'</pre></details><div class="row actions">'+btn('recopy', '복사',tab+'-'+i)+(tab===2?btn('edit','열기',i):'')+btn('remove','삭제',tab+'-'+i)+'</div></div>').join(''))+(![db.fav,db.recent,db.saved,db.copies][tab].length?'<p class="empty">아직 저장된 항목이 없습니다.</p>':''));
if($('folder'))$('folder').onchange=e=>{folder=e.target.value;vault(2)}}
function compareView(){
show('디자인 비교','<p>정보량과 추천 용도는 편집 기준입니다.</p><div class="options">'+compare.map(by).map(x=>`<div><div class="bigart">${art(x)}</div><h3>${x.title}</h3><p>${x.style} · ${layouts[x.layout]}<br>정보량 ${[2,5,9,15,16,17].includes(x.layout)?'많음':'보통'}</p><b>${x.purpose}</b><p>${x.tip}</p>${btn('detail','제작하기',x.id,'primary')}</div>`).join('')+'</div>')}
function go(){render();$('collection').scrollIntoView()}
document.addEventListener('click',e=>{
let b=e.target.closest('[data-act]');if(!b)return;
let {act,id}=b.dataset,x=by(id),[tab,i]=id?.split('-').map(Number)||[];
switch(act){
case 'theme':db.dark=!db.dark;persist();break;
case 'home':case 'reset':cat=style=purpose=$('query').value='';if($('generatedOnly'))$('generatedOnly').checked=false;go();break;
case 'purpose':show('무엇을 전달하고 싶으세요?','<div class="options">'+purposes.map((p,i)=>btn('use',p,i)).join('')+'</div>');break;
case 'use':purpose=purposes[+id];cat=style=$('query').value='';panel.close();go();break;
case 'filter':show('상세 필터','<div class="options">'+select('fc','카테고리',cats,cat)+select('fp','목적',purposes,purpose)+select('fs','스타일',styles,style)+'</div><div class="actions row">'+btn('apply','결과 보기','','primary')+'</div>');break;
case 'apply':cat=$('fc').value;purpose=$('fp').value;style=$('fs').value;panel.close();go();break;
case 'cat':cat=cats[+id-1]||'';render();break;
case 'grid':case 'list':list=act==='list';render(false);break;
case 'more':limit+=24;render(false);break;
case 'detail':detail(x);break;
case 'maker':if(items.length)detail(items[0]);else toast('검색 조건을 변경하세요');break;
case 'guide':show('활용 가이드와 용어사전',guide());break;
case 'about':show('InfoPalette · 인포팔레트','<p>교육과 업무를 위한 한국어 프롬프트 라이브러리입니다. 360개 프롬프트를 주제와 표현 방식에 따라 탐색할 수 있습니다. AI 예시마다 실제 생성에 사용한 프롬프트를 제공합니다. 디자인을 선택하고 자료를 입력한 뒤 프롬프트를 복사해 외부 AI에 붙여넣으세요.</p><p>미리보기는 구성 예시이며 수치는 가상입니다. AI 결과는 모델에 따라 다릅니다. 원본 자료는 서버로 보내지 않습니다. 저장 및 복사 기록은 브라우저에 남으므로 민감한 자료는 제외하세요.</p><a href="https://furoku.github.io/bananaX/projects/infographic-evaluation/ko/">탐색 방식 참고 · BananaX</a>');break;
case 'zoom':$('zoom').innerHTML='<div class="bigart">'+art(by(current))+'</div>'+btn('unzoom',icon('close'),'','','닫기');$('zoom').showModal();break;
case 'unzoom':$('zoom').close();break;
case 'prev':case 'next':{let arr=items.includes(by(current))?items:all;detail(arr[(arr.indexOf(by(current))+(act==='prev'?-1:1)+arr.length)%arr.length]);break}
case 'copy':copyText(basic(x));break;
case 'share':copyText(location.href);break;
case 'fav':db.fav=db.fav.includes(x.id)?db.fav.filter(n=>n!==x.id):[x.id,...db.fav];persist();document.querySelectorAll('[data-act=fav][data-id="'+id+'"]').forEach(el=>el.outerHTML=heart(x));if(panel.open&&$('heading').textContent==='내 보관함')vault();break;
case 'pick':if(compare.includes(x.id))compare=compare.filter(n=>n!==x.id);else if(compare.length<4)compare.push(x.id);else return toast('최대 4개까지 비교할 수 있습니다');render(false);if(panel.open)panel.close();break;
case 'clear':compare=[];render(false);break;
case 'compare':if(compare.length<2)toast('비교할 디자인을 2개 이상 선택하세요');else compareView();break;
case 'vault':vault();break;
case 'tab':vault(+id);break;
case 'edit':detail(by(db.saved[+id].id),db.saved[+id].text);break;
case 'recopy':copyText(tab===2?db.saved[i].text:db.copies[i]);break;
case 'remove':(tab===2?db.saved:db.copies).splice(i,1);persist();vault(tab);break;
case 'export':download('InfoPalette.json',JSON.stringify(db,null,2));break;
case 'import':$('upload').click();break;
case 'close':url();panel.close();break;
}});
$('upload').onchange=async e=>{try{let a=JSON.parse(await e.target.files[0].text());
if(![a.fav,a.recent,a.copies,a.saved].every(Array.isArray)||![...a.fav,...a.recent].every(id=>Number.isInteger(id)&&by(id))||!a.copies.every(t=>typeof t==='string')||!a.saved.every(r=>Number.isInteger(r.id)&&by(r.id)&&typeof r.text==='string'&&typeof r.folder==='string'))throw Error();
for(let k of ['fav','recent','copies'])db[k]=[...new Set([...db[k],...a[k]])];
for(let r of a.saved)if(!db.saved.some(s=>s.id===r.id&&s.text===r.text&&s.folder===r.folder))db.saved.push({id:r.id,text:r.text,folder:r.folder});persist();render(false);vault();toast('백업을 합쳤습니다')}catch{toast('올바른 InfoPalette 백업을 선택하세요')}e.target.value=''};
$('query').oninput=()=>render();$('sort').onchange=()=>render();
document.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!panel.open){e.preventDefault();$('query').focus()}};
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));$('filter').innerHTML=icon('filter')+'필터';
const generated=Object.keys(exampleImages).length;
$('examples-info').innerHTML=generated===all.length?'':`<label><input id="generatedOnly" type="checkbox"> AI 생성 예시만 보기 (${generated}개)</label>`;
if($('generatedOnly'))$('generatedOnly').onchange=()=>render();
header();render();let start=by(new URLSearchParams(location.search).get('id'));if(start)detail(start);
})();
