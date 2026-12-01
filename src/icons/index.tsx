import type { SVGProps } from "react";
import { lineAwesome } from "./line-awesome-data";

/**
 * Line Awesome 그래픽 아이콘 (1,111개, 브랜드 로고 제외) — Icons8, MIT License.
 * Foundations › Graphic 라이브러리. 번들이 크므로 메인 패키지와 분리: `import { LineIcon } from "pax-def/icons"`.
 * 이름은 Line Awesome 원본 그대로입니다 (예: "bell", "bell-solid", "shopping-cart-solid").
 */
export const lineIconNames = Object.keys(lineAwesome).sort();

export interface LineIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: string;
  size?: number;
  label?: string;
}

export function LineIcon({ name, size = 24, label, ...rest }: LineIconProps) {
  const d = lineAwesome[name];
  if (!d) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor"
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} {...rest}>
      <path d={d} />
    </svg>
  );
}

export { lineAwesome };
