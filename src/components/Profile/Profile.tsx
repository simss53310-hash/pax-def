import { useState, type HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export interface ProfileProps extends HTMLAttributes<HTMLSpanElement> {
  /** 한 장이면 1:1, 여러 장이면 그룹 채팅 프로필(최대 4장) */
  src?: string | string[];
  /** 대체 텍스트 */
  name: string;
  size?: "xsmall" | "small" | "medium" | "large" | "xlarge";
  online?: boolean;
}

function Img({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img className="pd-profile__img" src={src} alt="" onError={() => setFailed(true)} />
  ) : (
    <span className="pd-profile__fallback"><Icon name="person" size={20} /></span>
  );
}

/** 화면에서 사용자를 나타내는 원형 컴포넌트 */
export function Profile({ src, name, size = "medium", online, className, ...rest }: ProfileProps) {
  const list = Array.isArray(src) ? src.slice(0, 4) : null;
  const group = list && list.length > 1;
  return (
    <span className={cx("pd-profile", className)} data-size={size} data-group={group ? list.length : undefined} role="img" aria-label={name} {...rest}>
      {group ? list.map((s, i) => <Img key={i} src={s} />) : <Img src={list ? list[0] : (src as string | undefined)} />}
      {online && <span className="pd-profile__status" />}
    </span>
  );
}
