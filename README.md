<p align="center"><img src="site/assets/logo-glass.png" width="160" alt=""></p>

# 예쁘게만들어줘 — UI UX 가이드

**사이트: https://always-august.github.io/neatly-web/**

바이브코딩으로 웹앱을 만들 때 참고하는 UI·UX 패턴 사전이에요.
"예쁘게 만들어줘" 대신 화면 요소의 이름을 알면 AI가 한 번에 알아들어요. 패턴 317개를 직접 눌러 체험하고, 바이브코딩 툴에 붙여 넣을 프롬프트를 복사할 수 있어요.

- **UI** · 버튼, 카드, 배지처럼 화면을 이루는 재료
- **UX** · 로딩, 빈 화면, 토스트처럼 쓰는 흐름과 반응
- **SAMPLE** · 대시보드, 관리 화면 같은 업무용 화면 예시
- **REFERENCE** · 디자인 참고 사이트
- **Skill.md** · Claude 스킬 `basic-ui-ux` (이미 만든 화면을 "예쁘게 만들어줘" 한마디로 다듬어요)

## Claude Code 플러그인 설치

```text
/plugin marketplace add always-august/neatly-web
/plugin install basic-ui-ux@yeppeuge
```

## 로컬에서 보기

```bash
node build.mjs && cd dist && python3 -m http.server 5174
```

http://localhost:5174 를 열어요. 빌드 도구 없이 `site/`를 그대로 서빙해도 돼요.

## 구조

```
site/            정적 사이트
  index.html, styles.css, app.js
  data/*.js      패턴 데이터 (UX.items('카테고리', [...]))
  assets/        로고, REFERENCE 캡처, 스킬 zip·SKILL.md (자동 생성)
tools/
  CONTRACT.md    패턴 데이터 작성 규칙
  check.js       데이터 파일 검사
  build-plugin.js  패턴 데이터 → 스킬 references, 사이트 스킬 zip 생성
plugin/          Claude Code 플러그인 소스
build.mjs        site/ → dist/ 복사
tools/deploy-pages.sh  dist/ → gh-pages 브랜치 (GitHub Pages)
```

## 자주 쓰는 명령

```bash
npm run build        # dist/ 생성
npm run dev          # dist/ 를 만들고 http://localhost:5174 로 띄움
npm run check        # 패턴 데이터 규칙 검사
npm run build:skill  # 스킬 references, 스킬 zip, SKILL.md 미리보기를 다시 만듦
npm run deploy:pages # dist/ 를 gh-pages 브랜치로 올려 GitHub Pages 에 반영
```

## 라이선스

MIT
