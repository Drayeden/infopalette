(function () {
  'use strict';

  const palettes = [
    ['#2457F5','#A8BCFF','#FF7A66'], ['#14532D','#86CFA1','#F4C95D'],
    ['#5B35D5','#C5B8FF','#FF9F80'], ['#0F6B78','#8ED7DA','#F7B267'],
    ['#A33B5C','#F3B7C7','#FFD166'], ['#243B53','#8FB8DE','#E9C46A'],
    ['#5B4B3A','#D8C3A5','#E98074'], ['#1B4965','#62B6CB','#CAE9FF']
  ];
  const labelSets = [
    ['현황','핵심','전환','성과'], ['발견','분석','설계','실행'],
    ['입력','처리','검토','완료'], ['배경','문제','대안','결론'],
    ['목표','전략','과제','지표'], ['관찰','통찰','선택','적용'],
    ['기초','성장','확장','정착'], ['요약','비교','해석','제안']
  ];
  const split = value => value.split('|');
  const makeSpec = (category, count, purpose, style, subjects, subjectEn, forms, formEn) => ({
    category, count, purpose, style,
    subjects: split(subjects), subjectEn: split(subjectEn), forms: split(forms), formEn: split(formEn)
  });
  const specs = [
    makeSpec('비즈니스·경영전략',40,'전략을 보고하고 싶어요','미니멀 비즈니스','시장 진입|성장 전략|사업 포트폴리오|핵심 역량|고객 가치|수익 모델|조직 혁신|위기 대응|글로벌 확장|지속가능 경영','Market Entry|Growth Strategy|Business Portfolio|Core Capability|Customer Value|Revenue Model|Organization Innovation|Crisis Response|Global Expansion|Sustainable Management','전략 지도|의사결정 트리|실행 대시보드|우선순위 매트릭스','Strategy Map|Decision Tree|Execution Dashboard|Priority Matrix'),
    makeSpec('교육·강의·HRD',40,'교육 내용을 정리하고 싶어요','친근한 에듀테크','리더십 학습|신입 온보딩|직무 역량|팀워크 훈련|코칭 대화|디지털 리터러시|문제 해결|안전 교육|고객 응대|학습 전이','Leadership Learning|New Hire Onboarding|Job Competency|Teamwork Training|Coaching Dialogue|Digital Literacy|Problem Solving|Safety Education|Customer Service|Learning Transfer','학습 지도|수업 여정|핵심 요약|실습 카드','Learning Map|Lesson Journey|Key Summary|Practice Cards'),
    makeSpec('프로세스·업무 매뉴얼',30,'업무 절차를 설명하고 싶어요','명료한 프로세스','채용 운영|구매 승인|고객 문의|품질 점검|문서 관리|행사 준비','Recruiting Operations|Purchase Approval|Customer Inquiry|Quality Inspection|Document Control|Event Preparation','업무 흐름도|단계별 매뉴얼|역할 스윔레인|체크리스트|운영 사이클','Workflow|Step Guide|Role Swimlane|Checklist|Operations Cycle'),
    makeSpec('데이터·통계',30,'데이터를 시각화하고 싶어요','데이터 스토리텔링','매출 성장|고객 만족|인구 변화|에너지 전환|운영 효율|학습 성과','Sales Growth|Customer Satisfaction|Population Change|Energy Transition|Operational Efficiency|Learning Outcomes','추세 리포트|지표 대시보드|분포 분석|상관관계 지도|성과 스코어카드','Trend Report|Metric Dashboard|Distribution Analysis|Correlation Map|Performance Scorecard'),
    makeSpec('미니멀·타이포그래피',30,'핵심 메시지를 강조하고 싶어요','미니멀 타이포','변화의 원칙|몰입의 조건|신뢰의 가치|좋은 질문|협업의 언어|성장의 태도','Principles of Change|Conditions for Focus|Value of Trust|Powerful Questions|Language of Collaboration|Growth Mindset','한 문장 포스터|숫자 중심 요약|키워드 계층도|인용문 카드|선언문 구성','Statement Poster|Numeric Summary|Keyword Hierarchy|Quote Card|Manifesto Layout'),
    makeSpec('손그림·스케치',25,'아이디어를 친근하게 설명하고 싶어요','손그림 스케치','아이디어 발상|팀 회고|고객 공감|습관 만들기|창의적 문제해결','Idea Generation|Team Retrospective|Customer Empathy|Habit Building|Creative Problem Solving','노트 한 장|화이트보드|낙서 지도|스케치 여정|메모 모음','Notebook Page|Whiteboard|Doodle Map|Sketch Journey|Memo Collection'),
    makeSpec('수채화·예술',25,'감성적인 이야기를 전달하고 싶어요','수채화 일러스트','마음의 회복|계절의 변화|여행의 기억|자연의 순환|삶의 균형','Emotional Recovery|Seasonal Change|Travel Memory|Cycle of Nature|Life Balance','감성 지도|풍경 타임라인|꽃잎 다이어그램|이야기 엽서|여정 파노라마','Emotional Map|Landscape Timeline|Petal Diagram|Story Postcard|Journey Panorama'),
    makeSpec('3D·아이소메트릭',25,'복잡한 시스템을 입체적으로 보여주고 싶어요','3D 아이소메트릭','스마트 공장|디지털 도시|물류 네트워크|클라우드 서비스|미래 오피스','Smart Factory|Digital City|Logistics Network|Cloud Service|Future Office','입체 생태계|모듈 구조도|공간 안내도|서비스 단면도|연결 네트워크','3D Ecosystem|Modular Structure|Spatial Guide|Service Cutaway|Connected Network'),
    makeSpec('과학·기술·AI',25,'기술 개념을 쉽게 설명하고 싶어요','테크니컬 비주얼','생성형 AI|양자 컴퓨팅|유전자 분석|우주 탐사|로봇 자동화','Generative AI|Quantum Computing|Genomic Analysis|Space Exploration|Robotic Automation','원리 해설도|기술 스택|연구 로드맵|시스템 아키텍처|실험 기록','Principle Diagram|Technology Stack|Research Roadmap|System Architecture|Experiment Record'),
    makeSpec('마케팅·브랜딩',25,'고객과 브랜드를 분석하고 싶어요','컬러풀 마케팅','고객 여정|브랜드 인지도|캠페인 성과|콘텐츠 전략|구매 전환','Customer Journey|Brand Awareness|Campaign Performance|Content Strategy|Purchase Conversion','전환 퍼널|페르소나 카드|채널 지도|브랜드 휠|캠페인 캘린더','Conversion Funnel|Persona Cards|Channel Map|Brand Wheel|Campaign Calendar'),
    makeSpec('스토리텔링·만화',25,'이야기를 장면으로 전달하고 싶어요','에디토리얼 만화','첫 출근|고객의 하루|혁신의 순간|갈등과 해결|프로젝트 도전','First Day at Work|A Day of a Customer|Moment of Innovation|Conflict and Resolution|Project Challenge','네 컷 이야기|장면별 여정|캐릭터 대화|영웅의 여정|스토리보드','Four Panel Story|Scene Journey|Character Dialogue|Hero Journey|Storyboard'),
    makeSpec('비교·분석·프레임워크',20,'여러 대안을 비교하고 싶어요','분석 프레임워크','제품 선택|투자 대안|운영 방식|교육 방법|기술 솔루션','Product Selection|Investment Options|Operating Models|Learning Methods|Technology Solutions','A/B 비교표|장단점 저울|평가 매트릭스|선택 가이드','A/B Comparison|Pros and Cons Scale|Evaluation Matrix|Selection Guide'),
    makeSpec('한국적 디자인',10,'한국적인 정서를 표현하고 싶어요','현대적 한국미','한글의 조형|사계절 풍경|전통 색채|궁궐 이야기|지역 문화','Form of Hangul|Four Seasons|Traditional Colors|Palace Story|Local Culture','병풍 구성|보자기 그리드','Folding Screen|Bojagi Grid'),
    makeSpec('레트로·실험적 디자인',10,'인상적인 시각 실험을 하고 싶어요','레트로 실험','디지털 향수|미래의 과거|게임 문화|음악 아카이브|도시의 밤','Digital Nostalgia|Retro Future|Gaming Culture|Music Archive|City at Night','픽셀 인터페이스|콜라주 포스터','Pixel Interface|Collage Poster')
  ];

  const featured = [
    {title:'한눈에 보는 재생에너지 전환 현황',english:'Renewable Energy Transition Overview',category:'데이터·통계',purpose:'데이터를 시각화하고 싶어요',style:'데이터 스토리텔링',layout:0,labels:['2019','2021','2023','전망'],tip:'연도별 변화와 국가별 비중을 함께 보여줄 때 적합합니다.',caution:'출처와 기준 연도를 반드시 표시하세요.',colors:['#166534','#86CFA1','#E9F5EC']},
    {title:'고객 여정별 전환율 분석',english:'Customer Journey Conversion Analysis',category:'마케팅·브랜딩',purpose:'고객과 브랜드를 분석하고 싶어요',style:'컬러풀 마케팅',layout:1,labels:['인지','관심','구매','충성'],tip:'퍼널 단계별 이탈과 개선 지점을 강조할 때 적합합니다.',caution:'서로 다른 기간의 지표를 섞지 마세요.',colors:['#6D4BEF','#FF8A65','#FFD166']},
    {title:'A와 B 주요 지표 비교',english:'A vs B Key Metric Comparison',category:'비교·분석·프레임워크',purpose:'여러 대안을 비교하고 싶어요',style:'분석 프레임워크',layout:2,labels:['성능','가격','편의','지원'],tip:'같은 기준으로 두 대안을 빠르게 검토할 때 적합합니다.',caution:'평가 단위와 가중치를 동일하게 맞추세요.',colors:['#246BFD','#8B5CF6','#F3F6FF']},
    {title:'서비스 출시 프로젝트 로드맵',english:'Service Launch Project Roadmap',category:'프로세스·업무 매뉴얼',purpose:'업무 절차를 설명하고 싶어요',style:'명료한 프로세스',layout:3,labels:['기획','디자인','개발','출시'],tip:'단계와 담당 역할, 마일스톤을 한 화면에 정리할 때 적합합니다.',caution:'일정이 확정되지 않은 단계는 예정으로 구분하세요.',colors:['#3B82F6','#C084FC','#FBBF24']}
  ];

  const preferredLayouts = {
    '비즈니스·경영전략':[5,6,9,15,16,20],
    '교육·강의·HRD':[8,10,12,13,19,20],
    '프로세스·업무 매뉴얼':[3,4,8,11,19],
    '데이터·통계':[0,9,15,17,18],
    '미니멀·타이포그래피':[6,9,10,16,17],
    '손그림·스케치':[8,10,12,13,20],
    '수채화·예술':[7,8,18,20,23],
    '3D·아이소메트릭':[7,11,14,20,23],
    '과학·기술·AI':[7,10,11,14,17],
    '마케팅·브랜딩':[1,8,9,16,17],
    '스토리텔링·만화':[8,10,12,20,23],
    '비교·분석·프레임워크':[2,5,15,16,18],
    '한국적 디자인':[8,21],
    '레트로·실험적 디자인':[12,22]
  };

  const layoutNames = [
    ['추이 리포트','Trend Report'], ['전환 퍼널','Conversion Funnel'],
    ['A/B 비교표','A/B Comparison'], ['출시 로드맵','Launch Roadmap'],
    ['단계별 프로세스','Step Process'], ['SWOT 분석','SWOT Analysis'],
    ['계층 피라미드','Hierarchy Pyramid'], ['순환 생태계','Circular Ecosystem'],
    ['타임라인 여정','Timeline Journey'], ['KPI 대시보드','KPI Dashboard'],
    ['개념 마인드맵','Concept Mind Map'], ['조직 네트워크','Organization Network'],
    ['네 컷 스토리','Four Panel Story'], ['학습 카드','Learning Cards'],
    ['아이소메트릭 시스템','Isometric System'], ['리스크 매트릭스','Risk Matrix'],
    ['전략 캔버스','Strategy Canvas'], ['데이터 막대','Data Bar Story'],
    ['벤다이어그램','Venn Diagram'], ['체크리스트','Checklist'],
    ['목표 여정','Goal Journey'], ['전통 병풍','Traditional Folding Screen'],
    ['픽셀 게임맵','Pixel Game Map'], ['수채화 방사형 지도','Watercolor Radial Map']
  ];

  const topicLabels = {
    '비즈니스·경영전략':[
      '시장규모,진입장벽,현지화,손익분기','핵심시장,성장동력,투자순서,성과지표','주력사업,신사업,시너지,철수기준','전문기술,운영역량,차별화,내재화','고객문제,핵심혜택,신뢰요소,재구매','고객군,수익원,비용구조,이익률','현재조직,변화과제,실행주체,정착지표','위험신호,대응원칙,비상조치,회복계획','거점선정,진출단계,현지협력,확장기준','환경가치,사회책임,지배구조,공시지표'
    ],
    '교육·강의·HRD':[
      '자기인식,목표제시,동기부여,성과코칭','첫날준비,업무이해,관계형성,독립수행','기초지식,핵심기술,현장적용,숙련평가','공동목표,역할분담,소통규칙,회고개선','경청질문,관점전환,실행약속,추적점검','정보탐색,출처평가,도구활용,윤리실천','문제정의,원인분석,대안설계,결과검증','위험인지,예방수칙,사고대응,재발방지','첫인사,요구파악,해결안내,만족확인','학습이해,현장연습,피드백,성과전이'
    ],
    '프로세스·업무 매뉴얼':[
      '요청접수,후보검토,면접진행,입사확정','구매요청,예산검토,결재승인,발주완료','문의접수,내용분류,답변처리,종결확인','기준확인,표본검사,이상조치,결과기록','문서작성,검토승인,배포보관,폐기이력','목표설정,장소준비,당일운영,결과정리'
    ],
    '데이터·통계':[
      '기준매출,성장률,기여상품,다음전망','응답규모,만족점수,불만요인,개선효과','출생변화,연령구조,지역이동,미래추계','발전비중,감축효과,국가비교,전환목표','처리시간,오류율,비용절감,개선폭','참여율,이수율,평가점수,현업성과'
    ],
    '미니멀·타이포그래피':[
      '변화이유,핵심원칙,작은행동,지속점검','방해요인,집중환경,우선과제,회복시간','약속준수,정보공개,상호존중,신뢰회복','사실확인,관점확장,가정검토,다음질문','목적공유,명확표현,의견조율,결정기록','도전목표,실행습관,실패학습,진전기록'
    ],
    '손그림·스케치':[
      '관찰메모,질문씨앗,발상확장,선택기준','잘한점,아쉬운점,배운점,다음실험','고객상황,감정변화,숨은요구,해결기회','시작신호,반복행동,작은보상,주간점검','문제재구성,아이디어,시제품,사용검증'
    ],
    '수채화·예술':[
      '쉼표찾기,감정돌봄,관계회복,새출발','봄의기운,여름빛,가을결,겨울쉼','출발설렘,길의풍경,우연한만남,남은기억','씨앗탄생,성장과정,결실나눔,다시순환','일의무게,관계온도,나의시간,균형회복'
    ],
    '3D·아이소메트릭':[
      '원료입고,자동생산,품질센서,출고물류','교통망,에너지망,공공서비스,시민경험','주문접수,창고배정,배송이동,수령확인','사용자층,서비스층,데이터층,보안계층','집중공간,협업공간,지원시설,원격연결'
    ],
    '과학·기술·AI':[
      '입력자료,모델학습,결과생성,사람검토','양자비트,중첩원리,얽힘연산,오류보정','시료채취,서열분석,변이해석,의료활용','발사준비,궤도진입,탐사수행,자료귀환','환경인식,작업계획,동작제어,안전정지'
    ],
    '마케팅·브랜딩':[
      '첫접점,정보탐색,구매결정,사용경험','최초인지,연상이미지,선호형성,추천의향','도달규모,참여반응,전환성과,비용효율','핵심독자,주요주제,배포채널,성과측정','방문유입,상품관심,장바구니,구매완료'
    ],
    '스토리텔링·만화':[
      '출근전,첫인사,업무적응,하루회고','아침준비,서비스이용,불편순간,만족결말','익숙한문제,새로운시도,변화확인,확산시작','갈등발생,입장차이,대화전환,합의도출','도전목표,예상장벽,팀의실험,성과공유'
    ],
    '비교·분석·프레임워크':[
      '핵심기능,구매비용,사용편의,지원품질','기대수익,손실위험,회수기간,유동성','처리속도,책임구조,운영비용,확장성','이해효과,참여수준,준비시간,평가방식','기능적합,연동범위,보안수준,총비용'
    ],
    '한국적 디자인':[
      '자음형태,모음구조,글자리듬,현대응용','봄꽃,여름숲,가을달,겨울눈','청색기운,적색온기,황색중심,흑백여백','궁궐배치,건축문양,왕실생활,오늘의길','지역유산,생활문화,대표음식,축제경험'
    ],
    '레트로·실험적 디자인':[
      '초기화면,저장매체,통신소리,복고감성','과거상상,기계미학,네온도시,미래질문','게임규칙,캐릭터,레벨성장,함께플레이','음반시대,대표장르,청취문화,새로운발견','간판빛,거리소리,늦은이동,새벽여운'
    ]
  };

  const mergeTitle = (subject,layoutName) => {
    const subjectWords = subject.split(' ');
    const layoutWords = layoutName.split(' ');
    if (subjectWords.at(-1) === layoutWords[0]) layoutWords.shift();
    return `${subject} ${layoutWords.join(' ')}`;
  };

  const library = featured.map((item,index) => ({id:index + 1,...item}));
  const usedTitles = new Set(library.map(item => item.title));
  const usedTopicLayouts = new Set(['에너지 전환|0','고객 여정|1','제품 선택|2','서비스 출시|3']);
  let nextId = library.length + 1;

  specs.forEach((spec,specIndex) => {
    const target = spec.count - library.filter(item => item.category === spec.category).length;
    const layouts = preferredLayouts[spec.category];
    let added = 0;
    spec.subjects.forEach((subject,subjectIndex) => {
      layouts.forEach((layout,layoutIndex) => {
        if (added >= target) return;
        const layoutName = layoutNames[layout];
        const title = mergeTitle(subject,layoutName[0]);
        const topicLayoutKey = `${subject}|${layout}`;
        if (usedTitles.has(title) || usedTopicLayouts.has(topicLayoutKey)) return;
        const sequence = subjectIndex * layouts.length + layoutIndex;
        library.push({
          id:nextId,
          title,
          english:`${spec.subjectEn[subjectIndex]} ${layoutName[1]}`,
          category:spec.category,
          purpose:spec.purpose,
          style:spec.style,
          layout,
          labels:topicLabels[spec.category][subjectIndex].split(','),
          tip:`${subject}의 핵심 내용을 ${layoutName[0]} 구조로 명료하게 전달할 때 적합합니다.`,
          caution:'확인되지 않은 수치와 사례는 넣지 말고 출처를 함께 표시하세요.',
          colors:palettes[(sequence + specIndex) % palettes.length]
        });
        usedTitles.add(title);
        usedTopicLayouts.add(topicLayoutKey);
        nextId += 1;
        added += 1;
      });
    });
  });

  window.library = library;
}());
