import type { SVGProps } from "react";

/**
 * LDSM 아이콘 규칙
 * - 24×24 그리드, 사방 2px 패딩 안에 그림
 * - 굵은 선 + 둥근 모서리, 기본 stroke 1.3pt (권장 1.3 / 1.5 / 1.8)
 * - 크기만 바꿀 수 있고 은유(metaphor)·스타일은 바꾸지 않음
 */
const paths: Record<string, string> = {
  "chevron-right": "M9.5 6l6 6-6 6",
  "chevron-left": "M14.5 6l-6 6 6 6",
  "chevron-down": "M6 9.5l6 6 6-6",
  "arrow-down": "M12 4.5v15M6 13.5l6 6 6-6",
  "arrow-up": "M12 19.5v-15M6 10.5l6-6 6 6",
  close: "M5.5 5.5l13 13M18.5 5.5l-13 13",
  check: "M4.5 12.5l4.8 4.8L19.5 7",
  plus: "M12 4.5v15M4.5 12h15",
  search: "M10.8 17.6a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6zM15.8 15.8L20 20",
  settings:
    "M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19 13.4l1.5 1.2-1.8 3.1-1.8-.6a7 7 0 0 1-2.4 1.4L14.1 20.4h-3.6l-.4-1.9a7 7 0 0 1-2.4-1.4l-1.8.6L4 14.6l1.5-1.2a7 7 0 0 1 0-2.8L4 9.4l1.8-3.1 1.8.6a7 7 0 0 1 2.4-1.4l.4-1.9h3.6l.4 1.9a7 7 0 0 1 2.4 1.4l1.8-.6L20.5 9.4 19 10.6a7 7 0 0 1 0 2.8z",
  share: "M12 3.5v11M7.5 8L12 3.5 16.5 8M5 12.5v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6",
  trash: "M4.5 6.5h15M9.5 6.5V4.5h5v2M6.5 6.5l1 13h9l1-13M10 10.5v5.5M14 10.5v5.5",
  download: "M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M4.5 19.5h15",
  bell: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5h4",
  home: "M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z",
  chat: "M12 4.5c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.8 0-1.6-.1-2.3-.3L5.5 19.5l.8-3.6C4.5 14.7 3.5 13 3.5 11.3c0-3.8 3.8-6.8 8.5-6.8z",
  person: "M12 11.5a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6zM4.5 20.5c.6-3.8 3.7-6 7.5-6s6.9 2.2 7.5 6",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  info: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 11v5.5M12 7.8v.01",
  warning: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5v5.5M12 16.2v.01",
  image: "M5.5 4.5h13a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zM4.5 16l4.5-4.5 4 4 2.5-2.5 4 4M15 9.5h.01",
  heart: "M12 19.5s-7.5-4.5-7.5-10a4.3 4.3 0 0 1 7.5-2.8 4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10-7.5 10z",
  play: "M8 5.5v13l10.5-6.5z",
  video: "M4.5 6.5h10a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM15.5 10.5l5-3v9l-5-3",
  news: "M5.5 4.5h10v15h-10a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zM15.5 8.5h3a1 1 0 0 1 1 1v8a2 2 0 0 1-4 0M7.5 8.5h5M7.5 12h5M7.5 15.5h3",
  wallet: "M4.5 7.5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1zM4.5 7.5l11-3v3M15.5 13.5h.01",
  edit: "M14.5 5.5l4 4L9 19H5v-4zM12.5 7.5l4 4",
};

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name" | "stroke"> {
  name: IconName;
  size?: number;
  /** 권장 굵기: 1.3(기본) / 1.5 / 1.8. 24px 기준이며 크기에 비례해 조정됩니다. */
  stroke?: 1.3 | 1.5 | 1.8;
  /** 의미 있는 아이콘이면 라벨 지정, 장식이면 생략 */
  label?: string;
}

export function Icon({ name, size = 24, stroke = 1.5, label, ...rest }: IconProps) {
  const filled = name === "play";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={name === "more" ? 3 : stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}
