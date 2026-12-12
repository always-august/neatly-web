/* UI · 알림 UI: 팝업, 배너, 리본 등 공지를 보여주는 모양 */
(function () {
  const S = (n, css) => css.replace(/&/g, `.d-notice-${n}`).replace(/~/g, `notice${n}-`);
  const X = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const BELL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>';
  const PAGE = `
    & .pg{width:200px;height:170px;background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);position:relative;overflow:hidden;padding:12px}
    & .ln{height:8px;border-radius:4px;background:var(--bg);margin-bottom:7px}
    & .sq{height:50px;border-radius:8px;background:var(--bg);margin-bottom:8px}
  `;

  UX.items('notice', [
    /* 1. 중앙 팝업 */
    {
      ko: '중앙 팝업', en: 'Center popup', hint: 'click',
      desc: '화면 가운데에 떠서 공지나 이벤트를 알리는 창이에요. "오늘 하루 보지 않기"와 함께 첫 화면 공지에 자주 써요.',
      prompt: '첫 화면에 뜨는 공지용 중앙 팝업을 만들어줘. 화면 전체에 검정 40% 딤을 깔고, 가운데에 폭 320px, 모서리 16px 흰 창을 200ms 동안 scale .95→1, opacity 0→1로 띄워줘. 창 안에는 위쪽 이미지 영역(16:9), 제목(18px 굵게), 설명 2줄, 아래쪽에 "오늘 하루 보지 않기"(왼쪽, 회색)와 "닫기"(오른쪽) 버튼을 둬. 오늘 하루 보지 않기를 누르면 자정까지 다시 뜨지 않게 localStorage에 저장하고, Esc와 딤 클릭으로도 닫히게 해줘.',
      html: `<div class="pg"><div class="ln" style="width:60%"></div><div class="sq"></div><div class="ln"></div><div class="ln" style="width:70%"></div>
        <div class="dim"><div class="pop"><div class="im">📢</div><b>사내 시스템 점검 안내</b><p>12월 5일 22시부터 2시간 동안<br>업무 도구를 쓸 수 없어요</p><div class="ft"><button class="td">오늘 하루 보지 않기</button><button class="cl">닫기</button></div></div></div>
        <button class="re">팝업 다시 열기</button></div>`,
      css: S(1, PAGE + `
        & .dim{position:absolute;inset:0;background:rgba(0,0,0,.4);display:grid;place-items:center;transition:opacity .2s}
        & .pop{width:168px;background:#fff;border-radius:12px;overflow:hidden;text-align:center;transition:transform .2s cubic-bezier(.22,1,.36,1)}
        & .im{height:44px;background:linear-gradient(135deg,#e8f5ff,#b9e0ff);display:grid;place-items:center;font-size:18px}
        & .pop b{display:block;font-size:12px;margin:8px 0 3px}
        & .pop p{margin:0 8px 8px;font-size:9.5px;color:var(--ink2);line-height:1.4}
        & .ft{display:flex;border-top:1px solid var(--line)}
        & .ft button{flex:1;border:0;background:none;font:inherit;font-size:9.5px;font-weight:700;padding:7px 0;cursor:pointer}
        & .td{color:var(--sub);border-right:1px solid var(--line)!important}
        & .pg.off .dim{opacity:0;pointer-events:none}
        & .pg.off .pop{transform:scale(.95)}
        & .re{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);border:0;border-radius:8px;background:#000;color:#fff;font:inherit;font-size:10.5px;font-weight:700;padding:6px 10px;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .2s}
        & .pg.off .re{opacity:1;pointer-events:auto}
      `),
      init(el) {
        const pg = el.querySelector('.pg');
        el.querySelectorAll('.ft button').forEach(b => b.addEventListener('click', () => pg.classList.add('off')));
        el.querySelector('.re').addEventListener('click', () => pg.classList.remove('off'));
      }
    },

    /* 2. 상단 띠배너 */
    {
      ko: '상단 띠배너', en: 'Announcement bar', hint: 'click',
      desc: '페이지 맨 위에 얇게 깔리는 한 줄 공지예요. 내용을 가리지 않고 점검, 정책 변경처럼 모두가 알아야 할 소식에 써요.',
      prompt: '페이지 맨 위에 상단 띠배너를 만들어줘. 높이 40px, 키 컬러 배경에 가운데 정렬로 공지 한 줄과 "자세히 보기 →" 링크를 놓고, 오른쪽 끝에 닫기(X) 버튼을 둬. 닫기를 누르면 배너 높이가 250ms 동안 0으로 줄며 아래 내용이 자연스럽게 올라오게 해줘. 닫은 상태는 공지 ID와 함께 localStorage에 저장해서 같은 공지는 다시 뜨지 않게 해줘. 글이 길면 모바일에서 한 줄 말줄임으로 처리해줘.',
      html: `<div class="pg"><div class="bar"><span>12/5 22시 시스템 점검 <u>자세히</u></span><button aria-label="닫기">${X}</button></div>
        <div class="bd"><div class="ln" style="width:50%;height:10px;background:#e5e8eb"></div><div class="sq"></div><div class="ln"></div><div class="ln" style="width:70%"></div></div>
        <button class="re">다시 열기</button></div>`,
      css: S(2, PAGE + `
        & .pg{padding:0}
        & .bar{height:30px;background:var(--blue);display:flex;align-items:center;justify-content:center;gap:6px;font-size:10px;font-weight:700;position:relative;overflow:hidden;transition:height .25s cubic-bezier(.22,1,.36,1)}
        & .bar u{text-decoration:none;opacity:.7}
        & .bar button{position:absolute;right:6px;border:0;background:none;cursor:pointer;display:grid;padding:4px}
        & .bd{padding:12px}
        & .pg.off .bar{height:0}
        & .re{position:absolute;right:10px;bottom:10px;border:0;border-radius:8px;background:#000;color:#fff;font:inherit;font-size:10px;font-weight:700;padding:5px 9px;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .2s}
        & .pg.off .re{opacity:1;pointer-events:auto}
      `),
      init(el) {
        const pg = el.querySelector('.pg');
        el.querySelector('.bar button').addEventListener('click', () => pg.classList.add('off'));
        el.querySelector('.re').addEventListener('click', () => pg.classList.remove('off'));
      }
    },

    /* 3. 리본 배너 */
    {
      ko: '리본 배너', en: 'Ribbon banner', hint: 'hover',
      desc: '카드 모서리에 비스듬히 두른 띠로 새 기능, 베타, 마감 임박 같은 상태를 알려요. 목록 속에서 한 항목만 눈에 띄게 할 때 써요.',
      prompt: '카드 오른쪽 위 모서리에 리본 배너를 만들어줘. 폭 120px, 높이 22px 띠를 45도 회전해 모서리에 걸치고, 카드 밖으로 나간 부분은 overflow:hidden으로 잘라줘. 띠에는 "NEW"나 "BETA"를 11px 굵은 대문자, 자간 .08em으로 넣고 키 컬러 배경에 살짝 그림자를 줘. 마우스를 올리면 리본에 빛이 한 번 지나가는 shimmer를 600ms 동안 보여줘. 스크린리더에는 "새 기능" 같은 텍스트로 읽히게 해줘.',
      html: `<div class="cd"><div class="rb"><span>BETA</span></div><div class="ic">🧾</div><b>경비 자동 정산</b><p>영수증을 올리면 항목을<br>자동으로 채워줘요</p></div>`,
      css: S(3, `
        & .cd{width:180px;background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);padding:16px;position:relative;overflow:hidden;transition:transform .25s}
        &.hov .cd{transform:translateY(-3px)}
        & .rb{position:absolute;top:14px;right:-34px;width:120px;transform:rotate(45deg);background:var(--blue);text-align:center;box-shadow:0 2px 6px rgba(80,180,255,.4);overflow:hidden}
        & .rb span{display:block;font-size:10px;font-weight:800;letter-spacing:.08em;padding:4px 0}
        & .rb::after{content:'';position:absolute;top:0;bottom:0;width:30px;left:-40px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)}
        &.hov .rb::after{animation:~shine .6s ease .1s}
        & .ic{width:36px;height:36px;border-radius:10px;background:var(--bg);display:grid;place-items:center;font-size:18px}
        & b{display:block;font-size:13px;margin-top:10px}
        & p{margin:4px 0 0;font-size:10.5px;color:var(--ink2);line-height:1.5}
        @keyframes ~shine{to{left:130px}}
      `)
    },

    /* 4. 알림 박스 */
    {
      ko: '알림 박스', en: 'Inline alert', hint: 'click',
      desc: '본문 안에 색 박스로 안내·주의·오류·완료를 알려요. 페이지를 떠나지 않고 꼭 읽어야 할 내용을 그 자리에서 보여줄 때 써요.',
      prompt: '본문 안에 넣는 알림 박스 컴포넌트를 만들어줘. 정보(파랑), 성공(초록), 주의(노랑), 오류(빨강) 4가지 종류로, 각 종류마다 연한 배경, 왼쪽 아이콘, 굵은 제목 한 줄과 설명 한 줄을 넣어줘. 패딩 12px 16px, 모서리 10px, 왼쪽에 3px 진한 색 선을 둬. 오류와 주의는 role="alert"로 바로 읽히게 하고, 닫을 수 있는 경우엔 오른쪽 위에 X 버튼을 넣어줘. 색만으로 구분하지 않도록 아이콘 모양도 다르게 해줘.',
      html: `<div class="wr"><div class="al info" role="status"><i class="ic">i</i><div><b class="tt">새 정책이 적용돼요</b><span class="ds">12월부터 경비 한도가 바뀌어요</span></div></div><button class="nx">다른 종류 보기 →</button></div>`,
      css: S(4, `
        & .wr{width:224px;display:flex;flex-direction:column;align-items:center;gap:12px}
        & .al{width:100%;display:flex;gap:8px;padding:10px 12px;border-radius:10px;border-left:3px solid;background:#fff;transition:background .25s,border-color .25s;animation:~in .3s ease}
        & .ic{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800;color:#fff;flex:none;margin-top:1px}
        & .tt{display:block;font-size:11.5px}
        & .ds{font-size:10px;color:var(--ink2)}
        & .info{background:#e8f5ff;border-color:#50b4ff}
        & .info .ic{background:#50b4ff}
        & .ok{background:#e5f8ef;border-color:#03b26c}
        & .ok .ic{background:#03b26c}
        & .warn{background:#fff6df;border-color:#ffc342}
        & .warn .ic{background:#e0a100}
        & .err{background:#fdecee;border-color:#f04452}
        & .err .ic{background:#f04452}
        & .nx{border:0;border-radius:8px;background:#000;color:#fff;font:inherit;font-size:10.5px;font-weight:700;padding:6px 10px;cursor:pointer}
        @keyframes ~in{from{opacity:.3;transform:translateY(-3px)}}
      `),
      init(el) {
        const T = [['info', 'i', '새 정책이 적용돼요', '12월부터 경비 한도가 바뀌어요', 'status'], ['ok', '✓', '신청을 마쳤어요', '승인되면 메일로 알려드려요', 'status'], ['warn', '!', '마감이 하루 남았어요', '내일 18시까지 제출해 주세요', 'alert'], ['err', '×', '파일을 올리지 못했어요', 'CSV 형식인지 확인해 주세요', 'alert']];
        const al = el.querySelector('.al'); let i = 0;
        el.querySelector('.nx').addEventListener('click', () => {
          i = (i + 1) % T.length; const t = T[i];
          al.className = 'al ' + t[0]; al.setAttribute('role', t[4]);
          al.querySelector('.ic').textContent = t[1]; al.querySelector('.tt').textContent = t[2]; al.querySelector('.ds').textContent = t[3];
          al.style.animation = 'none'; void al.offsetWidth; al.style.animation = '';
        });
      }
    },

    /* 5. 플로팅 배너 */
    {
      ko: '플로팅 배너', en: 'Floating banner', hint: 'hover',
      desc: '화면 구석에 떠 있는 작은 카드형 배너예요. 본문을 막지 않으면서 새 기능 안내나 설문 참여를 권할 때 써요.',
      prompt: '화면 오른쪽 아래에 플로팅 배너를 만들어줘. 페이지에 들어오고 1초 뒤 폭 280px, 모서리 14px 흰 카드가 아래에서 16px 떠오르며(300ms, cubic-bezier(.22,1,.36,1)) 나타나게 해줘. 카드에는 왼쪽 아이콘, 제목(14px 굵게), 설명 한 줄, "참여하기" 버튼과 오른쪽 위 닫기 버튼을 넣고 그림자는 0 8px 24px rgba(0,0,0,.12)로 해줘. 닫으면 7일 동안 다시 띄우지 말고, 모바일에서는 화면 아래 전체 폭으로 붙여줘.',
      html: `<div class="pg"><div class="ln" style="width:60%"></div><div class="sq"></div><div class="ln"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:50%"></div>
        <div class="fb"><i>📝</i><div><b>사내 툴 만족도 조사</b><span>3분이면 끝나요</span></div><button aria-label="닫기">${X}</button></div></div>`,
      css: S(5, PAGE + `
        & .fb{position:absolute;right:8px;bottom:8px;width:150px;background:#fff;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.16);padding:8px;display:flex;gap:6px;align-items:center;opacity:0;transform:translateY(16px);transition:opacity .3s,transform .3s cubic-bezier(.22,1,.36,1)}
        &.hov .fb{opacity:1;transform:none;transition-delay:.35s}
        & .fb i{font-style:normal;font-size:16px}
        & .fb b{display:block;font-size:10px}
        & .fb span{font-size:9px;color:var(--sub)}
        & .fb button{position:absolute;top:4px;right:4px;border:0;background:none;color:var(--sub);cursor:pointer;display:grid;padding:2px}
        & .fb.x{opacity:0!important;transform:translateY(16px)!important;transition-delay:0s!important}
      `),
      init(el) { el.querySelector('.fb button').addEventListener('click', () => el.querySelector('.fb').classList.add('x')); },
      leave(el) { el.querySelector('.fb').classList.remove('x'); }
    },

    /* 6. 알림 센터 */
    {
      ko: '알림 센터', en: 'Notification center', hint: 'click',
      desc: '종 아이콘을 누르면 쌓인 알림을 목록으로 보여줘요. 안 읽은 개수는 빨간 배지로 표시해서 놓친 소식을 모아볼 때 써요.',
      prompt: '헤더 오른쪽에 알림 센터를 만들어줘. 종 아이콘(24px) 오른쪽 위에 안 읽은 개수를 빨간 배지(16px 원)로 붙이고, 누르면 아래로 폭 320px 패널이 150ms 페이드와 4px 슬라이드로 열리게 해줘. 패널에는 "알림"과 "모두 읽음" 버튼, 그 아래 알림 목록(아이콘, 한 줄 내용, 상대 시각)을 두고 안 읽은 항목은 연한 키 컬러 배경과 파란 점으로 구분해줘. 항목을 누르면 읽음 처리하고 배지 숫자를 줄여줘. 바깥 클릭과 Esc로 닫히게 해줘.',
      html: `<div class="wr"><div class="hd"><b>업무 도구</b><button class="bl" aria-label="알림">${BELL}<i class="n">2</i></button></div>
        <div class="pn"><div class="ph"><b>알림</b><button class="all">모두 읽음</button></div>
          <div class="it un">✅ <span>휴가 신청이 승인됐어요</span><em>3분 전</em></div>
          <div class="it un">💬 <span>오민석 님이 댓글을 남겼어요</span><em>1시간 전</em></div>
          <div class="it">📦 <span>장비 수령이 완료됐어요</span><em>어제</em></div></div></div>`,
      css: S(6, `
        & .wr{width:224px;height:180px;position:relative}
        & .hd{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:12px;padding:8px 10px;box-shadow:0 4px 16px rgba(0,0,0,.06);font-size:12px}
        & .bl{position:relative;border:0;background:none;cursor:pointer;display:grid;padding:2px}
        & .n{position:absolute;top:-4px;right:-5px;min-width:15px;height:15px;border-radius:8px;background:var(--red);color:#fff;font:700 9px/15px inherit;font-style:normal;text-align:center;transition:transform .2s}
        & .n.z{transform:scale(0)}
        & .pn{position:absolute;right:0;top:44px;width:200px;background:#fff;border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.14);padding:6px;opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .15s,transform .15s}
        & .wr.open .pn{opacity:1;transform:none;pointer-events:auto}
        & .ph{display:flex;justify-content:space-between;align-items:center;padding:4px 6px 6px;font-size:11.5px}
        & .all{border:0;background:none;font:inherit;font-size:10px;color:#0b6fc0;font-weight:700;cursor:pointer;padding:0}
        & .it{display:flex;align-items:center;gap:5px;font-size:10px;padding:7px 6px;border-radius:8px;cursor:pointer;position:relative}
        & .it span{flex:1;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        & .it em{font-style:normal;font-size:9px;color:var(--sub)}
        & .it.un{background:var(--blue-soft)}
        & .it.un::before{content:'';position:absolute;left:1px;top:50%;width:4px;height:4px;margin-top:-2px;border-radius:50%;background:var(--blue)}
      `),
      init(el) {
        const wr = el.querySelector('.wr'), n = el.querySelector('.n');
        const sync = () => { const c = el.querySelectorAll('.it.un').length; n.textContent = c; n.classList.toggle('z', !c); };
        el.querySelector('.bl').addEventListener('click', e => { e.stopPropagation(); wr.classList.toggle('open'); });
        el.querySelectorAll('.it').forEach(it => it.addEventListener('click', () => { it.classList.remove('un'); sync(); }));
        el.querySelector('.all').addEventListener('click', () => { el.querySelectorAll('.it').forEach(it => it.classList.remove('un')); sync(); });
      },
      leave(el) {
        const wr = el.querySelector('.wr'); wr.classList.remove('open');
        el.querySelectorAll('.it').forEach((it, i) => it.classList.toggle('un', i < 2));
        const n = el.querySelector('.n'); n.textContent = 2; n.classList.remove('z');
      }
    },

    /* 7. 푸시 알림 */
    {
      ko: '푸시 알림', en: 'Push notification', hint: 'hover',
      desc: '앱 밖에서도 휴대폰 화면 위쪽에 떨어지는 알림이에요. 승인 요청처럼 바로 봐야 하는 일을 알릴 때 써요.',
      prompt: '모바일 웹 푸시 알림이 오는 모습을 보여주는 화면을 만들어줘. 잠금 화면 위쪽에서 폭 92%, 모서리 16px, 반투명 흰 배경(backdrop-filter blur 20px) 카드가 400ms spring 느낌(cubic-bezier(.34,1.56,.64,1))으로 떨어지게 해줘. 카드에는 앱 아이콘(20px), 앱 이름과 "지금", 굵은 제목 한 줄과 내용 한 줄을 넣어줘. 알림 문구는 40자 안으로 줄이고, 누르면 해당 화면으로 바로 열리게 딥링크를 걸어줘. 알림 권한은 처음 기능을 쓸 때 이유와 함께 물어봐줘.',
      html: `<div class="ph"><div class="tm">9:41</div><div class="nt"><div class="tp"><i>i</i><span>업무 도구</span><em>지금</em></div><b>승인 요청이 도착했어요</b><p>오민석 · 법인카드 사용 128,000원</p></div></div>`,
      css: S(7, `
        & .ph{width:150px;height:184px;border-radius:22px;background:linear-gradient(160deg,#1e3a5f,#50b4ff);position:relative;overflow:hidden;padding:10px}
        & .tm{text-align:center;color:#fff;font-size:26px;font-weight:300;margin-top:52px;letter-spacing:-.02em}
        & .nt{position:absolute;left:6px;right:6px;top:8px;background:rgba(255,255,255,.85);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-radius:12px;padding:7px 8px;transform:translateY(-120%);opacity:0}
        &.hov .nt{animation:~drop .5s .25s cubic-bezier(.34,1.56,.64,1) forwards}
        & .tp{display:flex;align-items:center;gap:4px;font-size:8.5px;color:var(--ink2)}
        & .tp i{width:13px;height:13px;border-radius:4px;background:var(--blue);color:#000;font-style:normal;font-weight:800;font-size:8px;display:grid;place-items:center}
        & .tp em{margin-left:auto;font-style:normal}
        & b{display:block;font-size:10px;margin-top:4px}
        & p{margin:1px 0 0;font-size:9px;color:var(--ink2)}
        @keyframes ~drop{to{transform:none;opacity:1}}
      `)
    },

    /* 8. 흐르는 공지 */
    {
      ko: '흐르는 공지', en: 'Marquee ticker', hint: 'hover',
      desc: '한 줄 띠 안에서 글자가 옆으로 계속 흘러가요. 짧은 소식 여러 개를 좁은 자리에 돌려 보여줄 때 써요.',
      prompt: '헤더 아래에 흐르는 공지(마키) 띠를 만들어줘. 높이 36px 검정 띠 안에서 공지 문구 4개가 " · "로 이어져 오른쪽에서 왼쪽으로 초당 40px 속도로 끊김 없이 흐르게 해줘. 문구 목록을 두 번 이어 붙이고 translateX(-50%)까지 linear 무한 반복하면 이음새가 안 보여. 마우스를 올리면 멈추고, prefers-reduced-motion이면 흐르지 않고 첫 문구만 보여줘. 각 문구는 링크로 걸어줘.',
      html: `<div class="pg"><div class="tk"><div class="tr"><span>📌 12/5 시스템 점검</span><span>🎉 신규 입사자 3명 합류</span><span>🍱 금요일 점심 제공</span><span>📋 연말 정산 서류 제출</span><span>📌 12/5 시스템 점검</span><span>🎉 신규 입사자 3명 합류</span><span>🍱 금요일 점심 제공</span><span>📋 연말 정산 서류 제출</span></div></div>
        <div class="bd"><div class="ln" style="width:50%;height:10px;background:#e5e8eb"></div><div class="sq"></div><div class="ln"></div><div class="ln" style="width:70%"></div></div></div>`,
      css: S(8, PAGE + `
        & .pg{padding:0}
        & .tk{height:28px;background:#000;color:#fff;overflow:hidden;contain:paint;display:flex;align-items:center;min-width:0}
        & .tr{display:flex;gap:18px;white-space:nowrap;font-size:10px;font-weight:600;padding-left:10px;animation:~run 14s linear infinite;animation-play-state:paused}
        &.hov .tr{animation-play-state:running}
        & .tk:hover .tr{animation-play-state:paused}
        & .bd{padding:12px}
        @keyframes ~run{to{transform:translateX(-50%)}}
      `)
    }
  ]);
})();
