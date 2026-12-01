import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import { Spinner } from "../Spinner/Spinner";

export interface ToastOptions {
  message?: ReactNode;
  icon?: IconName;
  /** 스피너와 결합 — 시스템 변화 전 로딩 표시. hide() 전까지 유지 */
  loading?: boolean;
  /** column: 아이콘 위 / 텍스트 아래 */
  layout?: "row" | "column";
  position?: "center" | "bottom";
  /** ms. 기본 2000 (이후 0.5초 페이드아웃) */
  duration?: number;
}

/** 단독 렌더링용 Toast 표시 컴포넌트 */
export function Toast({ message, icon, loading, layout = icon || loading ? "column" : "row", leaving }: ToastOptions & { leaving?: boolean }) {
  return (
    <div className="pd-toast" data-layout={layout} data-leaving={leaving || undefined} role="status" aria-live="polite">
      {loading ? <Spinner tone="white" size={28} /> : icon && <Icon name={icon} size={28} />}
      {message && <span>{message}</span>}
    </div>
  );
}

interface Ctx { show: (o: ToastOptions) => void; hide: () => void }
const ToastContext = createContext<Ctx | null>(null);

/**
 * 시스템 상태 변화에 대한 피드백. 사용자 작업을 방해하지 않고 저절로 사라집니다.
 * 한 번에 하나만 표시하며, 추가 확인이 필요한 경우에는 쓰지 않습니다.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(ToastOptions & { id: number; leaving?: boolean }) | null>(null);
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const hide = useCallback(() => {
    clear();
    setToast((t) => (t ? { ...t, leaving: true } : t));
    timers.current.push(window.setTimeout(() => setToast(null), 500));
  }, []);
  const show = useCallback((o: ToastOptions) => {
    clear();
    setToast({ ...o, id: Date.now() }); // 항상 하나만
    if (!o.loading) timers.current.push(window.setTimeout(hide, o.duration ?? 2000));
  }, [hide]);
  useEffect(() => clear, []);
  return (
    <ToastContext.Provider value={{ show, hide }}>
      {children}
      {toast && (
        <div className="pd-toast-region" data-position={toast.position ?? "center"}>
          <Toast key={toast.id} {...toast} />
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast는 <ToastProvider> 안에서 사용하세요.");
  return ctx;
}
