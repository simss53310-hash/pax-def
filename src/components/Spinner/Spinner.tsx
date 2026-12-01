export interface SpinnerProps {
  size?: number;
  tone?: "gray" | "white" | "primary";
  label?: string;
}

/** 진행 상태를 알 수 없을 때 쓰는 일반 로딩 애니메이션 */
export function Spinner({ size = 28, tone = "gray", label = "불러오는 중" }: SpinnerProps) {
  return (
    <span className="pd-spinner" data-tone={tone} role="status" aria-label={label} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="11" y="2" width="2" height="6" rx="1" opacity={0.25 + (i / 8) * 0.75} transform={`rotate(${i * 45} 12 12)`} />
        ))}
      </svg>
    </span>
  );
}
