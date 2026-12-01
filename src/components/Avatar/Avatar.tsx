import { useState, type HTMLAttributes } from "react";
import { cx } from "../../utils/cx";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  /** 이미지 대체 텍스트 및 이니셜 생성용 이름 */
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** squircle: 둥근 사각형(프로필), circle: 원형 */
  shape?: "squircle" | "circle";
  /** 온라인 상태 표시 */
  online?: boolean;
}

export function Avatar({ src, name, size = "md", shape = "squircle", online, className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <span className={cx("fd-avatar", className)} data-size={size} data-shape={shape} role="img" aria-label={name} {...rest}>
      {src && !failed ? <img className="fd-avatar__img" src={src} alt="" onError={() => setFailed(true)} /> : initial}
      {online && <span className="fd-avatar__status" />}
    </span>
  );
}
