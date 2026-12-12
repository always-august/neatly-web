# basic-ui-ux

UI UX 가이드 **예쁘게만들어줘**를 Claude Code에서 쓰게 해 주는 플러그인이에요. 바이브코딩으로 업무용 웹앱을 만들 때 "예쁘게 만들어줘" 같은 모호한 요청을 정확한 패턴 이름과 구현 기준으로 바꿔 줘요.

## 설치

Claude Code에서 아래 두 줄을 차례로 실행해요.

```text
/plugin marketplace add always-august/neatly-web
/plugin install basic-ui-ux@yeppeuge
```

## 들어 있는 것

| 구성 | 하는 일 |
|---|---|
| 스킬 `basic-ui-ux` | 화면을 만들거나 고칠 때 자동으로 켜져요. 패턴 317개(UI 135 · UX 168 · SAMPLE 14)에서 맞는 것을 찾아 이름을 알려주고, 그 기준대로 구현해요. |
| 명령 `/basic-ui-ux:pattern <요청>` | 요청에 맞는 패턴 후보 2~3개와 바로 붙여 넣을 구현 프롬프트를 보여줘요. 코드는 쓰지 않아요. |

## 쓰는 예

```text
/basic-ui-ux:pattern 목록에서 여러 개 골라서 한 번에 지우게 하고 싶어
```

```text
신청 내역 화면 만들어줘. 로딩 중일 때 예쁘게 보여주고, 저장되면 알려줘.
```

두 번째처럼 그냥 요청해도 스킬이 켜져서 `스켈레톤 / Skeleton`, `토스트 / Toast`처럼 이름을 먼저 알려준 뒤 만들어요.

## 범위

업무용 웹앱을 위한 참고 자료예요. 프로젝트에 디자인 시스템이 있으면 그 기준이 먼저예요.

## 업데이트

패턴 내용(`skills/basic-ui-ux/references/`)은 사이트 데이터에서 자동으로 만들어요. 사이트에 패턴을 추가했다면 사이트 저장소에서 다시 생성하고 버전을 올려 주세요.

```bash
node tools/build-plugin.js
```
