import type { ReactElement, SVGProps } from "react";

/**
 * 오브젝트 그래픽 — 팝업·Empty·배너 등에서 개념을 단순하게 표현하는 일러스트.
 * LDSM Graphic 가이드의 카테고리 구성을 따르되, 도형은 Pax Def에서 새로 그린 것입니다.
 * 원칙: 단순한 도형 조합, Rainbow Color 사용(투명도 조정 없음), 조각을 분해·조합해 새 그래픽을 만들 수 있게 구성.
 */
const c = (hue: string, step: string) => `var(--pd-rainbow-${hue}-${step})`;

const graphics: Record<string, { category: string; label: string; draw: ReactElement }> = {
  coin: { category: "Finance", label: "코인", draw: (<>
    <ellipse cx="32" cy="44" rx="20" ry="7" fill={c("amber", "800")} /><rect x="12" y="30" width="40" height="14" fill={c("amber", "800")} />
    <ellipse cx="32" cy="30" rx="20" ry="7" fill={c("amber", "600")} /><ellipse cx="32" cy="30" rx="12" ry="3.5" fill={c("amber", "400")} />
    <circle cx="44" cy="16" r="9" fill={c("amber", "600")} /><path d="M44 11v10M41 14h6" stroke={c("amber", "900")} strokeWidth="2" strokeLinecap="round" /></>) },
  wallet: { category: "Finance", label: "지갑", draw: (<>
    <rect x="10" y="18" width="40" height="30" rx="6" fill={c("light-green", "600")} /><path d="M14 18l24-8 4 8z" fill={c("light-green", "400")} />
    <rect x="38" y="28" width="16" height="10" rx="3" fill={c("light-green", "800")} /><circle cx="44" cy="33" r="2.2" fill={c("amber", "600")} /></>) },
  idcard: { category: "ID & Certification", label: "신분증", draw: (<>
    <rect x="8" y="16" width="48" height="32" rx="5" fill={c("sky-blue", "500")} /><circle cx="22" cy="30" r="6" fill={c("sky-blue", "300")} />
    <path d="M14 42c1.5-5 5-7 8-7s6.5 2 8 7z" fill={c("sky-blue", "300")} /><rect x="34" y="26" width="16" height="3" rx="1.5" fill="#fff" />
    <rect x="34" y="33" width="11" height="3" rx="1.5" fill={c("sky-blue", "300")} /></>) },
  shield: { category: "ID & Certification", label: "인증", draw: (<>
    <path d="M32 8l20 7v14c0 13-9 22-20 27C21 51 12 42 12 29V15z" fill={c("lime", "600")} />
    <path d="M23 31l6 6 12-13" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>) },
  phone: { category: "IT & Devices", label: "스마트폰", draw: (<>
    <rect x="18" y="6" width="28" height="52" rx="6" fill={c("navy", "800")} /><rect x="21" y="12" width="22" height="38" rx="2" fill={c("cyan", "400")} />
    <rect x="25" y="18" width="14" height="10" rx="2" fill="#fff" /><circle cx="32" cy="54" r="1.8" fill={c("navy", "500")} /></>) },
  bag: { category: "E-commerce", label: "쇼핑백", draw: (<>
    <path d="M24 22v-4a8 8 0 0 1 16 0v4" stroke={c("magenta", "700")} strokeWidth="3" fill="none" />
    <path d="M12 22h40l-3 32H15z" fill={c("magenta", "500")} /><path d="M12 22h40l-1 8H13z" fill={c("magenta", "600")} /></>) },
  burger: { category: "Food", label: "음식", draw: (<>
    <path d="M12 30a20 14 0 0 1 40 0z" fill={c("amber", "700")} /><rect x="10" y="32" width="44" height="5" rx="2.5" fill={c("lime", "500")} />
    <rect x="12" y="38" width="40" height="6" rx="3" fill={c("orange", "800")} /><path d="M12 46h40v2a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill={c("amber", "700")} /></>) },
  pill: { category: "Medical", label: "의료", draw: (<>
    <rect x="14" y="14" width="36" height="36" rx="8" fill={c("red", "600")} /><path d="M32 22v20M22 32h20" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>) },
  bus: { category: "Transport", label: "교통", draw: (<>
    <rect x="12" y="10" width="40" height="40" rx="8" fill={c("light-blue", "600")} /><rect x="16" y="16" width="32" height="14" rx="3" fill={c("light-blue", "300")} />
    <circle cx="21" cy="40" r="3" fill="#fff" /><circle cx="43" cy="40" r="3" fill="#fff" /><rect x="16" y="50" width="6" height="6" rx="2" fill={c("navy", "800")} /><rect x="42" y="50" width="6" height="6" rx="2" fill={c("navy", "800")} /></>) },
  pin: { category: "Transport", label: "위치", draw: (<>
    <ellipse cx="32" cy="54" rx="12" ry="3.5" fill={c("navy", "400")} /><path d="M32 8a15 15 0 0 1 15 15c0 11-15 29-15 29S17 34 17 23A15 15 0 0 1 32 8z" fill={c("red", "600")} />
    <circle cx="32" cy="23" r="6" fill="#fff" /></>) },
  hand: { category: "Hands & Gesture", label: "탭", draw: (<>
    <circle cx="28" cy="14" r="8" fill="none" stroke={c("sky-blue", "400")} strokeWidth="2.5" />
    <path d="M25 14a3 3 0 0 1 6 0v16l9 2a5 5 0 0 1 4 6l-2 12a6 6 0 0 1-6 5H27a6 6 0 0 1-5-3l-6-10a3 3 0 0 1 5-3l4 4z" fill={c("amber", "500")} /></>) },
  plane: { category: "Travel", label: "여행", draw: (<>
    <path d="M8 34l48-20-14 40-8-14z" fill={c("indigo", "500")} /><path d="M34 40l22-26-28 18z" fill={c("indigo", "700")} /></>) },
  ball: { category: "Sports", label: "스포츠", draw: (<>
    <circle cx="32" cy="32" r="22" fill={c("orange", "600")} /><path d="M10 32h44M32 10v44M16 16c8 8 8 24 0 32M48 16c-8 8-8 24 0 32" stroke={c("orange", "900")} strokeWidth="2" fill="none" /></>) },
  gift: { category: "Anniversary", label: "기념일", draw: (<>
    <rect x="12" y="26" width="40" height="28" rx="4" fill={c("deep-purple", "500")} /><rect x="10" y="20" width="44" height="9" rx="3" fill={c("deep-purple", "600")} />
    <rect x="29" y="20" width="6" height="34" fill={c("amber", "600")} /><path d="M32 20c-4-8-14-8-12-2 1 3 8 2 12 2zM32 20c4-8 14-8 12-2-1 3-8 2-12 2z" fill={c("amber", "600")} /></>) },
};

export type GraphicName = keyof typeof graphics;
export const graphicList = Object.entries(graphics).map(([name, g]) => ({ name: name as GraphicName, category: g.category, label: g.label }));

export interface GraphicProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: GraphicName;
  size?: number;
  /** 의미 전달용이면 지정, 장식이면 생략 */
  title?: string;
}

export function Graphic({ name, size = 64, title, ...rest }: GraphicProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} {...rest}>
      {graphics[name].draw}
    </svg>
  );
}
