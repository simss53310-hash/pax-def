import { useEffect, type ReactNode } from "react";
import { TextButton } from "../TextButton/TextButton";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "../Icon/Icon";

export interface SnackbarProps {
  /** 1줄 */
  title?: ReactNode;
  /** 최대 2줄 */
  description?: ReactNode;
  /** 이미지·프로필·아이콘 (기능 없음) */
  image?: string;
  imageShape?: "square" | "circle";
  /** 오른쪽 텍스트 액션. Bottom 타입에는 닫기(X)를 액션으로 두지 않습니다. */
  action?: { label: string; onClick: () => void };
  /**
   * bottom: 기본. 화면의 부차적인 결과 피드백
   * top: 채팅방처럼 하단에 주요 기능이 있을 때 (닫기 버튼 제공)
   */
  position?: "bottom" | "top";
  onClose?: () => void;
  /** ms 후 자동으로 onClose 호출. 기본 4000 */
  duration?: number;
}

/** 앱이 실행한 작업의 결과를 알려주는 스낵바 */
export function Snackbar({ title, description, image, imageShape = "square", action, position = "bottom", onClose, duration = 4000 }: SnackbarProps) {
  useEffect(() => {
    if (!onClose || !duration) return;
    const t = window.setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);
  return (
    <div className="pd-snackbar" data-position={position} role="status" aria-live="polite">
      {image && <img className="pd-snackbar__media" data-round={imageShape === "circle" || undefined} src={image} alt="" />}
      <div className="pd-snackbar__text">
        {title && <span className="pd-snackbar__title">{title}</span>}
        {description && <span className="pd-snackbar__desc">{description}</span>}
      </div>
      {action && position === "bottom" && <TextButton size="small" onClick={action.onClick}>{action.label}</TextButton>}
      {position === "top" && onClose && <IconButton size="small" aria-label="닫기" icon={<Icon name="close" size={18} />} onClick={onClose} />}
    </div>
  );
}

/** 화면 위/아래에 고정해 띄우는 영역 */
export function SnackbarRegion({ position = "bottom", children }: { position?: "bottom" | "top"; children: ReactNode }) {
  return <div className="pd-snackbar-region" data-position={position}>{children}</div>;
}
