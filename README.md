# Pax Def

> LINE Design System의 원칙에서 영감을 받은 **3단계 토큰 + React** 디자인 시스템

📖 **문서(Storybook):** `https://<YOUR_GITHUB_ID>.github.io/pax-def/?path=/docs/getting-started-introduction--docs`

## 특징

- **3단계 토큰** — Primitive → Semantic → Component. CSS 변수 하나로 커스터마이즈
- **다크 모드** — `data-theme="dark"` 한 줄
- **접근성** — 키보드 탐색, `:focus-visible` 포커스 링, ARIA 속성 기본 제공
- **의존성 없음** — React 외 런타임 의존성 0

## 컴포넌트

Button · Input · Badge · Checkbox · Switch · Tabs · Avatar · Card · Alert · Dialog

## 사용법

```bash
npm install github:<YOUR_GITHUB_ID>/pax-def
```

```tsx
import "pax-def/styles.css";
import { Button } from "pax-def";

<Button variant="primary">확인</Button>
```

## 개발

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # storybook-static/
npm run build            # dist/ (라이브러리)
```

## GitHub Pages 배포

1. 이 저장소를 GitHub에 push 합니다.
2. **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.
3. `main` 브랜치에 push 할 때마다 `.github/workflows/deploy-storybook.yml` 이 Storybook을 빌드해 배포합니다.

## 구조

```
src/
├─ tokens/
│  ├─ primitive.css   # Tier 1: 팔레트, 간격, 반경, 폰트
│  └─ semantic.css    # Tier 2: 의도 + 다크 모드
├─ components/<Name>/ # Tier 3: 컴포넌트 토큰 + TSX + 스토리
├─ docs/              # Getting Started / Foundations MDX
└─ index.ts
```

## 참고

- [LINE Design System](https://designsystem.line.me/)
- [LINE Engineering — LINE Design System 소개](https://engineering.linecorp.com/ko/blog/line-design-system)
- [line/abc-def](https://github.com/line/abc-def)

이 프로젝트는 LINE / LY Corporation과 무관한 개인 프로젝트입니다.

## License

Apache-2.0
