import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";
import { TextButton } from "../TextButton/TextButton";

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** 포커스 시 오른쪽에 취소 버튼 노출 */
  cancelable?: boolean;
  onCancel?: () => void;
  /** navy: 네이비 헤더 위에서 쓰는 검색바 (LINE Navy 800) */
  tone?: "default" | "navy";
}

/** 앱이 제공하는 정보를 빠르게 찾는 검색바 */
export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { cancelable, onCancel, tone = "default", className, placeholder = "검색", onFocus, ...rest },
  ref,
) {
  const [focused, setFocused] = useState(false);
  return (
    <div className={cx("pd-search-bar", className)} data-tone={tone} role="search">
      <div className="pd-search-bar__field">
        <Icon name="search" size={18} />
        <input ref={ref} type="search" className="pd-search-bar__control" placeholder={placeholder} aria-label={placeholder}
          onFocus={(e) => { setFocused(true); onFocus?.(e); }} {...rest} />
      </div>
      {cancelable && focused && (
        <TextButton onClick={() => { setFocused(false); onCancel?.(); }}>취소</TextButton>
      )}
    </div>
  );
});
