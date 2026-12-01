import type { ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "../Icon/Icon";

export interface TopNavigationProps {
  title?: ReactNode;
  /**
   * back: 일반 화면(normal view) — < 버튼
   * close: 모달 화면(modal view) — X 버튼
   * none: 최상위 탭 화면
   */
  dismiss?: "back" | "close" | "none";
  onDismiss?: () => void;
  /** 오른쪽 주요 액션 (아이콘 버튼 또는 텍스트 버튼) */
  actions?: ReactNode;
  /** start: 큰 제목을 왼쪽 정렬(메인 탭) */
  align?: "center" | "start";
  tone?: "default" | "navy";
}

/** 현재 화면의 제목과 주요 액션 버튼을 보여주는 상단 내비게이션 */
export function TopNavigation({ title, dismiss = "back", onDismiss, actions, align = "center", tone = "default" }: TopNavigationProps) {
  return (
    <header className="pd-top-nav" data-align={align} data-tone={tone}>
      <div className="pd-top-nav__side" data-side="start">
        {dismiss !== "none" && (
          <IconButton aria-label={dismiss === "back" ? "뒤로 가기" : "닫기"} icon={<Icon name={dismiss === "back" ? "chevron-left" : "close"} />} onClick={onDismiss} />
        )}
      </div>
      {title && <h1 className="pd-top-nav__title">{title}</h1>}
      <div className="pd-top-nav__side" data-side="end">{actions}</div>
    </header>
  );
}
