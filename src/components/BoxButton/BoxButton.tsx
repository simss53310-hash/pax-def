import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export type BoxButtonType = "solid-primary" | "solid-red" | "outline-primary" | "outline-gray" | "outline-red";

export interface BoxButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /**
   * 버튼 타입
   * - `solid-primary`: 기본 주요 액션 (화면당 1개)
   * - `solid-red`: 삭제 등 파괴적 액션 (단독 사용 가능)
   * - `outline-primary` / `outline-gray`: 낮은 우선순위 액션
   * - `outline-red`: 단독 사용 불가 — on/off 상태의 off 표현에만 사용
   */
  buttonType?: BoxButtonType;
  size?: "xsmall" | "small" | "medium" | "large" | "xlarge";
  fullWidth?: boolean;
  /** 진행 상태를 버튼 안에 표시 (다운로드, 저장 등) */
  loading?: boolean;
  icon?: ReactNode;
  htmlType?: "button" | "submit" | "reset";
}

/** LDSM Box Button — 화면의 중요한 액션을 실행하는 가장 일반적인 버튼 */
export const BoxButton = forwardRef<HTMLButtonElement, BoxButtonProps>(function BoxButton(
  { buttonType = "solid-primary", size = "large", fullWidth, loading, icon, htmlType = "button", className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={htmlType}
      className={cx("pd-box-button", className)}
      data-type={buttonType}
      data-size={size}
      data-full-width={fullWidth || undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="pd-spinner-ring" aria-hidden /> : icon}
      {children}
    </button>
  );
});

export interface ButtonGroupProps {
  /** horizontal: primary를 오른쪽에 / vertical: primary를 위에 */
  direction?: "horizontal" | "vertical";
  /** 스크롤과 무관하게 화면 하단에 고정 */
  sticky?: boolean;
  children: ReactNode;
}

export function ButtonGroup({ direction = "horizontal", sticky, children }: ButtonGroupProps) {
  const group = <div className="pd-button-group" data-direction={direction}>{children}</div>;
  return sticky ? <div className="pd-sticky-bottom">{group}</div> : group;
}
