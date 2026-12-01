import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "../Icon/Icon";
import { Profile } from "../Profile/Profile";

export interface VideoPlayerProps {
  src: string;
  poster?: string;
  /**
   * fullscreen: 화면 전체를 채움 (채팅방 사진·동영상 뷰어)
   * module: 화면 일부에 배치 (LINE VOOM 피드 등)
   */
  type?: "fullscreen" | "module";
  /** module 배치: full-width(좌우 마진 없음) / card(좌우 마진 16) */
  layout?: "full-width" | "card";
  /** 제목 영역 — 게시자 등 */
  title?: ReactNode;
  avatar?: string;
  /** 오른쪽 버튼 영역 */
  actions?: ReactNode;
  /** 지정하면 닫기 버튼 노출 */
  onClose?: () => void;
  /** 비디오 트랙 표시 여부 */
  showTrack?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
}

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

/** 동영상 재생을 제어하는 비디오 플레이어. 화면 아무 곳이나 탭하면 컨트롤을 숨기거나 보여줍니다. */
export function VideoPlayer({ src, poster, type = "module", layout = "full-width", title, avatar, actions, onClose, showTrack = true, autoPlay, muted = true }: VideoPlayerProps) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // 재생 중 3초간 조작이 없으면 컨트롤 숨김
  useEffect(() => {
    if (!playing || hidden) return;
    const t = window.setTimeout(() => setHidden(true), 3000);
    return () => clearTimeout(t);
  }, [playing, hidden, time]);

  const toggle = () => { const v = video.current; if (!v) return; if (v.paused) void v.play(); else v.pause(); };
  const toggleFull = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void root.current?.requestFullscreen?.(); };
  const stop = (e: { stopPropagation: () => void }) => e.stopPropagation();

  return (
    <div ref={root} className="pd-video" data-type={type} data-layout={layout} data-hidden={hidden || undefined} onClick={() => setHidden((h) => !h)}>
      <video ref={video} className="pd-video__media" src={src} poster={poster} playsInline muted={muted} autoPlay={autoPlay}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)} />
      <div className="pd-video__controls" aria-hidden={hidden || undefined}>
        <div className="pd-video__top" onClick={stop}>
          {onClose && <IconButton aria-label="닫기" icon={<Icon name="close" />} onClick={onClose} tabIndex={hidden ? -1 : 0} />}
          <div className="pd-video__title" style={{ paddingLeft: onClose ? 0 : 8 }}>
            {avatar && <Profile name="" src={avatar} size="xsmall" />}
            {title && <span>{title}</span>}
          </div>
          {actions}
        </div>
        <div className="pd-video__center">
          <button type="button" className="pd-video__play" aria-label={playing ? "일시정지" : "재생"} tabIndex={hidden ? -1 : 0} onClick={(e) => { stop(e); toggle(); }}>
            {playing ? <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg> : <Icon name="play" size={26} />}
          </button>
        </div>
        <div className="pd-video__bottom" onClick={stop}>
          {showTrack && (
            <>
              <span>{fmt(time)}</span>
              <input type="range" className="pd-video__track" aria-label="재생 위치" min={0} max={dur || 0} step={0.1} value={time} tabIndex={hidden ? -1 : 0}
                style={{ "--p": `${dur ? (time / dur) * 100 : 0}%` } as CSSProperties}
                onChange={(e) => { const v = video.current; if (v) v.currentTime = Number(e.target.value); setTime(Number(e.target.value)); }} />
              <span>{fmt(dur)}</span>
            </>
          )}
          {!showTrack && <span style={{ flex: 1 }} />}
          <IconButton size="small" aria-label={full ? "전체 화면 종료" : "전체 화면"} tabIndex={hidden ? -1 : 0} onClick={toggleFull}
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              {full ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
            </svg>} />
        </div>
      </div>
    </div>
  );
}
