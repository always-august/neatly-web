# 스크롤 움직임 (Scroll motion)

UX · 모션 · 패턴 9개

> 스크롤만 내려도 이야기가 펼쳐지게 만들 수 있어요.

## 01. 페이드업 / Fade up on scroll

- 언제: 스크롤을 내려 요소가 화면에 들어오는 순간 아래에서 떠오르며 나타나요. 긴 랜딩 페이지를 지루하지 않게 만들 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
스크롤해서 요소가 화면에 들어올 때 아래에서 떠오르며 나타나는 스크롤 페이드업을 만들어줘. IntersectionObserver(threshold 0.15, rootMargin "0px 0px -10% 0px")로 감지해서 opacity 0→1, translateY 24px→0을 500ms cubic-bezier(.2, .8, .2, 1)로 재생하고, 한 번 나타난 요소는 다시 숨기지 않게 해줘. 같은 줄의 요소는 80ms씩 늦게 시작하고, prefers-reduced-motion이면 처음부터 보이게 해줘.
(UI 이름: 페이드업 / Fade up on scroll)
```

## 02. 패럴랙스 / Parallax

- 언제: 배경과 앞쪽 요소가 서로 다른 속도로 움직여 깊이감이 생기는 효과예요. 첫 화면 히어로를 입체적으로 보여줄 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
히어로 영역에 해·먼 산·가까운 산·제목 4개 층을 겹쳐 스크롤 속도가 서로 다르게 움직이는 패럴랙스를 만들어줘. 스크롤 양을 s라 할 때 해는 translateY(s×0.8), 먼 산은 s×0.5, 가까운 산은 s×0.25, 제목은 s×0.6만큼 옮기고, 제목은 130px 동안 opacity 1→0으로 사라지게 해줘. scroll 이벤트는 requestAnimationFrame으로 묶어 transform만 바꾸고, prefers-reduced-motion이면 패럴랙스를 꺼줘.
(UI 이름: 패럴랙스 / Parallax)
```

## 03. 스티키 헤더 / Shrinking sticky header

