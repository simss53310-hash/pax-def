export interface PaginationProps {
  total: number;
  current: number;
  onChange?: (index: number) => void;
  /** dots: 점 / count: "2/5" 숫자 */
  type?: "dots" | "count";
  /** 이미지 위에 올릴 때 */
  onImage?: boolean;
}

/** 페이지 이동 또는 현재 위치를 보여주는 컨트롤 */
export function Pagination({ total, current, onChange, type = "dots", onImage }: PaginationProps) {
  if (type === "count") return <span className="pd-pagination__count" aria-live="polite">{current + 1}/{total}</span>;
  return (
    <div className="pd-pagination" data-on-image={onImage || undefined} role="tablist" aria-label="페이지">
      {Array.from({ length: total }, (_, i) => (
        <button key={i} type="button" role="tab" className="pd-pagination__dot" aria-current={i === current} aria-selected={i === current}
          aria-label={`${i + 1}페이지`} onClick={() => onChange?.(i)} />
      ))}
    </div>
  );
}
