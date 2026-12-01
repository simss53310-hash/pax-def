/**
 * LDSM "Auto Code for Highlighted color" 규칙으로 pressed 색상을 계산합니다.
 * RGB → HSV 변환 후 Value(명도)를 조정:
 *  - V ≤ 32%        → V + 45%
 *  - 33% ≤ V ≤ 86%  → V − 20%
 *  - V ≥ 87%        → V − 35%
 * LINE White가 포함된 색에는 적용하지 않습니다.
 */
export function pressedColor(hex: string): string {
  const m = hex.replace("#", "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) throw new Error(`Invalid hex color: ${hex}`);
  const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16));
  const max = Math.max(r, g, b);
  const v = Math.round((max / 255) * 100);
  const nextV = v <= 32 ? v + 45 : v <= 86 ? v - 20 : v - 35;
  const target = Math.min(100, Math.max(0, nextV)) / 100 * 255;
  const scale = max === 0 ? 0 : target / max;
  const ch = (c: number) => Math.round(max === 0 ? target : c * scale).toString(16).padStart(2, "0");
  return `#${ch(r)}${ch(g)}${ch(b)}`.toUpperCase();
}