- 언제: 스크롤을 내리면 큰 제목이 작은 상단 바로 줄어들며 위에 붙어 있는 헤더예요. 설정, 목록 화면에서 공간을 아낄 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
스크롤을 내리면 큰 제목 헤더가 작은 상단 바로 줄어드는 스티키 헤더를 만들어줘. 헤더는 화면 위에 고정하고 스크롤 0~50px 구간에서 높이 66px→42px, 제목 20px→14px로 스크롤 양에 비례해 줄이며 부제목은 사라지게 해줘. 다 줄어들면 아래에 옅은 경계선(0 1px 0 #e5e8eb)을 넣고, 배경은 흰색 92%와 backdrop-filter blur(8px)로 내용이 비치게 해줘. 본문이 들썩이지 않게 본문 위 여백은 66px로 고정해줘.
(UI 이름: 스티키 헤더 / Shrinking sticky header)
```

## 04. 가로 스크롤 / Horizontal scroll (pinned)

- 언제: 세로로 스크롤하는데 한 구간이 멈춰 서고 그 안의 카드가 옆으로 흘러가는 효과예요. 기능 소개나 포트폴리오 쇼케이스에 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
세로로 스크롤하는 동안 특정 구간이 화면에 고정되고 그 안의 카드 줄이 가로로 흘러가는 가로 스크롤 섹션을 만들어줘. 바깥 섹션 높이를 화면 높이 + 가로 이동 거리로 잡고 안쪽은 position: sticky; top: 0으로 고정한 뒤, 섹션 진행률(0~1)에 맞춰 카드 줄을 translateX(-진행률 × 이동 거리)로 옮겨줘. 카드는 너비 150px, 간격 10px, 모서리 14px로 하고 아래 점 인디케이터로 위치를 보여줘. prefers-reduced-motion이면 일반 가로 스와이프 목록으로 바꿔줘.
(UI 이름: 가로 스크롤 / Horizontal scroll (pinned))
```

## 05. 스케일 인 / Scale in on scroll

- 언제: 스크롤로 화면 가운데에 다가올수록 이미지가 작게 시작해 꽉 차게 커지는 효과예요. 작품이나 제품 사진을 하나씩 보여줄 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
스크롤로 이미지가 화면 가운데로 올라올수록 작게 시작해 원래 크기로 커지는 스케일 인 효과를 만들어줘. 이미지 중심이 화면 아래 끝에서 가운데까지 오는 동안 진행률 0→1에 맞춰 scale 0.78→1, 모서리 28px→12px, opacity 0.35→1로 바꿔줘. 위치 계산은 변형되지 않는 부모 요소 기준으로 하고 requestAnimationFrame으로 transform만 바꿔 버벅이지 않게 해줘. prefers-reduced-motion이면 처음부터 원래 크기로 보여줘.
(UI 이름: 스케일 인 / Scale in on scroll)
```

## 06. 텍스트 리빌 / Text reveal on scroll

- 언제: 스크롤을 내릴수록 흐린 문장이 한 단어씩 진하게 켜지는 효과예요. 브랜드 메시지를 천천히 곱씹게 하고 싶을 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
긴 문장을 화면에 고정해 두고, 스크롤을 내릴수록 단어가 하나씩 진하게 켜지는 텍스트 리빌을 만들어줘. 단어를 span으로 나눠 기본 opacity 0.15로 두고, 섹션(높이 300vh, 안쪽 position: sticky) 진행률에 따라 앞 단어부터 opacity 1로 바꿔줘. 단어 하나가 켜지는 데 스크롤 한 칸 분량을 쓰고 그 사이는 선형으로 이어지게 해줘. 원문은 aria-label로 넣어 스크린리더가 한 번에 읽게 해줘.
(UI 이름: 텍스트 리빌 / Text reveal on scroll)
```

## 07. 스태거 / Stagger on scroll

- 언제: 스크롤로 들어온 요소들이 한꺼번에가 아니라 차례로 하나씩 나타나는 효과예요. 카드 그리드나 기능 목록에 리듬을 줄 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
스크롤로 타일 줄이 화면에 들어오면 줄 안의 타일이 왼쪽부터 차례로 나타나는 스크롤 스태거를 만들어줘. 줄 단위로 IntersectionObserver(threshold 0.2)를 걸고, 타일은 opacity 0→1, translateY 20px→0, scale 0.9→1을 500ms cubic-bezier(.2, .8, .2, 1)로 움직이되 90ms씩 늦게 시작해줘. 한 줄에서 지연은 최대 3칸까지만 쌓이게 하고, prefers-reduced-motion이면 바로 보이게 해줘.
(UI 이름: 스태거 / Stagger on scroll)
```

## 08. 진행 바 / Scroll progress bar

- 언제: 글을 얼마나 읽었는지 화면 위 얇은 막대가 차오르며 알려줘요. 블로그나 긴 문서에서 남은 분량을 보여줄 때 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
긴 글 상단에 읽은 만큼 차오르는 스크롤 진행 바를 만들어줘. 화면 맨 위에 높이 4px 바를 고정하고, 진행률 = scrollTop ÷ (scrollHeight − clientHeight)로 계산해 브랜드 메인 색 채움을 transform: scaleX(진행률)로 늘려줘. 오른쪽 아래에는 42%처럼 작은 퍼센트 칩을 띄우고, 글이 화면보다 짧으면 바를 숨겨줘. role="progressbar"와 aria-valuenow도 함께 갱신해줘.
(UI 이름: 진행 바 / Scroll progress bar)
```

## 09. 무한 스크롤 / Infinite scroll

- 언제: 목록 끝에 닿으면 다음 내용이 자동으로 이어 붙는 방식이에요. SNS 피드나 상품 목록처럼 끝없이 둘러보는 화면에 써요.
- 체험 방식: scroll

구현 프롬프트(이 기준대로 만들면 돼요):

```text
피드 목록 끝에 다다르면 다음 항목을 자동으로 불러오는 무한 스크롤을 만들어줘. 목록 맨 아래에 감시용 요소를 두고 IntersectionObserver(rootMargin "0px 0px 200px 0px")로 끝에서 200px 전에 다음 20개를 요청해줘. 불러오는 동안 하단에 16px 회전 스피너와 불러오는 중 문구를 보여주고 중복 요청은 막아줘. 더 없으면 모두 봤어요를 표시하고, 실패하면 다시 시도 버튼을 보여줘.
(UI 이름: 무한 스크롤 / Infinite scroll)
```
