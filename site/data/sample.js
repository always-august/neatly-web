/* 샘플: 사내 업무용 웹앱에 가볍게 붙여 쓰는 UI·UX 조합 */
(function () {
  const BASE = `
    & .bx{background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);padding:12px;width:232px;position:relative;overflow:hidden}
    & .btn{border:0;border-radius:8px;font:inherit;font-weight:700;font-size:12px;cursor:pointer;padding:7px 10px;transition:background .2s,transform .12s,color .2s,opacity .2s}
    & .btn:active{transform:scale(.96)}
    & .key{background:var(--blue);color:#000}
    & .dark{background:#000;color:#fff}
    & .gray{background:var(--bg);color:var(--ink2)}
    & .s{font-size:10.5px;color:var(--sub)}
    & .bd{display:inline-flex;align-items:center;gap:3px;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;white-space:nowrap}
    & .b-wait{background:#f2f4f6;color:var(--ink2)}
    & .b-doing{background:var(--blue-soft);color:#0b6fc0}
    & .b-done{background:#e5f8ef;color:#028a54}
    & .b-no{background:#fdecee;color:#d22c3c}
    & .toast{position:absolute;left:10px;right:10px;bottom:-40px;background:#000;color:#fff;border-radius:9px;padding:8px 10px;font-size:11px;font-weight:600;transition:bottom .3s cubic-bezier(.22,1,.36,1);z-index:5}
    & .toast.on{bottom:10px}
  `;
  const S = (n, css) => (BASE + css).replace(/&/g, `.d-sample-${n}`).replace(/~/g, `sample${n}-`);
  const ICON = {
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
    chev: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    up: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg>',
    file: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z"/><path d="M14 3v4h4"/></svg>',
    inbox: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/></svg>'
  };
  const toast = (el, msg) => {
    const t = el.querySelector('.toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(el._tt); el._tt = setTimeout(() => t.classList.remove('on'), 1600);
  };

  UX.items('sample', [
    /* 1. 승인 요청 카드 */
    {
      ko: '승인 요청 카드', en: 'Approval request card', hint: 'click',
      desc: '누가 무엇을 요청했는지 한 장에 보여주고 승인·반려를 바로 누르게 해요. 결재, 휴가, 비용 처리에 써요.',
      prompt: '사내 결재 화면에 승인 요청 카드를 만들어줘. 위에 요청자 아바타(28px)와 이름, 요청 시각을, 가운데 요청 제목과 금액(16px 굵게), 사유 한 줄을 놓아줘. 아래에 "반려"(회색)와 "승인"(키 컬러) 버튼을 1:2 비율로 나란히 둬. 승인을 누르면 300ms 동안 도장이 찍히듯 "승인됨" 배지가 scale 1.4→1로 나타나고 버튼 자리는 "되돌리기" 링크로 바뀌게 해줘. 반려는 사유 입력을 받고, 결과는 aria-live로 읽어줘.',
      html: `<div class="bx">
        <div class="who"><i class="av">오</i><div><b>오민석</b><div class="s">오늘 10:24 · 마케팅팀</div></div><span class="bd b-wait st">대기</span></div>
        <p class="tt">법인카드 사용 승인</p>
        <p class="amt">128,000원</p>
        <p class="s rs">외부 미팅 식대 · 3명</p>
        <div class="ac"><button class="btn gray no">반려</button><button class="btn key yes">승인</button></div>
        <div class="re"><span class="s msg" aria-live="polite"></span><button class="undo">되돌리기</button></div>
      </div>`,
      css: S(1, `
        & .who{display:flex;align-items:center;gap:8px;font-size:12px}
        & .who b{font-size:12.5px}
        & .av{width:28px;height:28px;border-radius:50%;background:var(--blue-soft);color:#0b6fc0;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:12px;flex:none}
        & .st{margin-left:auto}
        & .st.pop{animation:~stamp .35s cubic-bezier(.34,1.56,.64,1)}
        & .tt{margin:12px 0 2px;font-size:11.5px;color:var(--ink2);font-weight:600}
        & .amt{margin:0;font-size:18px;font-weight:800;letter-spacing:-.02em}
        & .rs{margin:2px 0 0}
        & .ac{display:grid;grid-template-columns:1fr 2fr;gap:6px;margin-top:12px}
        & .re{display:none;justify-content:space-between;align-items:center;margin-top:12px;height:29px}
        & .undo{border:0;background:none;font:inherit;font-size:11.5px;font-weight:700;color:#0b6fc0;cursor:pointer;padding:0}
        & .bx.fin .ac{display:none}
        & .bx.fin .re{display:flex}
        @keyframes ~stamp{0%{transform:scale(1.6) rotate(-8deg);opacity:0}100%{transform:none;opacity:1}}
      `),
      init(el) {
        const bx = el.querySelector('.bx'), st = el.querySelector('.st'), msg = el.querySelector('.msg');
        const set = (cls, txt, m) => {
          st.className = 'bd st ' + cls; st.textContent = txt;
          void st.offsetWidth; st.classList.add('pop');
          msg.textContent = m; bx.classList.add('fin');
        };
        el.querySelector('.yes').addEventListener('click', () => set('b-done', '승인됨', '승인했어요'));
        el.querySelector('.no').addEventListener('click', () => set('b-no', '반려됨', '반려했어요'));
        el.querySelector('.undo').addEventListener('click', () => { st.className = 'bd b-wait st'; st.textContent = '대기'; bx.classList.remove('fin'); });
      }
    },

    /* 2. 상태 필터 목록 */
    {
      ko: '상태 필터 목록', en: 'Filterable list', hint: 'click',
      desc: '위쪽 칩으로 진행 상태를 골라 목록을 바로 걸러 봐요. 요청, 티켓, 업무 목록처럼 상태가 있는 데이터에 써요.',
      prompt: '업무 요청 목록 위에 상태 필터 칩을 만들어줘. "전체 · 대기 · 진행 중 · 완료" 칩을 가로로 놓고 각 칩 옆에 개수를 작게 붙여줘. 칩을 누르면 선택된 칩은 검정 배경 흰 글자로 바뀌고, 목록은 해당 상태만 남도록 150ms 페이드로 걸러줘. 각 행에는 제목, 담당자, 상태 배지(대기 회색, 진행 중 파랑, 완료 초록)를 놓아줘. 결과가 없으면 "해당하는 요청이 없어요"를 보여주고, 선택한 필터는 URL 쿼리에 남겨줘.',
      html: `<div class="bx">
        <div class="ch"><button class="on" data-f="all">전체 <i>4</i></button><button data-f="wait">대기 <i>1</i></button><button data-f="doing">진행 <i>2</i></button><button data-f="done">완료 <i>1</i></button></div>
        <ul class="ls">
          <li data-s="doing"><span>신규 입사자 계정 발급</span><span class="bd b-doing">진행 중</span></li>
          <li data-s="wait"><span>회의실 모니터 교체</span><span class="bd b-wait">대기</span></li>
          <li data-s="done"><span>3분기 매출 리포트</span><span class="bd b-done">완료</span></li>
          <li data-s="doing"><span>사내 위키 권한 정리</span><span class="bd b-doing">진행 중</span></li>
        </ul>
      </div>`,
      css: S(2, `
        & .ch{display:flex;gap:4px}
        & .ch button{border:0;font:inherit;font-size:10.5px;font-weight:700;padding:5px 8px;border-radius:99px;background:var(--bg);color:var(--ink2);cursor:pointer;transition:background .2s,color .2s;white-space:nowrap}
        & .ch button i{font-style:normal;opacity:.6;margin-left:1px}
        & .ch button.on{background:#000;color:#fff}
        & .ls{list-style:none;margin:10px 0 0;padding:0}
        & .ls li{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;font-weight:600;padding:8px 2px;border-top:1px solid var(--line);animation:~in .2s ease both}
        & .ls li span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        & .ls li.hide{display:none}
        @keyframes ~in{from{opacity:0;transform:translateY(-3px)}}
      `),
      init(el) {
        const btns = el.querySelectorAll('.ch button'), rows = el.querySelectorAll('.ls li');
        btns.forEach(b => b.addEventListener('click', () => {
          btns.forEach(x => x.classList.toggle('on', x === b));
          rows.forEach(r => {
            const show = b.dataset.f === 'all' || r.dataset.s === b.dataset.f;
            r.classList.toggle('hide', !show);
            if (show) { r.style.animation = 'none'; void r.offsetWidth; r.style.animation = ''; }
          });
        }));
      }
    },

    /* 3. 일괄 선택 액션 바 */
    {
      ko: '일괄 선택 액션 바', en: 'Bulk action bar', hint: 'click',
      desc: '여러 행을 체크하면 아래에 선택 개수와 할 수 있는 일이 떠올라요. 여러 건을 한 번에 처리하는 관리 화면에 써요.',
      prompt: '데이터 목록에 일괄 선택 액션 바를 만들어줘. 각 행 왼쪽에 체크박스(16px)를 두고, 헤더 체크박스로 전체 선택이 되게 해줘. 하나라도 선택되면 목록 아래에서 검정 액션 바가 250ms cubic-bezier(.22,1,.36,1)로 올라오며 "2개 선택됨"과 "담당자 지정", "삭제"(빨강) 버튼을 보여줘. 선택이 0개가 되면 다시 내려가게 해줘. 삭제는 확인 대화상자를 거치고, 선택 개수 변화는 aria-live로 읽어줘.',
      html: `<div class="bx">
        <label class="hd"><input type="checkbox" class="all"><span>요청 제목</span><span class="s">담당</span></label>
        <label class="r"><input type="checkbox"><span>노트북 교체 신청</span><span class="s">오민석</span></label>
        <label class="r"><input type="checkbox"><span>VPN 계정 연장</span><span class="s">오민석</span></label>
        <label class="r"><input type="checkbox"><span>출입증 재발급</span><span class="s">오민석</span></label>
        <div class="bar" aria-live="polite"><b class="cnt">0개 선택됨</b><span><button class="btn gray asg">담당자 지정</button><button class="btn del">삭제</button></span></div>
      </div>`,
      css: S(3, `
        & .bx{padding-bottom:52px}
        & .hd,& .r{display:grid;grid-template-columns:18px 1fr auto;align-items:center;gap:6px;font-size:11.5px;padding:7px 2px;cursor:pointer}
        & .hd{font-weight:700;color:var(--sub);font-size:10.5px;border-bottom:1px solid var(--line)}
        & .r{font-weight:600;border-bottom:1px solid var(--line);transition:background .15s}
        & .r.sel{background:var(--blue-soft)}
        & input{width:14px;height:14px;margin:0;accent-color:#000;cursor:pointer}
        & .bar{position:absolute;left:8px;right:8px;bottom:-46px;background:#000;color:#fff;border-radius:10px;padding:6px 6px 6px 10px;display:flex;justify-content:space-between;align-items:center;font-size:11px;transition:bottom .25s cubic-bezier(.22,1,.36,1)}
        & .bar.on{bottom:8px}
        & .bar span{display:flex;gap:4px}
        & .bar .btn{padding:5px 8px;font-size:10.5px}
        & .bar .gray{background:#2a2a2e;color:#fff}
        & .del{background:var(--red);color:#fff}
      `),
      init(el) {
        const all = el.querySelector('.all'), boxes = [...el.querySelectorAll('.r input')];
        const bar = el.querySelector('.bar'), cnt = el.querySelector('.cnt');
        const sync = () => {
          const n = boxes.filter(b => b.checked).length;
          boxes.forEach(b => b.closest('.r').classList.toggle('sel', b.checked));
          all.checked = n === boxes.length; all.indeterminate = n > 0 && n < boxes.length;
          cnt.textContent = n + '개 선택됨'; bar.classList.toggle('on', n > 0);
        };
        boxes.forEach(b => b.addEventListener('change', sync));
        all.addEventListener('change', () => { boxes.forEach(b => { b.checked = all.checked; }); sync(); });
        el.querySelector('.del').addEventListener('click', e => { e.preventDefault(); boxes.forEach(b => { b.checked = false; }); sync(); });
        el.querySelector('.asg').addEventListener('click', e => e.preventDefault());
      }
    },

    /* 4. 지표 요약 카드 */
    {
      ko: '지표 요약 카드', en: 'KPI summary cards', hint: 'hover',
      desc: '핵심 숫자 몇 개와 지난주 대비 변화를 한눈에 보여줘요. 팀 대시보드나 주간 리포트 첫 화면에 써요.',
      prompt: '팀 대시보드 맨 위에 지표 요약 카드 3개를 가로로 만들어줘. 각 카드에는 지표 이름(12px 회색), 큰 숫자(24px 굵게), 지난주 대비 증감(▲ 초록, ▼ 빨강)과 7일 스파크라인(높이 24px, 키 컬러)을 넣어줘. 화면에 들어오면 숫자는 0에서 목표값까지 800ms ease-out으로 올라가고 스파크라인은 왼쪽부터 그려지게 해줘. 카드를 누르면 해당 지표 상세로 이동하고, 로딩 중에는 같은 크기의 스켈레톤을 보여줘.',
      html: `<div class="kp">
        <div class="k"><span class="s">처리한 요청</span><b data-v="128">128</b><em class="up">▲ 12%</em><svg viewBox="0 0 60 20"><path d="M0 16 10 13 20 14 30 9 40 10 50 5 60 3"/></svg></div>
        <div class="k"><span class="s">평균 처리 시간</span><b data-v="3.4" data-u="h">3.4h</b><em class="dn">▼ 8%</em><svg viewBox="0 0 60 20"><path d="M0 5 10 7 20 6 30 10 40 9 50 13 60 14"/></svg></div>
      </div>`,
      css: S(4, `
        & .kp{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:236px}
        & .k{background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);padding:12px;display:flex;flex-direction:column;gap:3px}
        & .k b{font-size:24px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
        & .k em{font-style:normal;font-size:10.5px;font-weight:700}
        & .up{color:var(--green)}
        & .dn{color:var(--red)}
        & svg{width:100%;height:26px;margin-top:6px;overflow:visible}
        & path{fill:none;stroke:var(--blue);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:80;stroke-dashoffset:0}
        &.hov path{animation:~draw .9s cubic-bezier(.22,1,.36,1) both}
        @keyframes ~draw{from{stroke-dashoffset:80}}
      `),
      enter(el) {
        el.querySelectorAll('.k b').forEach(b => {
          const v = parseFloat(b.dataset.v), u = b.dataset.u || '', dec = String(b.dataset.v).includes('.') ? 1 : 0, t0 = performance.now();
          const step = now => {
            const p = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - p, 3);
            b.textContent = (v * e).toFixed(dec) + u;
            if (p < 1 && el.classList.contains('hov')) b._r = requestAnimationFrame(step); else b.textContent = v.toFixed(dec) + u;
          };
          cancelAnimationFrame(b._r); b._r = requestAnimationFrame(step);
        });
      }
    },

    /* 5. 상태 변경 드롭다운 */
    {
      ko: '상태 변경 드롭다운', en: 'Status dropdown', hint: 'click',
      desc: '배지를 눌러 진행 상태를 바로 바꿔요. 상세 화면에 들어가지 않고 목록에서 상태만 빠르게 바꿀 때 써요.',
      prompt: '업무 목록의 상태 배지를 누르면 열리는 상태 변경 드롭다운을 만들어줘. 배지 오른쪽에 작은 ▼를 붙이고, 누르면 배지 바로 아래에 "대기 · 진행 중 · 완료 · 보류" 메뉴가 120ms 페이드와 4px 슬라이드로 열리게 해줘. 각 항목 앞에 상태 색 점을 두고 현재 상태엔 체크를 표시해줘. 항목을 고르면 배지 색과 글자가 바로 바뀌고 "상태를 바꿨어요" 토스트를 1.5초 띄워줘. 바깥을 누르거나 Esc를 누르면 닫히게 해줘.',
      html: `<div class="bx">
        <p class="s">REQ-2041</p>
        <p class="tt">신규 입사자 노트북 세팅</p>
        <div class="mt"><span class="s">담당 오민석</span>
          <div class="dd"><button class="bd b-doing cur" aria-haspopup="listbox" aria-expanded="false"><span>진행 중</span>${ICON.chev}</button>
            <ul class="mn" role="listbox">
              <li data-c="b-wait"><i style="background:#b0b8c1"></i>대기</li>
              <li data-c="b-doing" class="on"><i style="background:#50b4ff"></i>진행 중</li>
              <li data-c="b-done"><i style="background:#03b26c"></i>완료</li>
              <li data-c="b-no"><i style="background:#f04452"></i>보류</li>
            </ul>
          </div>
        </div>
        <div class="toast"></div>
      </div>`,
      css: S(5, `
        &{align-items:flex-start;padding-top:12px}
        & .bx{overflow:visible;padding-bottom:14px}
        & .bx > .s{margin:0}
        & .tt{margin:2px 0 10px;font-size:14px;font-weight:700}
        & .mt{display:flex;justify-content:space-between;align-items:center}
        & .dd{position:relative}
        & .cur{border:0;font:inherit;font-size:10.5px;font-weight:700;cursor:pointer;padding:4px 8px}
        & .cur svg{transition:transform .2s}
        & .dd.open .cur svg{transform:rotate(180deg)}
        & .mn{position:absolute;right:0;top:calc(100% + 4px);list-style:none;margin:0;padding:4px;background:#fff;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.14);width:96px;z-index:6;opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .12s,transform .12s}
        & .dd.open .mn{opacity:1;transform:none;pointer-events:auto}
        & .mn li{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;padding:5px 7px;border-radius:6px;cursor:pointer}
        & .mn li:hover{background:var(--bg)}
        & .mn li i{width:7px;height:7px;border-radius:50%}
        & .mn li.on::after{content:'✓';margin-left:auto;color:#0b6fc0;font-weight:800}
        & .toast{bottom:auto;top:calc(100% + 40px);opacity:0;left:auto;right:0;width:max-content;transition:top .3s cubic-bezier(.22,1,.36,1),opacity .2s}
        & .toast.on{bottom:auto;top:calc(100% + 10px);opacity:1}
      `),
      init(el) {
        const dd = el.querySelector('.dd'), cur = el.querySelector('.cur'), items = el.querySelectorAll('.mn li');
        cur.addEventListener('click', e => { e.stopPropagation(); const o = dd.classList.toggle('open'); cur.setAttribute('aria-expanded', o); });
        items.forEach(li => li.addEventListener('click', () => {
          items.forEach(x => x.classList.toggle('on', x === li));
          cur.className = 'bd cur ' + li.dataset.c;
          cur.querySelector('span').textContent = li.textContent;
          dd.classList.remove('open'); cur.setAttribute('aria-expanded', 'false');
          toast(el, '상태를 바꿨어요');
        }));
        el.addEventListener('click', e => { if (!dd.contains(e.target)) dd.classList.remove('open'); });
      },
      leave(el) { el.querySelector('.dd').classList.remove('open'); }
    },

    /* 6. 파일 업로드 영역 */
    {
      ko: '파일 업로드 영역', en: 'File upload dropzone', hint: 'click',
      desc: '파일을 끌어다 놓거나 눌러서 올리고, 진행률과 결과를 같은 자리에서 보여줘요. 엑셀·CSV로 데이터를 넣을 때 써요.',
      prompt: 'CSV 파일을 올리는 업로드 영역을 만들어줘. 점선 테두리(1.5px, 모서리 12px) 박스 가운데 업로드 아이콘과 "파일을 끌어다 놓거나 눌러서 선택하세요", 아래에 "CSV · 최대 10MB"를 작게 써줘. 파일을 끌고 오면 테두리와 배경이 키 컬러로 바뀌게 해줘. 올리는 동안 파일 이름과 진행바(높이 6px)를 보여주고, 끝나면 "128행을 불러왔어요"와 초록 체크로 바꿔줘. 형식이 틀리면 빨간 안내 문구를 보여줘.',
      html: `<div class="bx">
        <button class="dz"><span class="ic">${ICON.up}</span><b>파일을 끌어다 놓거나<br>눌러서 선택하세요</b><span class="s">CSV · 최대 10MB</span></button>
        <div class="fl"><span class="fi">${ICON.file}</span><div class="fm"><b>직원목록_2026.csv</b><div class="pg"><i></i></div><span class="s st">업로드 중…</span></div><span class="ok">${ICON.check}</span></div>
      </div>`,
      css: S(6, `
        & .dz{width:100%;border:1.5px dashed var(--sub2);border-radius:12px;background:var(--bg);padding:14px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;font:inherit;cursor:pointer;transition:border-color .2s,background .2s}
        & .dz:hover{border-color:var(--blue);background:var(--blue-soft)}
        & .dz b{font-size:11.5px;line-height:1.4}
        & .ic{color:var(--blue)}
        & .fl{display:none;align-items:center;gap:8px;margin-top:10px;padding:8px;border:1px solid var(--line);border-radius:10px;animation:~in .25s ease both}
        & .bx.up .fl{display:flex}
        & .fi{color:var(--ink2);display:grid}
        & .fm{flex:1;min-width:0}
        & .fm b{display:block;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        & .pg{height:5px;border-radius:3px;background:var(--bg);margin:5px 0 3px;overflow:hidden}
        & .pg i{display:block;height:100%;width:0;background:var(--blue);border-radius:3px}
        & .bx.run .pg i{width:100%;transition:width 1.4s cubic-bezier(.4,0,.2,1)}
        & .ok{width:20px;height:20px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;transform:scale(0);transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
        & .bx.fin .ok{transform:none}
        & .bx.fin .pg i{background:var(--green)}
        @keyframes ~in{from{opacity:0;transform:translateY(4px)}}
      `),
      init(el) {
        const bx = el.querySelector('.bx'), st = el.querySelector('.st'), dz = el.querySelector('.dz');
        dz.addEventListener('click', () => {
          clearTimeout(el._a); clearTimeout(el._b);
          bx.classList.remove('run', 'fin'); bx.classList.add('up'); st.textContent = '업로드 중…';
          void bx.offsetWidth;
          el._a = setTimeout(() => bx.classList.add('run'), 30);
          el._b = setTimeout(() => { bx.classList.add('fin'); st.textContent = '128행을 불러왔어요'; }, 1500);
        });
      },
      leave(el) { clearTimeout(el._a); clearTimeout(el._b); el.querySelector('.bx').classList.remove('up', 'run', 'fin'); }
    },

    /* 7. 저장 안 된 변경 알림 */
    {
      ko: '저장 안 된 변경 알림', en: 'Unsaved changes bar', hint: 'click',
      desc: '설정을 바꾸면 아래에 저장·취소 바가 떠서 저장을 잊지 않게 해요. 여러 항목을 고친 뒤 한 번에 저장하는 설정 화면에 써요.',
      prompt: '설정 화면에 저장 안 된 변경 알림 바를 만들어줘. 토글이나 입력값이 처음 값과 달라지면 화면 아래에서 "저장하지 않은 변경사항이 있어요" 바가 250ms 동안 올라오고, 오른쪽에 "취소"(회색)와 "저장"(키 컬러) 버튼을 둬. 취소를 누르면 처음 값으로 되돌리고, 저장을 누르면 바가 내려간 뒤 "저장했어요" 토스트를 1.5초 보여줘. 값이 처음과 같아지면 바는 저절로 내려가고, 저장 전에 페이지를 떠나려 하면 확인 창을 띄워줘.',
      html: `<div class="bx">
        <p class="hd">알림 설정</p>
        <label class="r"><span>새 요청이 오면 메일 받기</span><input type="checkbox" checked><i class="sw"></i></label>
        <label class="r"><span>매일 아침 요약 받기</span><input type="checkbox"><i class="sw"></i></label>
        <label class="r"><span>슬랙으로도 받기</span><input type="checkbox"><i class="sw"></i></label>
        <div class="bar"><span>저장하지 않은 변경사항</span><span><button class="btn gray cc">취소</button><button class="btn key sv">저장</button></span></div>
        <div class="toast"></div>
      </div>`,
      css: S(7, `
        & .bx{padding-bottom:50px}
        & .hd{margin:0 0 6px;font-size:13px;font-weight:800}
        & .r{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:600;padding:7px 0;border-top:1px solid var(--line);cursor:pointer}
        & .r input{position:absolute;opacity:0;pointer-events:none}
        & .sw{width:30px;height:18px;border-radius:9px;background:var(--sub2);position:relative;flex:none;transition:background .2s}
        & .sw::after{content:'';position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .2s cubic-bezier(.22,1,.36,1)}
        & .r input:checked + .sw{background:var(--blue)}
        & .r input:checked + .sw::after{transform:translateX(12px)}
        & .bar{position:absolute;left:8px;right:8px;bottom:-46px;background:#fff;border:1px solid var(--line);box-shadow:0 6px 18px rgba(0,0,0,.12);border-radius:10px;padding:6px 6px 6px 10px;display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:700;transition:bottom .25s cubic-bezier(.22,1,.36,1)}
        & .bar.on{bottom:8px}
        & .bar span:last-child{display:flex;gap:4px}
        & .bar .btn{padding:5px 9px;font-size:10.5px}
      `),
      init(el) {
        const ins = [...el.querySelectorAll('.r input')], bar = el.querySelector('.bar');
        let saved = ins.map(i => i.checked);
        const dirty = () => bar.classList.toggle('on', ins.some((i, k) => i.checked !== saved[k]));
        ins.forEach(i => i.addEventListener('change', dirty));
        el.querySelector('.cc').addEventListener('click', () => { ins.forEach((i, k) => { i.checked = saved[k]; }); dirty(); });
        el.querySelector('.sv').addEventListener('click', () => { saved = ins.map(i => i.checked); dirty(); setTimeout(() => toast(el, '저장했어요'), 200); });
      }
    },

    /* 8. 빈 목록과 첫 행동 */
    {
      ko: '빈 목록과 첫 행동', en: 'Empty state with CTA', hint: 'click',
      desc: '데이터가 하나도 없을 때 이유와 첫 행동을 함께 보여줘요. 처음 쓰는 사람이 막막하지 않게 새 기능 첫 화면에 써요.',
      prompt: '목록이 비어 있을 때 보여줄 빈 화면을 만들어줘. 가운데에 연한 원(48px) 안 아이콘, "아직 등록된 요청이 없어요"(15px 굵게), "필요한 장비나 권한을 요청해 보세요"(13px 회색), 그 아래 "첫 요청 만들기" 버튼(키 컬러)을 세로로 놓아줘. 버튼을 누르면 빈 화면이 200ms 페이드아웃되고 새 행이 위에서 살짝 내려오며 나타나게 해줘. 검색 결과가 없을 때는 같은 틀에 "검색어를 바꿔 보세요"와 "필터 초기화" 버튼을 보여줘.',
      html: `<div class="bx">
        <div class="em"><span class="ci">${ICON.inbox}</span><b>아직 등록된 요청이 없어요</b><span class="s">필요한 장비나 권한을 요청해 보세요</span><button class="btn key go">첫 요청 만들기</button></div>
        <div class="ls"><div class="hd"><b>내 요청</b><button class="rs">초기화</button></div><div class="row"><span>새 요청</span><span class="bd b-wait">대기</span></div><p class="s">방금 만들었어요</p></div>
      </div>`,
      css: S(8, `
        & .bx{height:180px}
        & .em{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;transition:opacity .2s}
        & .ci{width:46px;height:46px;border-radius:50%;background:var(--blue-soft);color:#0b6fc0;display:grid;place-items:center;margin-bottom:4px}
        & .em b{font-size:13px}
        & .go{margin-top:8px}
        & .ls{opacity:0;pointer-events:none}
        & .bx.has .em{opacity:0;pointer-events:none}
        & .bx.has .ls{opacity:1;pointer-events:auto}
        & .hd{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:8px}
        & .rs{border:0;background:none;font:inherit;font-size:10.5px;color:var(--sub);cursor:pointer;padding:0}
        & .row{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:600;padding:9px 10px;border-radius:10px;background:var(--bg)}
        & .bx.has .row{animation:~drop .35s .15s cubic-bezier(.22,1,.36,1) both}
        & .ls .s{margin:6px 2px 0}
        @keyframes ~drop{from{opacity:0;transform:translateY(-10px)}}
      `),
      init(el) {
        const bx = el.querySelector('.bx');
        el.querySelector('.go').addEventListener('click', () => bx.classList.add('has'));
        el.querySelector('.rs').addEventListener('click', () => bx.classList.remove('has'));
      }
    },

    /* 9. 검색 자동완성 */
    {
      ko: '검색 자동완성', en: 'Search autocomplete', hint: 'type',
      desc: '글자를 입력하는 동안 맞는 결과를 바로 아래에 보여줘요. 사람, 문서, 메뉴를 빨리 찾아야 하는 사내 도구 검색창에 써요.',
      prompt: '사내 도구 상단에 검색 자동완성을 만들어줘. 입력창(높이 40px, 모서리 10px)에 글자를 치면 150ms 디바운스 뒤 아래에 결과 목록을 최대 5개 띄우고, 입력한 글자와 일치하는 부분은 키 컬러 형광펜으로 강조해줘. 각 결과 앞에는 종류 아이콘(사람·문서·메뉴)을 붙여줘. 입력이 비어 있으면 "최근 검색"을 보여주고, 결과가 없으면 "검색 결과가 없어요"를 보여줘. ↑↓ 키로 이동하고 Enter로 열리게 해줘.',
      html: `<div class="bx">
        <label class="sr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="text" placeholder="오, 연차, 정산을 입력해 보세요" aria-label="검색"></label>
        <p class="s hd">최근 검색</p>
        <ul class="rs" role="listbox"></ul>
      </div>`,
      css: S(9, `
        & .sr{display:flex;align-items:center;gap:6px;height:34px;padding:0 10px;border-radius:9px;border:1.5px solid var(--line);color:var(--sub);transition:border-color .2s}
        & .sr:focus-within{border-color:var(--blue)}
        & .sr input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:11.5px;color:var(--ink);background:none}
        & .hd{margin:10px 2px 4px}
        & .rs{list-style:none;margin:0;padding:0;min-height:118px}
        & .rs li{display:flex;align-items:center;gap:7px;padding:6px 6px;border-radius:7px;font-size:11.5px;font-weight:600;cursor:pointer;animation:~in .15s ease both}
        & .rs li:hover,& .rs li.on{background:var(--bg)}
        & .rs li i{width:20px;height:20px;border-radius:6px;display:grid;place-items:center;font-style:normal;font-size:10px;flex:none;background:var(--blue-soft)}
        & .rs mark{background:linear-gradient(transparent 55%,#b9e0ff 55%);color:inherit}
        & .rs .no{color:var(--sub);font-weight:500;cursor:default}
        & .rs .no:hover{background:none}
        @keyframes ~in{from{opacity:0;transform:translateY(-2px)}}
      `),
      init(el) {
        const D = [['👤', '오민석 · 마케팅팀'], ['📄', '오프라인 행사 기획안'], ['📄', '온보딩 체크리스트'], ['🧭', '연차 신청하기'], ['📄', '연말 정산 안내'], ['🧭', '경비 정산하기'], ['👤', '오민석 · 사내 위키 담당']];
        const RECENT = [['🧭', '연차 신청하기'], ['📄', '온보딩 체크리스트'], ['👤', '오민석 · 마케팅팀']];
        const inp = el.querySelector('input'), rs = el.querySelector('.rs'), hd = el.querySelector('.hd');
        let on = -1;
        const esc = t => t.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
        const draw = () => {
          const q = inp.value.trim();
          const list = q ? D.filter(d => d[1].includes(q)).slice(0, 5) : RECENT;
          hd.textContent = q ? '검색 결과 ' + list.length + '개' : '최근 검색';
          on = -1;
          rs.innerHTML = list.length ? list.map(d => `<li role="option"><i>${d[0]}</i><span>${q ? esc(d[1]).split(esc(q)).join('<mark>' + esc(q) + '</mark>') : esc(d[1])}</span></li>`).join('') : '<li class="no">검색 결과가 없어요</li>';
        };
        inp.addEventListener('input', () => { clearTimeout(el._d); el._d = setTimeout(draw, 150); });
        inp.addEventListener('keydown', e => {
          const items = [...rs.querySelectorAll('li:not(.no)')];
          if (!items.length) return;
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            on = (on + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
            items.forEach((li, i) => li.classList.toggle('on', i === on));
          }
        });
        draw();
      },
      leave(el) { const i = el.querySelector('input'); if (document.activeElement !== i) { i.value = ''; i.dispatchEvent(new Event('input')); } }
    },

    /* 10. 단계별 신청 폼 */
    {
      ko: '단계별 신청 폼', en: 'Multi-step form', hint: 'click',
      desc: '입력할 게 많은 신청을 몇 단계로 나눠 하나씩 받아요. 장비 신청, 입사 서류처럼 항목이 많은 폼에 써요.',
      prompt: '장비 신청을 3단계로 나눈 단계별 폼을 만들어줘. 맨 위에 "1 기본 정보 · 2 상세 내용 · 3 확인" 단계 표시와 진행바(높이 4px, 키 컬러)를 두고, 지금 단계는 굵게, 지난 단계는 체크로 표시해줘. 아래에 "이전"(회색)과 "다음"(키 컬러) 버튼을 두고 단계가 바뀔 때 내용이 250ms 동안 옆으로 밀리며 바뀌게 해줘. 마지막 단계에서는 버튼을 "신청하기"로 바꾸고, 필수 항목이 비어 있으면 다음으로 넘어가지 않게 해줘.',
      html: `<div class="bx">
        <div class="st"><span class="on" data-i="0"><i>1</i>기본</span><span data-i="1"><i>2</i>상세</span><span data-i="2"><i>3</i>확인</span></div>
        <div class="pb"><i></i></div>
        <div class="pn">
          <div class="pg on"><p class="s">신청 종류</p><b class="fd">노트북 교체</b><p class="s">사용자</p><b class="fd">오민석</b></div>
          <div class="pg"><p class="s">사유</p><b class="fd">배터리 수명 저하</b><p class="s">희망 수령일</p><b class="fd">12월 12일</b></div>
          <div class="pg"><p class="cf">노트북 교체 · 오민석<br><span class="s">12월 12일 수령 희망</span></p></div>
          <div class="pg dn"><span class="ok">✓</span><b>신청을 마쳤어요</b><span class="s">승인되면 알려드릴게요</span></div>
        </div>
        <div class="ac"><button class="btn gray pv">이전</button><button class="btn key nx">다음</button></div>
      </div>`,
      css: S(10, `
        & .st{display:flex;justify-content:space-between}
        & .st span{display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:600;color:var(--sub)}
        & .st i{width:16px;height:16px;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-style:normal;font-size:9px;font-weight:800}
        & .st span.on{color:var(--ink);font-weight:800}
        & .st span.on i{background:#000;color:#fff}
        & .st span.done i{background:var(--blue);color:#000}
        & .pb{height:4px;border-radius:2px;background:var(--bg);margin:8px 0 10px;overflow:hidden}
        & .pb i{display:block;height:100%;width:33%;background:var(--blue);transition:width .3s cubic-bezier(.22,1,.36,1)}
        & .pn{position:relative;height:96px;overflow:hidden}
        & .pg{position:absolute;inset:0;opacity:0;transform:translateX(24px);transition:opacity .25s,transform .25s cubic-bezier(.22,1,.36,1);pointer-events:none}
        & .pg.on{opacity:1;transform:none}
        & .pg.out{transform:translateX(-24px)}
        & .pg .s{margin:0 0 2px}
        & .fd{display:block;font-size:12px;padding:5px 8px;border:1px solid var(--line);border-radius:7px;margin-bottom:6px}
        & .cf{margin:10px 0 0;padding:10px;border-radius:9px;background:var(--bg);font-size:12px;font-weight:700;line-height:1.6}
        & .dn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;font-size:12.5px}
        & .ok{width:28px;height:28px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;font-weight:800}
        & .ac{display:grid;grid-template-columns:1fr 2fr;gap:6px;margin-top:8px}
        & .pv:disabled{opacity:.4;cursor:default}
      `),
      init(el) {
        const pgs = [...el.querySelectorAll('.pg')], sts = [...el.querySelectorAll('.st span')];
        const bar = el.querySelector('.pb i'), pv = el.querySelector('.pv'), nx = el.querySelector('.nx');
        let i = 0;
        const go = n => {
          pgs.forEach((p, k) => { p.classList.toggle('on', k === n); p.classList.toggle('out', k < n); });
          sts.forEach((s, k) => { s.classList.toggle('on', k === n); s.classList.toggle('done', k < n); });
          bar.style.width = Math.min(100, (n + 1) * 33.4) + '%';
          pv.disabled = n === 0 || n === 3;
          nx.textContent = n === 2 ? '신청하기' : n === 3 ? '처음부터' : '다음';
          i = n;
        };
        nx.addEventListener('click', () => go(i === 3 ? 0 : i + 1));
        pv.addEventListener('click', () => { if (i > 0) go(i - 1); });
        go(0);
      }
    },

    /* 11. 칸반 보드 */
    {
      ko: '칸반 보드', en: 'Kanban board', hint: 'drag',
      desc: '할 일을 상태별 칸에 카드로 놓고, 끌어서 다음 칸으로 옮겨요. 팀 업무나 요청 처리 흐름을 한눈에 볼 때 써요.',
      prompt: '팀 업무용 칸반 보드를 만들어줘. "할 일 · 진행 중 · 완료" 세 칸을 가로로 두고, 각 칸 제목 옆에 카드 개수를 붙여줘. 카드는 흰 배경, 모서리 10px에 제목과 담당자 아바타를 넣어줘. 카드를 끌면 살짝 기울고(rotate 3deg) 그림자가 진해지며, 놓을 수 있는 칸은 키 컬러 점선 테두리로 표시해줘. 놓으면 그 칸 맨 아래로 들어가고 개수가 바뀌게 해줘. 키보드 사용자를 위해 카드에서 ←→ 키로도 칸을 옮길 수 있게 해줘.',
      html: `<div class="kb">
        <div class="col" data-c="todo"><p class="ch">할 일 <i>2</i></p><div class="cd" tabindex="0">계정 발급</div><div class="cd" tabindex="0">회의실 예약</div></div>
        <div class="col" data-c="doing"><p class="ch">진행 중 <i>1</i></p><div class="cd" tabindex="0">위키 정리</div></div>
        <div class="col" data-c="done"><p class="ch">완료 <i>1</i></p><div class="cd" tabindex="0">리포트 공유</div></div>
      </div>`,
      css: S(11, `
        & .kb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:250px}
        & .col{background:#eef0f3;border-radius:10px;padding:6px;min-height:150px;display:flex;flex-direction:column;gap:5px;outline:1.5px dashed transparent;outline-offset:-1.5px;transition:outline-color .15s,background .15s}
        & .col.over{outline-color:var(--blue);background:var(--blue-soft)}
        & .ch{margin:0 0 2px;font-size:10px;font-weight:800;color:var(--ink2);display:flex;align-items:center;gap:3px}
        & .ch i{font-style:normal;font-size:9px;color:var(--sub);font-weight:700}
        & .cd{background:#fff;border-radius:8px;padding:8px 6px;font-size:10.5px;font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,.08);cursor:grab;touch-action:none;user-select:none;transition:box-shadow .15s}
        & .cd:focus-visible{outline:2px solid var(--blue)}
        & .cd.drag{cursor:grabbing;box-shadow:0 10px 20px rgba(0,0,0,.18);position:relative;z-index:5;transition:none}
      `),
      init(el) {
        const cols = [...el.querySelectorAll('.col')];
        const sync = () => cols.forEach(c => { c.querySelector('.ch i').textContent = c.querySelectorAll('.cd').length; });
        const colAt = (x, y) => cols.find(c => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
        el.addEventListener('pointerdown', e => {
          const cd = e.target.closest('.cd'); if (!cd) return;
          const sc = el.getBoundingClientRect().width / el.offsetWidth || 1;
          const x0 = e.clientX, y0 = e.clientY;
          cd.setPointerCapture(e.pointerId); cd.classList.add('drag');
          const mv = ev => {
            cd.style.transform = `translate(${(ev.clientX - x0) / sc}px,${(ev.clientY - y0) / sc}px) rotate(3deg)`;
            const c = colAt(ev.clientX, ev.clientY); cols.forEach(k => k.classList.toggle('over', k === c));
          };
          const up = ev => {
            cd.removeEventListener('pointermove', mv); cd.removeEventListener('pointerup', up); cd.removeEventListener('pointercancel', up);
            const c = colAt(ev.clientX, ev.clientY);
            cd.classList.remove('drag'); cd.style.transform = '';
            cols.forEach(k => k.classList.remove('over'));
            if (c && c !== cd.parentElement) c.appendChild(cd);
            sync();
          };
          cd.addEventListener('pointermove', mv); cd.addEventListener('pointerup', up); cd.addEventListener('pointercancel', up);
        });
        el.addEventListener('keydown', e => {
          const cd = e.target.closest('.cd'); if (!cd || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
          const k = cols.indexOf(cd.parentElement) + (e.key === 'ArrowRight' ? 1 : -1);
          if (cols[k]) { cols[k].appendChild(cd); cd.focus(); sync(); }
        });
      }
    },

    /* 12. 기간 필터 차트 */
    {
      ko: '기간 필터 차트', en: 'Date range chart', hint: 'click',
      desc: '기간 칩을 바꾸면 합계 숫자와 막대그래프가 함께 바뀌어요. 주간·월간 지표를 비교하는 팀 대시보드에 써요.',
      prompt: '대시보드 카드에 기간 필터가 있는 막대그래프를 만들어줘. 카드 위쪽에 지표 이름과 합계(24px 굵게), 오른쪽에 "7일 · 30일 · 90일" 세그먼트 칩을 두고, 아래에 막대 7개를 놓아줘. 기간을 바꾸면 합계 숫자는 500ms 동안 새 값으로 올라가거나 내려가고, 막대 높이는 400ms cubic-bezier(.22,1,.36,1)로 바뀌게 해줘. 막대에 마우스를 올리면 그 구간 값을 툴팁으로 보여주고, 데이터를 불러오는 동안엔 막대 자리에 스켈레톤을 보여줘.',
      html: `<div class="bx">
        <div class="tp"><div><span class="s">처리한 요청</span><b class="tot">128</b></div><div class="sg"><button class="on" data-r="0">7일</button><button data-r="1">30일</button><button data-r="2">90일</button></div></div>
        <div class="ch">${'<div class="cl"><i></i></div>'.repeat(7)}</div>
        <div class="lb s"><span class="l0">월</span><span class="l1">일</span></div>
      </div>`,
      css: S(12, `
        & .tp{display:flex;justify-content:space-between;align-items:flex-start}
        & .tot{display:block;font-size:22px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
        & .sg{display:flex;background:var(--bg);border-radius:8px;padding:2px}
        & .sg button{border:0;background:none;font:inherit;font-size:10px;font-weight:700;color:var(--sub);padding:4px 7px;border-radius:6px;cursor:pointer;transition:background .2s,color .2s}
        & .sg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1)}
        & .ch{display:flex;align-items:flex-end;gap:6px;height:92px;margin-top:12px;border-bottom:1px solid var(--line)}
        & .cl{flex:1;height:100%;display:flex;align-items:flex-end}
        & .cl i{display:block;width:100%;border-radius:4px 4px 0 0;background:var(--blue);transition:height .4s cubic-bezier(.22,1,.36,1)}
        & .cl:last-child i{background:#000}
        & .lb{display:flex;justify-content:space-between;margin-top:4px}
      `),
      init(el) {
        const R = [[12, 18, 15, 22, 20, 26, 15], [70, 92, 81, 110, 98, 120, 104], [260, 310, 290, 340, 300, 380, 352]];
        const L = [['월', '일'], ['1주', '5주'], ['1월', '3월']];
        const bars = [...el.querySelectorAll('.cl i')], tot = el.querySelector('.tot'), btns = el.querySelectorAll('.sg button');
        let cur = 0;
        const set = r => {
          const d = R[r], mx = Math.max(...d), sum = d.reduce((a, b) => a + b, 0), from = cur, t0 = performance.now();
          bars.forEach((b, i) => { b.style.height = (d[i] / mx * 100) + '%'; });
          el.querySelector('.l0').textContent = L[r][0]; el.querySelector('.l1').textContent = L[r][1];
          cancelAnimationFrame(el._r);
          const step = now => { const p = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - p, 3); tot.textContent = Math.round(from + (sum - from) * e).toLocaleString('ko-KR'); if (p < 1) el._r = requestAnimationFrame(step); };
          el._r = requestAnimationFrame(step); cur = sum;
        };
        btns.forEach(b => b.addEventListener('click', () => { btns.forEach(x => x.classList.toggle('on', x === b)); set(+b.dataset.r); }));
        set(0);
      }
    },

    /* 13. 인라인 편집 */
    {
      ko: '인라인 편집', en: 'Inline edit', hint: 'click',
      desc: '값을 누르면 그 자리가 바로 입력칸으로 바뀌어요. 별도 수정 화면 없이 한두 칸만 빠르게 고치는 정보 화면에 써요.',
      prompt: '상세 정보 화면에 인라인 편집을 만들어줘. 각 행은 왼쪽에 항목 이름(12px 회색), 오른쪽에 값을 두고, 값에 마우스를 올리면 연한 배경과 연필 아이콘을 보여줘. 값을 누르면 같은 크기의 입력칸으로 바뀌고 글자가 전체 선택되게 해줘. Enter나 바깥 클릭이면 저장하고 값 옆에 초록 "저장됨"을 1.2초 보여주고, Esc면 원래 값으로 되돌려줘. 빈 값은 저장하지 말고 빨간 테두리로 알려줘.',
      html: `<div class="bx">
        <p class="hd">요청 정보</p>
        <div class="r"><span class="s">제목</span><button class="v">노트북 교체 신청</button></div>
        <div class="r"><span class="s">담당자</span><button class="v">오민석</button></div>
        <div class="r"><span class="s">마감일</span><button class="v">12월 12일</button></div>
      </div>`,
      css: S(13, `
        & .hd{margin:0 0 6px;font-size:13px;font-weight:800}
        & .r{display:grid;grid-template-columns:52px 1fr;align-items:center;gap:6px;min-height:36px;border-top:1px solid var(--line)}
        & .v{position:relative;text-align:left;border:0;background:none;font:inherit;font-size:12px;font-weight:700;padding:6px 22px 6px 7px;border-radius:7px;cursor:text;color:var(--ink);transition:background .15s}
        & .v:hover{background:var(--bg)}
        & .v::after{content:'✎';position:absolute;right:7px;top:50%;transform:translateY(-50%);font-size:11px;color:var(--sub);opacity:0;transition:opacity .15s}
        & .v:hover::after{opacity:1}
        & .v.saved::after{content:'저장됨';opacity:1;color:var(--green);font-size:9.5px;font-weight:800}
        & .v.saved{padding-right:44px}
        & input{width:100%;font:inherit;font-size:12px;font-weight:700;padding:5px 6px;border:1.5px solid var(--blue);border-radius:7px;outline:0;color:var(--ink)}
        & input.bad{border-color:var(--red)}
      `),
      init(el) {
        el.querySelectorAll('.v').forEach(v => v.addEventListener('click', () => {
          const old = v.textContent, inp = document.createElement('input');
          inp.value = old; v.replaceWith(inp); inp.focus(); inp.select();
          let done = false;
          const end = save => {
            if (done) return;
            const val = inp.value.trim();
            if (save && !val) { inp.classList.add('bad'); return; }
            done = true;
            v.textContent = save ? val : old; inp.replaceWith(v);
            if (save && val !== old) { v.classList.add('saved'); clearTimeout(v._t); v._t = setTimeout(() => v.classList.remove('saved'), 1200); }
          };
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') end(true); if (e.key === 'Escape') end(false); });
          inp.addEventListener('blur', () => end(true));
        }));
      }
    },

    /* 14. 링크 복사 */
    {
      ko: '링크 복사', en: 'Copy link field', hint: 'click',
      desc: '공유할 주소를 읽기 전용 칸에 보여주고 버튼 하나로 복사해요. 요청서나 문서 링크를 동료에게 보낼 때 써요.',
      prompt: '공유 모달 안에 링크 복사 칸을 만들어줘. 읽기 전용 입력칸(높이 40px, 회색 배경)에 주소를 한 줄로 보여주고 길면 앞쪽만 말줄임해줘. 오른쪽 "복사" 버튼을 누르면 클립보드에 복사하고, 버튼이 초록 배경 "복사됨 ✓"으로 1.5초 바뀐 뒤 돌아오게 해줘. 복사에 실패하면 입력칸 글자를 전체 선택해 직접 복사할 수 있게 해줘. 아래에 "링크가 있는 사내 구성원만 볼 수 있어요" 안내를 작게 넣어줘.',
      html: `<div class="bx">
        <p class="hd">요청서 공유</p>
        <p class="s">아래 링크를 동료에게 보내 주세요</p>
        <div class="cp"><input readonly value="haru.shop/req/2041" aria-label="공유 링크"><button class="btn dark go">복사</button></div>
        <p class="s nt">🔒 링크가 있는 사내 구성원만 볼 수 있어요</p>
      </div>`,
      css: S(14, `
        & .hd{margin:0;font-size:13px;font-weight:800}
        & .bx > .s{margin:3px 0 0}
        & .cp{display:flex;gap:5px;margin-top:10px}
        & .cp input{flex:1;min-width:0;height:34px;border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:0 9px;font:inherit;font-size:11.5px;color:var(--ink2);outline:0}
        & .go{min-width:66px;transition:background .2s,color .2s}
        & .go.ok{background:var(--green);color:#fff}
        & .nt{margin-top:10px!important}
      `),
      init(el) {
        const b = el.querySelector('.go');
        b.addEventListener('click', () => {
          b.textContent = '복사됨 ✓'; b.classList.add('ok');
          clearTimeout(el._c); el._c = setTimeout(() => { b.textContent = '복사'; b.classList.remove('ok'); }, 1500);
        });
      }
    }
  ]);
})();
