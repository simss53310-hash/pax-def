export interface ProgressProps {
  /** 0~100. 생략하면 indeterminate */
  value?: number;
  label?: string;
  showValue?: boolean;
  type?: "linear" | "circular";
  size?: number;
}

/** 진행 중인 작업의 상태를 알려주는 인디케이터 (업로드·다운로드 등) */
export function Progress({ value, label, showValue, type = "linear", size = 40 }: ProgressProps) {
  const v = value === undefined ? undefined : Math.max(0, Math.min(100, value));
  const aria = { role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": v, "aria-label": label ?? "진행률" } as const;
  if (type === "circular") {
    const r = 18, c = 2 * Math.PI * r;
    return (
      <span className="pd-progress-circle" {...aria}>
        <svg width={size} height={size} viewBox="0 0 44 44" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="22" cy="22" r={r} fill="none" stroke="var(--pd-color-tertiary-background)" strokeWidth="4" />
          <circle cx="22" cy="22" r={r} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - (v ?? 25) / 100)} />
        </svg>
        {showValue && v !== undefined && <span className="pd-progress-circle__label">{Math.round(v)}</span>}
      </span>
    );
  }
  return (
    <div className="pd-progress" data-indeterminate={v === undefined || undefined}>
      {(label || showValue) && <div style={{ display: "flex", justifyContent: "space-between" }}><span>{label}</span>{showValue && v !== undefined && <span>{Math.round(v)}%</span>}</div>}
      <div className="pd-progress__track" {...aria}><div className="pd-progress__bar" style={{ width: `${v ?? 40}%` }} /></div>
    </div>
  );
}
