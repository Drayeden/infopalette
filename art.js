(function () {
  'use strict';

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const text = (x, y, value, size = 18, weight = 700, fill = '#15213d', anchor = 'start') =>
    `<text x="${x}" y="${y}" font-family="Pretendard,Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(value)}</text>`;
  const round = (x, y, w, h, fill, r = 20, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const line = (x1, y1, x2, y2, stroke, width = 3, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const labels = (item) => (item.labels || ['발견', '설계', '실행', '성장']).map(esc);
  const colors = (item) => item.colors?.length >= 3 ? item.colors : ['#335CFF', '#7258E8', '#FF7961'];

  function frame(item, body) {
    const [a, b, c] = colors(item);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500" role="img" aria-label="${esc(item.title)} 인포그래픽 미리보기">
      <defs>
        <linearGradient id="g${item.id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
        <filter id="s${item.id}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#16244a" flood-opacity=".12"/></filter>
      </defs>
      <rect width="600" height="500" rx="22" fill="#f7f9ff"/>
      <circle cx="548" cy="-12" r="112" fill="${a}" opacity=".07"/><circle cx="-20" cy="490" r="90" fill="${c}" opacity=".07"/>
      ${text(34, 45, item.english || item.category, 12, 800, a)}
      ${text(34, 77, item.title, 26, 900)}
      ${line(34, 94, 566, 94, '#dfe5f2', 2)}
      ${body}
    </svg>`;
  }

  function trend(item) {
    const l = labels(item), [a, b, c] = colors(item);
    const pts = [[78,345],[170,302],[250,265],[350,180]];
    return `${round(38,119,355,278,'#fff',20,'filter="url(#s'+item.id+')"')}
      ${[160,220,280,340].map(y => line(58,y,372,y,'#e8edf7',1)).join('')}
      <polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff" stroke="${a}" stroke-width="5"/>${text(p[0],380,l[i%4],11,700,'#667085','middle')}`).join('')}
      ${round(414,119,150,148,'#fff',20,'filter="url(#s'+item.id+')"')}
      <circle cx="489" cy="191" r="46" fill="none" stroke="#e8edf7" stroke-width="17"/><circle cx="489" cy="191" r="46" fill="none" stroke="${b}" stroke-width="17" stroke-dasharray="206 83" stroke-linecap="round" transform="rotate(-90 489 191)"/>
      ${text(489,197,'72%',25,900,a,'middle')}${text(489,226,l[0],11,700,'#697386','middle')}
      ${round(414,284,150,113,c+'18',18)}${text(432,313,'핵심 변화',12,800,a)}${text(432,349,'+18.4%',25,900,'#15213d')}${text(432,372,'전년 대비 성장',11,600,'#697386')}`;
  }

  function funnel(item) {
    const l=labels(item), [a,b,c]=colors(item), widths=[470,380,290,200], cols=[a,b,c,'#ffb047'];
    return `${text(300,125,'CUSTOMER JOURNEY',12,800,'#7a8499','middle')}
      ${widths.map((w,i)=>{const x=300-w/2,y=145+i*69;return `<path d="M${x} ${y}h${w}l-33 54H${x+33}z" fill="${cols[i]}" opacity="${1-i*.08}"/>${text(300,y+33,l[i],16,800,'#fff','middle')}${text(x+w-30,y+33,[100,64,37,18][i]+'%',14,900,'#fff','end')}`}).join('')}
      ${round(184,438,232,38,'#17233f',19)}${text(300,463,'전환 포인트를 한눈에',13,800,'#fff','middle')}`;
  }

  function compare(item) {
    const l=labels(item), [a,b,c]=colors(item);
    return `${round(38,122,248,308,'#fff',22,'filter="url(#s'+item.id+')"')}${round(314,122,248,308,'#fff',22,'filter="url(#s'+item.id+')"')}
      <circle cx="162" cy="173" r="39" fill="${a}20"/>${text(162,182,'A',32,900,a,'middle')}
      <circle cx="438" cy="173" r="39" fill="${b}20"/>${text(438,182,'B',32,900,b,'middle')}
      ${l.map((v,i)=>`${text(61,244+i*44,v,12,700,'#556078')}${round(119,230+i*44,134,18,'#e8edf7',9)}${round(119,230+i*44,[105,86,118,96][i],18,a,9)}${text(337,244+i*44,v,12,700,'#556078')}${round(395,230+i*44,134,18,'#e8edf7',9)}${round(395,230+i*44,[91,112,79,120][i],18,b,9)}`).join('')}
      ${round(80,391,164,27,c+'1d',14)}${text(162,410,'추천 선택 A',12,800,c,'middle')}${round(356,391,164,27,b+'18',14)}${text(438,410,'균형 선택 B',12,800,b,'middle')}`;
  }

  function roadmap(item) {
    const l=labels(item), [a,b,c]=colors(item), cols=[a,b,c,'#ffb43f'];
    return `${line(75,305,525,305,'#cfd7e8',9)}${l.map((v,i)=>{const x=90+i*137;return `<circle cx="${x}" cy="305" r="20" fill="${cols[i]}" stroke="#fff" stroke-width="7" filter="url(#s${item.id})"/><path d="M${x-38} ${270-i%2*80}h76v-94h-76z" fill="#fff" stroke="#e3e8f2" stroke-width="2" rx="12"/>${round(x-38,176-i%2*80,76,94,'#fff',14,'filter="url(#s'+item.id+')"')}${text(x,205-i%2*80,'0'+(i+1),14,900,cols[i],'middle')}${text(x,235-i%2*80,v,12,800,'#24314d','middle')}${text(x,333,['1–2주','3–4주','5–8주','9주+'][i],11,700,'#7b8599','middle')}`}).join('')}
      <path d="M498 367l0 83M498 367l44 16-44 15" stroke="${c}" stroke-width="6" fill="${c}" stroke-linejoin="round"/>${text(446,404,'GOAL',12,900,c,'middle')}`;
  }

  function process(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#ffb043']; return `${l.map((v,i)=>{const x=45+i*135;return `${round(x,164,105,170,'#fff',18,'filter="url(#s'+item.id+')"')}<circle cx="${x+52}" cy="201" r="25" fill="${cs[i]}"/>${text(x+52,208,i+1,17,900,'#fff','middle')}${text(x+52,258,v,14,800,'#26334e','middle')}${text(x+52,285,['관찰','정의','실험','확장'][i],11,600,'#7d879a','middle')}${i<3?`<path d="M${x+108} 246h22l-8-8m8 8-8 8" fill="none" stroke="#b9c3d8" stroke-width="4"/>`:''}`}).join('')}${round(82,372,436,44,a+'12',14)}${text(300,400,'한 단계씩 선명하게 이어지는 실행 구조',13,800,a,'middle')}`; }

  function quadrants(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#ffb33d']; return `${line(300,130,300,420,'#d5ddea',2)}${line(65,276,535,276,'#d5ddea',2)}${l.map((v,i)=>{const x=i%2?315:65,y=i>1?292:130;return `${round(x,y,220,130,cs[i]+'18',18)}<circle cx="${x+28}" cy="${y+28}" r="9" fill="${cs[i]}"/>${text(x+48,y+34,v,15,900,cs[i])}${text(x+22,y+72,['강점을 키우기','기회를 잡기','약점을 줄이기','위험에 대비'][i],12,650,'#59657b')}${line(x+22,y+91,x+180,y+91,cs[i],4)}${line(x+22,y+108,x+140,y+108,cs[i],4)}`}).join('')}`; }

  function pyramid(item) { const l=labels(item), [a,b,c]=colors(item), cs=['#ffd15b',c,b,a]; return `${l.map((v,i)=>{const y=130+i*72,w=145+i*105,x=300-w/2;return `<path d="M${x} ${y+58}h${w}l-32-58h${-w+64}z" fill="${cs[i]}" opacity="${.91-i*.04}"/>${text(300,y+38,v,14,900,i>1?'#fff':'#27334d','middle')}`}).join('')}${text(300,450,'기반에서 비전까지',13,700,'#788297','middle')}`; }

  function cycle(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#ffad3c']; return `${l.map((v,i)=>{const ang=-90+i*90,x=300+145*Math.cos(ang*Math.PI/180),y=275+125*Math.sin(ang*Math.PI/180),ang2=ang+70,x2=300+145*Math.cos(ang2*Math.PI/180),y2=275+125*Math.sin(ang2*Math.PI/180);return `<path d="M${x} ${y} A145 125 0 0 1 ${x2} ${y2}" fill="none" stroke="${cs[i]}" stroke-width="30" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="31" fill="#fff" stroke="${cs[i]}" stroke-width="7"/>${text(x,y+5,i+1,15,900,cs[i],'middle')}${text(x,y+(i===0?-47:i===2?62:5),v,12,800,'#27344e',i===1?'start':i===3?'end':'middle')}`}).join('')}<circle cx="300" cy="275" r="72" fill="#fff" filter="url(#s${item.id})"/>${text(300,270,'지속 가능한',12,700,'#768097','middle')}${text(300,295,'성장 순환',22,900,a,'middle')}`; }

  function timeline(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#ffb344']; return `${line(65,280,535,280,'#d8dfec',6)}${l.map((v,i)=>{const x=90+i*137,y=i%2?305:140;return `<circle cx="${x}" cy="280" r="14" fill="${cs[i]}" stroke="#fff" stroke-width="5"/>${line(x,280,x,i%2?321:237,cs[i],2)}${round(x-51,y,102,97,'#fff',16,'filter="url(#s'+item.id+')"')}${text(x,y+27,['JAN','MAR','JUN','SEP'][i],10,900,cs[i],'middle')}${text(x,y+55,v,13,800,'#28354e','middle')}${text(x,y+78,['발견','전환','몰입','완성'][i],10,600,'#7d879b','middle')}`}).join('')}`; }

  function dashboard(item) {
    const l = labels(item), [a,b,c] = colors(item);
    return `${round(35,122,530,310,'#fff',20,'filter="url(#s'+item.id+')"')}${l.map((v,i) => {
      const x=57+(i%2)*254, y=145+Math.floor(i/2)*127;
      const graphic = i===0
        ? `<circle cx="${x+185}" cy="${y+56}" r="29" fill="none" stroke="#dce5fa" stroke-width="8"/><circle cx="${x+185}" cy="${y+56}" r="29" fill="none" stroke="${a}" stroke-width="8" stroke-dasharray="142 42"/>`
        : `<polyline points="${x+142},${y+76} ${x+165},${y+54} ${x+190},${y+65} ${x+213},${y+30}" fill="none" stroke="${[b,c,'#f0a42e'][i-1]}" stroke-width="6" stroke-linecap="round"/>`;
      return `${round(x,y,232,108,['#eef3ff','#f2eeff','#fff0ed','#fff8e6'][i],16)}${text(x+19,y+27,v,11,800,'#667086')}${text(x+19,y+67,['84%','1.8M','+32%','4.7'][i],28,900,[a,b,c,'#f0a42e'][i])}${graphic}`;
    }).join('')}`;
  }

  function mindmap(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#f4ac37'], pos=[[130,165],[470,165],[130,365],[470,365]]; return `${pos.map((p,i)=>`${line(300,270,p[0],p[1],cs[i],5)}<circle cx="${p[0]}" cy="${p[1]}" r="62" fill="${cs[i]}18" stroke="${cs[i]}" stroke-width="4"/>${text(p[0],p[1]+5,l[i],14,900,cs[i],'middle')}`).join('')}<circle cx="300" cy="270" r="85" fill="url(#g${item.id})" filter="url(#s${item.id})"/>${text(300,264,'핵심',14,700,'#fff','middle')}${text(300,292,'아이디어',23,900,'#fff','middle')}`; }

  function network(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#f1ac38'], pos=[[105,190],[495,190],[105,365],[495,365]]; return `${pos.map((p,i)=>`${line(300,270,p[0],p[1],'#c8d1e4',3)}${round(p[0]-65,p[1]-42,130,84,'#fff',18,'filter="url(#s'+item.id+')"')}<circle cx="${p[0]}" cy="${p[1]-8}" r="17" fill="${cs[i]}"/>${text(p[0],p[1]+25,l[i],12,800,'#34405a','middle')}`).join('')}<circle cx="300" cy="270" r="69" fill="#17233f"/>${text(300,262,'ONE',12,700,'#aebbf0','middle')}${text(300,291,'TEAM',23,900,'#fff','middle')}`; }

  function storyboard(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#f4ae39']; return `${l.map((v,i)=>{const x=38+(i%2)*268,y=125+Math.floor(i/2)*156;return `${round(x,y,250,137,'#fff',12,'filter="url(#s'+item.id+')"')}<rect x="${x+12}" y="${y+12}" width="92" height="82" rx="10" fill="${cs[i]}1d"/><circle cx="${x+58}" cy="${y+44}" r="16" fill="${cs[i]}"/><path d="M${x+29} ${y+83}l29-25 18 17 16-12 12 20z" fill="${cs[i]}" opacity=".55"/>${text(x+120,y+36,'SCENE 0'+(i+1),10,900,cs[i])}${text(x+120,y+62,v,14,900,'#27334d')}${line(x+120,y+81,x+222,y+81,'#d7deea',3)}${line(x+120,y+98,x+196,y+98,'#d7deea',3)}${text(x+22,y+121,['발견의 순간','갈등의 시작','변화의 선택','새로운 결말'][i],10,650,'#707b90')}`}).join('')}`; }

  function cards(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#f6b13e']; return `${l.map((v,i)=>{const x=42+i*133,y=139+(i%2)*29;return `${round(x,y,116,246,'#fff',16,'filter="url(#s'+item.id+')"')}<rect x="${x}" y="${y}" width="116" height="80" rx="16" fill="${cs[i]}"/><circle cx="${x+58}" cy="${y+40}" r="23" fill="#fff" opacity=".25"/>${text(x+58,y+47,['A','B','C','D'][i],20,900,'#fff','middle')}${text(x+58,y+116,v,13,900,'#28354d','middle')}${line(x+18,y+143,x+98,y+143,'#dae1ed',3)}${line(x+18,y+164,x+87,y+164,'#dae1ed',3)}${round(x+18,y+194,80,27,cs[i]+'18',14)}${text(x+58,y+213,'학습하기',10,800,cs[i],'middle')}`}).join('')}`; }

  function isometric(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#efab3c'], pos=[[115,180],[395,180],[115,345],[395,345]]; return `${pos.map((p,i)=>{const x=p[0],y=p[1];return `<polygon points="${x},${y} ${x+68},${y-35} ${x+136},${y} ${x+68},${y+35}" fill="${cs[i]}" opacity=".9"/><polygon points="${x},${y} ${x+68},${y+35} ${x+68},${y+74} ${x},${y+39}" fill="${cs[i]}" opacity=".62"/><polygon points="${x+68},${y+35} ${x+136},${y} ${x+136},${y+39} ${x+68},${y+74}" fill="${cs[i]}" opacity=".76"/>${text(x+68,y+8,i+1,16,900,'#fff','middle')}${text(x+68,y+96,l[i],12,800,'#344159','middle')}`}).join('')}${line(251,220,395,180,'#9faac1',3,'7 7')}${line(251,385,395,345,'#9faac1',3,'7 7')}`; }

  function matrix(item) { const l=labels(item), [a,b,c]=colors(item); return `${text(50,147,'영향도',11,800,'#687389')}${text(300,450,'발생 가능성',11,800,'#687389','middle')}${['#e9f8ef','#fff7d9','#ffe9df','#ffe1e2'].map((v,i)=>{const x=86+(i%2)*225,y=160+Math.floor(i/2)*122;return `${round(x,y,213,110,v,11)}${text(x+18,y+29,l[i],12,900,[a,'#a77c1d',c,'#d94b57'][i])}`}).join('')}${[[190,205,18,a],[418,232,25,c],[231,335,15,b],[475,365,21,'#d94b57']].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${p[3]}" opacity=".78" stroke="#fff" stroke-width="4"/>`).join('')}`; }

  function canvas(item) { const l=labels(item), [a,b,c]=colors(item), vals=[[0,25],[1,50],[2,35],[3,78]], vals2=[[0,55],[1,35],[2,82],[3,58]], xs=[90,225,360,495]; return `${[160,220,280,340,400].map(y=>line(65,y,535,y,'#e1e7f1',1)).join('')}${text(69,137,'HIGH',10,800,'#8a94a7')}${text(69,421,'LOW',10,800,'#8a94a7')}${xs.map((x,i)=>text(x,443,l[i],11,700,'#606b80','middle')).join('')}<polyline points="${vals.map(v=>`${xs[v[0]]},${410-v[1]*2.7}`).join(' ')}" fill="none" stroke="${a}" stroke-width="6"/><polyline points="${vals2.map(v=>`${xs[v[0]]},${410-v[1]*2.7}`).join(' ')}" fill="none" stroke="${c}" stroke-width="6"/>${vals.map(v=>`<circle cx="${xs[v[0]]}" cy="${410-v[1]*2.7}" r="8" fill="${a}"/>`).join('')}${vals2.map(v=>`<circle cx="${xs[v[0]]}" cy="${410-v[1]*2.7}" r="8" fill="${c}"/>`).join('')}`; }

  function bars(item) { const l=labels(item), [a,b,c]=colors(item), hs=[112,178,223,282], cs=[a,b,c,'#ffb342']; return `${l.map((v,i)=>{const x=76+i*130,h=hs[i];return `${round(x,410-h,78,h,cs[i],12)}${text(x+39,390-h,[24,43,67,92][i]+'%',18,900,cs[i],'middle')}${text(x+39,438,v,11,800,'#59647a','middle')}<circle cx="${x+39}" cy="${380-h}" r="18" fill="${cs[i]}1d"/>`}).join('')}${line(55,410,545,410,'#bfc9dc',3)}`; }

  function venn(item) { const l=labels(item), [a,b,c]=colors(item); return `<circle cx="235" cy="260" r="128" fill="${a}" opacity=".58"/><circle cx="365" cy="260" r="128" fill="${b}" opacity=".58"/><circle cx="300" cy="335" r="128" fill="${c}" opacity=".48"/>${text(190,222,l[0],13,900,'#fff','middle')}${text(410,222,l[1],13,900,'#fff','middle')}${text(300,395,l[2],13,900,'#fff','middle')}${text(300,280,l[3],15,900,'#fff','middle')}`; }

  function checklist(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#ffb23e']; return `${round(72,119,456,311,'#fff',24,'filter="url(#s'+item.id+')"')}${l.map((v,i)=>{const y=158+i*65;return `${round(99,y,39,39,cs[i],12)}<path d="M110 ${y+20}l8 8 12-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${text(159,y+24,v,14,900,'#2a3650')}${text(159,y+46,['핵심 내용을 확인하세요','작은 단위로 설계하세요','실행 결과를 기록하세요','다음 개선으로 연결하세요'][i],10,600,'#7b869a')}${i<3?line(99,y+55,500,y+55,'#edf0f6',1):''}`}).join('')}`; }

  function mountain(item) { const l=labels(item), [a,b,c]=colors(item); return `<path d="M28 426L185 242l64 70L369 135l203 291z" fill="${a}" opacity=".14"/><path d="M185 242l64 70 120-177 203 291H28z" fill="url(#g${item.id})" opacity=".82"/><path d="M369 135l-38 56 38-13 31 25 18-1z" fill="#fff" opacity=".92"/><path d="M65 409q70-88 141-90t93-27q45-68 95-79" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="8 9"/>${[[75,400],[205,319],[302,286],[395,212]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${i===3?c:'#fff'}" stroke="${i===3?'#fff':a}" stroke-width="5"/>${text(p[0],p[1]-25,l[i],11,900,'#344159','middle')}`).join('')}<path d="M395 197v-76l52 18-52 20" fill="${c}"/>`;
  }

  function folding(item) { const l=labels(item), [a,b,c]=colors(item), cs=['#fff8e9','#f3f8ff','#fff2f0','#edf9f2']; return `${l.map((v,i)=>{const x=36+i*132;return `<path d="M${x} 130q42 18 84 0v270q-42-18-84 0z" fill="${cs[i]}" stroke="${i%2?a:c}" stroke-width="2"/><circle cx="${x+42}" cy="202" r="24" fill="${[a,b,c,'#d4a337'][i]}" opacity=".78"/>${text(x+42,208,['봄','여름','가을','겨울'][i],12,900,'#fff','middle')}${text(x+42,262,v,13,900,'#2e394f','middle')}<path d="M${x+12} 330q28-44 60 0q-35-10-60 0" fill="${[a,b,c,'#d4a337'][i]}" opacity=".28"/>`}).join('')}${text(300,453,'사계절처럼 이어지는 이야기',13,700,'#697489','middle')}`; }

  function pixel(item) { const l=labels(item), [a,b,c]=colors(item); return `${round(43,120,514,307,'#19213b',12)}${Array.from({length:11},(_,i)=>line(60+i*48,137,60+i*48,410,'#313a57',1)).join('')}${Array.from({length:6},(_,i)=>line(60,146+i*48,540,146+i*48,'#313a57',1)).join('')}<path d="M83 366h80v-48h96v-48h96v-48h96v-48h70" fill="none" stroke="${a}" stroke-width="18" stroke-linejoin="miter"/>${[[102,366],[254,318],[350,270],[448,222]].map((p,i)=>`<rect x="${p[0]-17}" y="${p[1]-17}" width="34" height="34" fill="${i===3?c:'#ffe061'}"/>${text(p[0],p[1]-29,l[i],10,800,'#fff','middle')}`).join('')}<path d="M466 188h45v-52h-45zM477 148h22v-24h-22z" fill="${c}"/>`;
  }

  function watercolor(item) { const l=labels(item), [a,b,c]=colors(item), cs=[a,b,c,'#efb049'], pos=[[175,190],[425,190],[175,350],[425,350]]; return `${pos.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="73" fill="${cs[i]}" opacity=".17"/><circle cx="${p[0]+10}" cy="${p[1]-5}" r="55" fill="${cs[i]}" opacity=".18"/>${line(300,270,p[0],p[1],cs[i],4)}${text(p[0],p[1]+5,l[i],13,900,cs[i],'middle')}`).join('')}<circle cx="300" cy="270" r="72" fill="#fff" filter="url(#s${item.id})"/><path d="M270 283q30-76 60 0q-30-25-60 0" fill="${a}" opacity=".75"/>${text(300,311,'IDEA',12,900,a,'middle')}`; }

  const renderers = [trend, funnel, compare, roadmap, process, quadrants, pyramid, cycle, timeline, dashboard, mindmap, network, storyboard, cards, isometric, matrix, canvas, bars, venn, checklist, mountain, folding, pixel, watercolor];
  window.art = (item) => item.id<=4 ? `<svg viewBox="${(item.id-1)%2*687+2} ${item.id>2?574:2} 683 567" role="img" aria-label="${esc(item.title)}"><image href="examples.png" width="1374" height="1145"/></svg>` : frame(item, renderers[Math.abs(Number(item.layout) || 0) % renderers.length](item));
  window.artLayoutCount = renderers.length;
}());
