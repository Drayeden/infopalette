(function () {
  'use strict';

  const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const lines = (value) => String(value || '').trim().replace(/\r\n/g, '\n');
  const fallback = (value, alternative) => lines(value) || alternative;

  function getValues(item) {
    const byId = (id) => document.getElementById(id);
    return {
      ai: byId('mk-ai')?.value || 'ChatGPT',
      subject: fallback(byId('mk-subject')?.value, item.title),
      audience: fallback(byId('mk-audience')?.value, '일반 독자'),
      purpose: fallback(byId('mk-purpose')?.value, item.purpose),
      source: lines(byId('mk-source')?.value),
      structure: fallback(byId('mk-structure')?.value, item.labels.join(' → ')),
      ratio: byId('mk-ratio')?.value || '16:9 가로형',
      colors: fallback(byId('mk-colors')?.value, item.colors.join(', ')),
      language: byId('mk-language')?.value || '한국어',
      title: item.title,
      style: item.style,
      category: item.category,
      tip: item.tip,
      caution: item.caution
    };
  }

  function buildPrompt(item, values) {
    const v = values || {
      ai: 'ChatGPT', subject: item.title, audience: '일반 독자', purpose: item.purpose,
      source: '', structure: item.labels.join(' → '), ratio: '16:9 가로형',
      colors: item.colors.join(', '), language: '한국어', title: item.title,
      style: item.style, category: item.category, tip: item.tip, caution: item.caution
    };
    const sourceRule = v.source
      ? `\n\n[원본 자료]\n${v.source}\n\n원본 자료에 없는 수치, 날짜, 인물, 인용, 고유명사 또는 사실은 추가하지 마세요. 불명확한 내용은 시각적 장식으로 채우지 말고 생략하세요.`
      : '\n\n구체적인 사실이나 수치가 제공되지 않았으므로 임의의 통계, 날짜, 인용문 또는 출처를 만들지 마세요.';

    const placement = '왼쪽에 추세선, 오른쪽에 핵심 비중을 원형 차트로 배치|위에서 아래로 좁아지는 전환 퍼널에 각 단계와 전환율 표시|두 대안을 좌우로 배치하고 같은 척도의 막대로 비교|이정표를 가로축에 놓고 단계별 작업을 연결|왼쪽에서 오른쪽으로 진행되는 연결형 프로세스|강점·약점·기회·위협을 2×2로 구분|중요도에 따라 피라미드 층을 나눔|마지막 단계가 시작점으로 돌아오는 순환 구조|시간축을 따라 사건과 시점을 배치|핵심 지표와 변화량을 대시보드로 구성|핵심어에서 세부 항목으로 가지를 확장|중앙 조직과 협업 부서의 연결 관계를 표현|장면을 읽는 순서대로 구분한 스토리보드|핵심 개념을 한 장에 하나씩 담은 학습 카드|등각 투영으로 각 시스템 계층 표현|영향도와 발생 가능성을 두 축으로 위험 표시|목표와 실행 요소를 전략 캔버스에 배치|동일한 기준선과 단위를 사용한 막대그래프|겹치는 원에 공통점과 차이점 구분|항목마다 확인란이 있는 점검 목록|산 정상까지 이어지는 경로에 목표 표시|전통 병풍 네 폭에 내용을 나누어 표현|도트 그래픽으로 단계별 경로 표시|수채화 질감과 방사형 가지로 구성'.split('|')[item.layout];
    const expression = window.basic(item).split('스타일에 ')[1]?.split(' 중심의 배색')[0]?.split('. ');
    const visual = expression?.length >= 3 ? expression[0] + '. ' + expression[2] : '초록빛 풍경과 정밀한 자연 일러스트';
    const common = `다음 조건으로 완성도 높은 인포그래픽을 제작해 주세요.\n\n` +
      `[주제] ${v.subject}\n[대상] ${v.audience}\n[목적] ${v.purpose}\n` +
      `[표현] ${visual}\n[배치] ${placement}. 원본에 없는 지표는 생략하세요.\n[정보 구조] ${v.structure}\n[디자인] ${v.title} · ${v.style} · ${v.category}\n` +
      `[화면] ${v.ratio}\n[색상] ${v.colors}\n[표기 언어] ${v.language}\n\n` +
      `정보의 위계를 제목, 핵심 메시지, 세부 내용 순으로 명확히 구분하세요. ` +
      `텍스트는 화면에서 읽을 수 있는 크기로 쓰고, 글자 잘림·겹침·오탈자·지시문 노출을 방지하세요. ` +
      `${v.tip} ${v.caution ? `특히 ${v.caution}` : ''}` + sourceRule;

    if (v.ai === '범용 AI') return common;
    if (v.ai === 'NotebookLM') {
      return `업로드한 소스만 근거로 아래 인포그래픽을 구성해 주세요.\n\n${common}\n\n` +
        `소스 간 내용이 충돌하거나 근거가 부족하면 단정하지 말고, 핵심 관계와 흐름을 우선해 한 화면에 정리하세요.`;
    }
    if (v.ai === 'Gemini') {
      return `아래 요구사항을 충실히 반영한 인포그래픽 이미지를 생성해 주세요.\n\n${common}\n\n` +
        `전경과 배경을 분리하고, 장식 요소보다 핵심 정보가 먼저 읽히게 구성하세요. 결과를 만든 뒤 한글 표기와 데이터 일관성을 자체 점검하세요.`;
    }
    return `아래 제작 명세를 바탕으로 인포그래픽 이미지를 만들어 주세요.\n\n${common}\n\n` +
      `첫 결과에서는 전체 구성을 완성하고, 이후 수정하기 쉽도록 각 영역의 시각적 경계를 분명하게 표현하세요. 생성 전 모든 텍스트와 수치의 일관성을 확인하세요.`;
  }

  window.basic = function (item) {
    return window.examplePrompts[item.id-1];
  };

  function option(value, label) {
    return `<option value="${esc(value)}">${esc(label || value)}</option>`;
  }

  window.maker = function (item, initialText = '') {
    const prompt = initialText || window.basic(item);
    return `<section class="maker" aria-labelledby="maker-heading">
      <div class="maker-head">
        <div><span class="maker-kicker">맞춤 프롬프트 제작기</span><h2 id="maker-heading">내 자료에 맞게 완성하기</h2></div>
        <span class="maker-id">#${String(item.id).padStart(3, '0')}</span>
      </div>
      <p class="maker-lead">필수 항목만 입력해도 바로 사용할 수 있습니다. 입력 자료는 이 브라우저 안에서만 조합됩니다.</p>

      <form id="maker-form" class="maker-form">
        <div class="maker-row">
          <label>활용 AI<select id="mk-ai">${option('ChatGPT')}${option('Gemini')}${option('NotebookLM', 'NotebookLM · Gemini Notebook')}${option('범용 AI')}</select></label>
          <label>화면 비율<select id="mk-ratio">${option('16:9 가로형')}${option('4:3 가로형')}${option('1:1 정사각형')}${option('9:16 세로형')}${option('A4 세로형')}</select></label>
        </div>
        <label>주제<input id="mk-subject" value="${esc(item.title)}" placeholder="예: AI 시대의 리더십"></label>
        <div class="maker-row">
          <label>대상<input id="mk-audience" value="일반 독자" placeholder="예: 기업 중간관리자"></label>
          <label>제작 목적<input id="mk-purpose" value="${esc(item.purpose)}" placeholder="예: 교육 핵심 요약"></label>
        </div>
        <label>정보 구조<input id="mk-structure" value="${esc(item.labels.join(' → '))}" placeholder="예: 현황 → 문제 → 해법 → 기대 효과"></label>
        <div class="maker-row">
          <label>색상<input id="mk-colors" value="${esc(item.colors.join(', '))}" placeholder="예: 네이비, 화이트, 골드"></label>
          <label>표기 언어<select id="mk-language">${option('한국어')}${option('영어')}${option('한국어·영어 병기')}</select></label>
        </div>
        <label>원본 자료 <span class="optional">선택</span><textarea id="mk-source" rows="5" placeholder="강의안이나 보고서의 핵심 내용을 붙여넣으세요. 민감한 정보는 제외해 주세요."></textarea></label>
        <button class="primary maker-generate" type="submit">프롬프트 새로 만들기</button>
      </form>

      <div class="maker-result-head"><h3>프롬프트 편집</h3><span id="maker-count" aria-live="polite"></span></div>
      <button type="button" id="restore-example">기본 프롬프트 불러오기</button><textarea aria-label="편집할 프롬프트" id="result" class="maker-result" rows="16" spellcheck="false">${esc(prompt)}</textarea>
      <label>저장 폴더<input id="mk-folder" value="맞춤 프롬프트"></label><div class="maker-actions">
        <button type="button" class="primary" data-maker-action="copy">전체 복사</button>
        <button type="button" data-maker-action="save">보관함 저장</button>
        <button type="button" data-maker-action="txt">TXT</button>
        <button type="button" data-maker-action="md">Markdown</button>
      </div>
      <p id="maker-status" class="maker-status" role="status" aria-live="polite"></p>
    </section>`;
  };

  window.bindMaker = function (item) {
    const form = document.getElementById('maker-form');
    const result = document.getElementById('result');
    const status = document.getElementById('maker-status');
    const count = document.getElementById('maker-count');
    if (!form || !result) return;

    const updateCount = () => { if (count) count.textContent = `${result.value.length.toLocaleString('ko-KR')}자`; };
    const tell = (message) => { if (status) status.textContent = message; };
    updateCount();
    document.getElementById('restore-example').onclick = () => {
      result.value=window.basic(item);
      updateCount();
      tell('기본 프롬프트를 불러왔습니다.');
    };
    result.addEventListener('input', updateCount);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      result.value = buildPrompt(item, getValues(item));
      updateCount();
      tell('입력 내용으로 프롬프트를 갱신했습니다.');
      result.focus();
    });

    document.querySelector('.maker-actions')?.addEventListener('click', async (event) => {
      const action = event.target.closest('[data-maker-action]')?.dataset.makerAction;
      if (!action) return;
      const text = result.value.trim();
      if (!text) { tell('저장하거나 복사할 프롬프트가 없습니다.'); return; }
      try {
        if (action === 'copy') {
          if (!await window.copyText(text)) return;
          tell('프롬프트 전체를 복사했습니다.');
        } else if (action === 'save') {
          window.savePrompt(item, text, document.getElementById('mk-folder').value);
          tell('선택한 폴더에 저장했습니다.');
        } else {
          const ext = action === 'md' ? 'md' : 'txt';
          const body = ext === 'md' ? `# ${item.title} 프롬프트\n\n${text}\n` : text;
          window.download(`InfoPalette-${String(item.id).padStart(3, '0')}-${item.title}.${ext}`, body);
          tell(`${ext.toUpperCase()} 파일을 내려받았습니다.`);
        }
      } catch (error) {
        tell('작업을 완료하지 못했습니다. 브라우저 권한을 확인해 주세요.');
      }
    });
  };

  window.guide = function () {
    return `<section class="maker guide" aria-labelledby="guide-heading">
      <div class="guide-hero"><span class="maker-kicker">InfoPalette 사용 가이드</span><h1 id="guide-heading">좋은 인포그래픽은<br>정확한 자료에서 시작합니다.</h1><p>디자인을 고르고, 자료를 넣고, 생성 결과의 글자와 수치를 다시 확인하세요.</p></div>
      <div class="guide-steps">
        <article><span>01</span><h2>디자인 선택</h2><p>전달 목적과 정보 구조가 가까운 디자인을 찾습니다. 시각 스타일보다 먼저 비교·순서·관계 중 어떤 구조가 필요한지 판단하세요.</p></article>
        <article><span>02</span><h2>자료 입력</h2><p>주제, 대상, 목적과 근거 자료를 입력합니다. 개인정보·기밀 정보·저작권이 있는 원문은 사용 권한을 먼저 확인하세요.</p></article>
        <article><span>03</span><h2>생성 및 검수</h2><p>프롬프트를 복사해 선택한 AI에서 실행한 뒤 한글, 수치, 단위, 출처와 사실 관계를 원본 자료와 대조하세요.</p></article>
      </div>
      <div class="guide-block"><h2>AI 서비스에서 활용하기</h2><div class="guide-services">
        <article><h3>ChatGPT Images</h3><p>채팅에서 원하는 이미지와 세부 조건을 설명해 생성하거나, 생성 후 수정할 영역을 지정해 편집할 수 있습니다.</p><a href="https://help.openai.com/en/articles/11084440-images-in-chatgpt" target="_blank" rel="noreferrer">공식 이미지 도움말</a></article>
        <article><h3>Gemini</h3><p>생성할 장면, 시각 스타일과 배경을 구체적으로 설명합니다. 생성된 결과는 대화로 다시 편집할 수 있습니다.</p><a href="https://support.google.com/gemini/answer/14286560?hl=ko" target="_blank" rel="noreferrer">공식 이미지 도움말</a></article>
        <article><h3>Gemini Notebook</h3><p>소스를 추가한 노트북의 Studio에서 Infographic을 선택합니다. 언어, 상세 수준, 방향, 스타일과 맞춤 프롬프트를 설정할 수 있습니다.</p><a href="https://support.google.com/gemininotebook/answer/16758265?hl=ko" target="_blank" rel="noreferrer">공식 인포그래픽 도움말</a></article>
      </div></div>
      <div class="guide-block glossary"><h2>디자인 용어사전</h2><dl>
        <div><dt>정보 구조</dt><dd>내용을 비교, 순서, 계층, 관계처럼 독자가 이해할 수 있는 방식으로 배열한 틀입니다.</dd></div>
        <div><dt>시각 위계</dt><dd>크기, 위치, 색과 여백으로 무엇을 먼저 읽게 할지 정하는 원칙입니다.</dd></div>
        <div><dt>인포그래픽</dt><dd>정보와 데이터의 핵심 관계를 글, 도형과 그림으로 함께 설명하는 시각 자료입니다.</dd></div>
        <div><dt>아이소메트릭</dt><dd>입체적인 공간을 일정한 각도의 축으로 표현해 시스템과 구조를 보여주는 방식입니다.</dd></div>
        <div><dt>데이터 잉크</dt><dd>차트에서 실제 정보를 전달하는 선, 점, 막대와 글자를 뜻합니다. 불필요한 장식은 줄이는 편이 좋습니다.</dd></div>
        <div><dt>화면 비율</dt><dd>가로와 세로 길이의 관계입니다. 발표 화면은 16:9, 세로형 콘텐츠는 9:16을 주로 사용합니다.</dd></div>
      </dl></div>
      <aside class="guide-note"><strong>검수 원칙</strong><p>AI가 생성한 이미지는 시각적·사실적 오류를 포함할 수 있습니다. 배포 전에 원자료와 대조해 사람이 최종 확인하세요.</p></aside>
    </section>`;
  };

  const style = document.createElement('style');
  style.textContent = `
    .maker{color:var(--ink);font-size:1rem}.maker *{box-sizing:border-box}.maker h1,.maker h2,.maker h3,.maker p{margin-top:0}
    .maker-head{display:flex;justify-content:space-between;gap:1rem;align-items:flex-start}.maker-head h2{margin:.25rem 0 0;font-size:1.5rem;letter-spacing:-.04em}
    .maker-kicker{color:var(--blue);font-size:.8rem;font-weight:800;letter-spacing:.08em}.maker-id{font-weight:800;color:var(--muted)}
    .maker-lead{color:var(--muted);line-height:1.65;margin:1rem 0 1.4rem}.maker-form{display:grid;gap:1rem;padding:1.25rem;background:color-mix(in srgb,var(--bg),var(--blue) 3%);border:1px solid var(--line);border-radius:1.25rem}
    .maker-row{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}.maker label{display:grid;gap:.42rem;font-size:.84rem;font-weight:750}.maker .optional{color:var(--muted);font-weight:500;margin-left:.25rem}
    .maker input,.maker select,.maker textarea{width:100%;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:.75rem;padding:.75rem .85rem;font:inherit;line-height:1.45;outline:none}.maker input:focus,.maker select:focus,.maker textarea:focus{border-color:var(--blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue),transparent 84%)}
    .maker textarea{resize:vertical}.maker button{min-height:2.65rem;border:1px solid var(--line);border-radius:.75rem;background:var(--bg);color:var(--ink);padding:.65rem 1rem;font:inherit;font-weight:750;cursor:pointer}.maker button:hover{border-color:var(--blue);color:var(--blue)}.maker button.primary{background:var(--blue);border-color:var(--blue);color:#fff}.maker button.primary:hover{filter:brightness(.92);color:#fff}
    .maker-generate{width:100%}.maker-result-head{display:flex;align-items:end;justify-content:space-between;margin:1.6rem 0 .65rem}.maker-result-head h3{margin:0;font-size:1rem}.maker-result-head span{color:var(--muted);font-size:.78rem}.maker-result{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:.86rem;min-height:16rem}.maker-actions{display:flex;flex-wrap:wrap;gap:.55rem;margin-top:.75rem}.maker-status{min-height:1.5em;margin:.75rem 0 0;color:var(--blue);font-size:.84rem}
    .guide{max-width:1180px;margin:0 auto;padding:4rem 1.25rem 6rem}.guide-hero{max-width:760px;padding:3rem 0}.guide-hero h1{font-size:clamp(2.5rem,6vw,5.25rem);line-height:1.02;letter-spacing:-.06em;margin:.8rem 0 1.4rem}.guide-hero p{max-width:620px;font-size:1.15rem;line-height:1.7;color:var(--muted)}
    .guide-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin:1rem 0 5rem}.guide-steps article,.guide-services article{border:1px solid var(--line);border-radius:1.25rem;padding:1.5rem;background:var(--bg)}.guide-steps span{display:block;color:var(--blue);font-weight:850;margin-bottom:2rem}.guide-steps h2,.guide-services h3{font-size:1.2rem}.guide-steps p,.guide-services p{margin:0;color:var(--muted);line-height:1.65}
    .guide-block{margin:4rem 0}.guide-block>h2{font-size:2rem;letter-spacing:-.04em}.guide-services{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}.guide-services a{display:inline-block;margin-top:1.25rem;color:var(--blue);font-weight:750}.glossary dl{display:grid;grid-template-columns:1fr 1fr;margin:0;border-top:1px solid var(--line)}.glossary dl>div{display:grid;grid-template-columns:8rem 1fr;gap:1rem;padding:1.3rem 0;border-bottom:1px solid var(--line)}.glossary dl>div:nth-child(odd){padding-right:1.5rem}.glossary dl>div:nth-child(even){padding-left:1.5rem}.glossary dt{font-weight:800}.glossary dd{margin:0;color:var(--muted);line-height:1.6}.guide-note{padding:1.5rem;border-radius:1rem;background:color-mix(in srgb,var(--blue),var(--bg) 92%);border-left:4px solid var(--blue)}.guide-note p{margin:.45rem 0 0;color:var(--muted);line-height:1.6}
    @media(max-width:780px){.maker-row,.guide-steps,.guide-services,.glossary dl{grid-template-columns:1fr}.guide{padding-top:2rem}.guide-hero{padding:2rem 0}.guide-steps{margin-bottom:3rem}.glossary dl>div:nth-child(n){padding-left:0;padding-right:0}.maker-actions button{flex:1 1 auto}}
  `;
  document.head.appendChild(style);
})();
