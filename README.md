# Pax Def

> LINE Design System for Messenger(LDSM)의 **Foundation · Components · UX Guidelines · Case Studies**를 React + Storybook으로 옮긴 디자인 시스템

📖 **문서:** https://simss53310-hash.github.io/pax-def/?path=/docs/getting-started-introduction--docs

## 무엇이 들어 있나

| 영역 | 내용 |
| --- | --- |
| **Foundations** | LINE Color Palette 실제 값(Green·Gray·Blue·Navy·Red), Rainbow Color 16계열, 투명도 규칙, pressed/disabled 자동 규칙, Semantic Colors(라이트/다크), 대비 기준, LDSM 타입 스케일, 16 마진·컬럼 그리드, 아이콘 규칙, Graphic·Character 원칙 |
| **Components (33)** | Box/Text/Capsule/Icon Button · FAB · Checkbox(Numbered)/Radio/Switch/Chips/Slider · Input/Search Bar · Profile/Badge/Card/List/List Header/Banner/Empty/Image Grid/Video Player · Tabs/Top/Bottom Navigation/Pagination · Spinner/Progress/Toast/Snackbar/Tooltip · Popup/Bottom Sheet · Icon · Graphic |
| **UX Guidelines** | Confirmation, Delete, Selection, Feedback, Modal, Navigation, Share — 인터랙티브 예시 포함 |
| **Case Studies** | 컴포넌트로 조합한 홈·채팅 목록·채팅방 화면 |

## 사용법

```bash
npm install github:simss53310-hash/pax-def
```

```tsx
import "pax-def/styles.css";
import { BoxButton, ButtonGroup } from "pax-def";

<ButtonGroup>
  <BoxButton buttonType="outline-gray">취소</BoxButton>
  <BoxButton buttonType="solid-red">삭제</BoxButton>
</ButtonGroup>
```

다크 모드: 상위 요소에 `data-theme="dark"`.

## 토큰 구조

```
src/tokens/
├─ primitive.css   # Tier 1: LINE Color Palette, 레이아웃, 반경, 폰트
├─ typography.css  # LDSM Type Scale (Heading/Title/Body)
└─ semantic.css    # Tier 2: Semantic Colors (light / dark)
src/components/<Name>/<Name>.css  # Tier 3: 컴포넌트 토큰
```

## 개발

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # storybook-static/
npm run build            # dist/
```

`main`에 push하면 GitHub Actions가 Storybook을 GitHub Pages에 배포합니다.

## 출처

수치와 가이드 원칙은 공개된 [LINE Design System](https://designsystem.line.me/LDSM/foundation/) 문서를 참고해 요약·재구성했습니다.
이 프로젝트는 LINE / LY Corporation과 관계없는 개인 학습 프로젝트입니다.

## License

Apache-2.0
