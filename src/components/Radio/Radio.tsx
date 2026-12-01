import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
}

/** 하나만 선택해야 할 때 쓰는 라디오 버튼 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, className, disabled, ...rest }, ref) {
  return (
    <label className={cx("pd-radio", className)} data-disabled={disabled || undefined}>
      <input ref={ref} type="radio" className="pd-radio__input" disabled={disabled} {...rest} />
      <span className="pd-radio__dot" aria-hidden />
      {label}
    </label>
  );
});

export interface RadioGroupProps {
  legend?: ReactNode;
  name?: string;
  options: Array<{ value: string; label: ReactNode; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export function RadioGroup({ legend, name, options, value, defaultValue, onChange }: RadioGroupProps) {
  const auto = useId();
  return (
    <fieldset className="pd-radio-group">
      {legend && <legend>{legend}</legend>}
      {options.map((o) => (
        <Radio
          key={o.value}
          name={name ?? auto}
          value={o.value}
          label={o.label}
          disabled={o.disabled}
          checked={value !== undefined ? value === o.value : undefined}
          defaultChecked={defaultValue !== undefined ? defaultValue === o.value : undefined}
          onChange={() => onChange?.(o.value)}
        />
      ))}
    </fieldset>
  );
}
