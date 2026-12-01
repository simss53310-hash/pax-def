import type { CSSProperties, ReactNode } from "react";
import { Icon } from "../Icon/Icon";

export interface ImageGridItem {
  src: string;
  alt?: string;
  /** 동영상이면 길이 표시 ("0:32") + 재생 아이콘 */
  duration?: string;
  /** 정보 아이콘 영역 (오른쪽 위) */
  icon?: ReactNode;
}

export interface ImageGridProps {
  items: ImageGridItem[];
  /**
   * Basic: "1" | "2" | "3" (column), "medium-small", "small-medium"
   * Multiple(그리드 병합): "multiple-1" (큰 이미지 왼쪽), "multiple-2" (큰 이미지 오른쪽)
   */
  layout?: "1" | "2" | "3" | "medium-small" | "small-medium" | "multiple-1" | "multiple-2";
  ratio?: "square" | "rectangular";
  /** 표시 개수를 넘는 이미지는 마지막 칸에 +N 으로 표시 */
  maxItems?: number;
  /** medium-small 등 고정 높이 행의 높이 */
  rowHeight?: number;
  onItemClick?: (index: number) => void;
  "aria-label"?: string;
}

/** 이미지를 목록 형태로 정렬하는 그리드. 이미지 아래에 텍스트를 넣지 않습니다(텍스트가 필요하면 Card). */
export function ImageGrid({ items, layout = "3", ratio = "square", maxItems, rowHeight, onItemClick, ...rest }: ImageGridProps) {
  const cap = maxItems ?? (layout.startsWith("multiple") ? 5 : layout === "medium-small" || layout === "small-medium" ? 2 : items.length);
  const shown = items.slice(0, cap);
  const extra = items.length - shown.length;
  return (
    <div className="pd-image-grid" data-layout={layout} data-ratio={ratio} role="list" style={rowHeight ? ({ "--pd-ig-row": `${rowHeight}px` } as CSSProperties) : undefined} {...rest}>
      {shown.map((it, i) => (
        <button key={i} type="button" role="listitem" className="pd-image-grid__cell" aria-label={it.alt ?? `이미지 ${i + 1}`} onClick={() => onItemClick?.(i)}>
          <img className="pd-image-grid__img" src={it.src} alt="" loading="lazy" />
          {it.duration && <span className="pd-image-grid__badge" data-pos="bottom-right"><Icon name="play" size={10} />{it.duration}</span>}
          {it.icon && <span className="pd-image-grid__badge" data-pos="top-right">{it.icon}</span>}
          {extra > 0 && i === shown.length - 1 && <span className="pd-image-grid__more">+{extra}</span>}
        </button>
      ))}
    </div>
  );
}
