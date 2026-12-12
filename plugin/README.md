# yeppeuge (Claude Code 플러그인 마켓플레이스)

UI UX 가이드 "예쁘게만들어줘"의 Claude Code 플러그인이에요.

| 플러그인 | 설명 |
|---|---|
| [basic-ui-ux](plugins/basic-ui-ux/README.md) | UI UX 가이드 '예쁘게만들어줘'의 패턴 317개로 모호한 화면 요청을 패턴 이름과 구현 기준으로 바꿔요. |

## 설치

저장소를 받은 뒤 Claude Code에서 이 폴더를 마켓플레이스로 추가해요.

```text
/plugin marketplace add /path/to/neatly-web/plugin
/plugin install basic-ui-ux@yeppeuge
```

플러그인 없이 스킬만 쓰려면 사이트의 Skill.md 메뉴에서 zip을 받아 `~/.claude/skills/`에 풀면 돼요.

## 구조

```
.claude-plugin/marketplace.json     마켓플레이스 목록
plugins/basic-ui-ux/
  .claude-plugin/plugin.json        플러그인 정보
  skills/basic-ui-ux/SKILL.md       스킬 본문 (작업 순서, 모호한 말 → 패턴 표, 디자인 기준)
  skills/basic-ui-ux/CHECKLIST.md   개선 체크리스트
  skills/basic-ui-ux/references/    패턴 상세 (사이트 데이터에서 자동 생성)
  commands/pattern.md               /basic-ui-ux:pattern 명령
```
