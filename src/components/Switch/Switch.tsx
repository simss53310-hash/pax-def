import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode;
  size?: "small" | "medium";
  /** 설정 리스트처럼 라벨을 왼쪽, 스위치를 오른쪽에 둘 때 start */
  labelPosition?: "start" | "end";
}

/** 특정 옵션을 켜고 끄는 컨트롤 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, size = "medium", labelPosition = "end", className, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx("pd-switch", className)} data-size={size} data-label-position={labelPosition} data-disabled={disabled || undefined}>
      <input ref={ref} type="checkbox" role="switch" className="pd-switch__input" disabled={disabled} {...rest} />
      <span className="pd-switch__track" aria-hidden />
      {label}
    </label>
  );
});
