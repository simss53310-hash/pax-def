import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";

export interface BannerProps {
  title: ReactNode;
  description?: ReactNode;
  thumbnail?: string;
  /** image 톤일 때 배경 이미지 */
  backgroundImage?: string;
  tone?: "gray" | "primary" | "navy" | "image";
  href?: string;
  /** 지정하면 오른쪽 위에 닫기 버튼 */
  onClose?: () => void;
}

/**
 * 이벤트·프로모션·공지를 강조하는 배너.
 * 채팅 목록 위에 둘 때는 채팅방·배지보다 눈에 띄지 않게 하고 닫기 버튼을 제공합니다.
 */
export function Banner({ title, description, thumbnail, backgroundImage, tone = "gray", href, onClose }: BannerProps) {
  const content = (
    <>
      {thumbnail && <img className="pd-banner__thumb" src={thumbnail} alt="" />}
      <span className="pd-banner__text">
        <span className="pd-banner__title">{title}</span>
        {description && <span className="pd-banner__desc">{description}</span>}
      </span>
    </>
  );
  const style = tone === "image" && backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined;
  return (
    <div className="pd-banner-wrap" data-tone={tone}>
      {href ? <a className="pd-banner" data-tone={tone} href={href} style={style}>{content}</a>
        : <div className="pd-banner" data-tone={tone} style={style}>{content}</div>}
      {onClose && (
        <button type="button" className="pd-banner__close" aria-label="배너 닫기" onClick={onClose}>
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}
