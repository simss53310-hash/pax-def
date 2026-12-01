import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode;
  size?: "sm" | "md";
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, size = "md", className, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx("fd-switch", className)} data-size={size} data-disabled={disabled || undefined}>
      <input ref={ref} type="checkbox" role="switch" className="fd-switch__input" disabled={disabled} {...rest} />
      <span className="fd-switch__track" aria-hidden />
      {label}
    </label>
  );
});
