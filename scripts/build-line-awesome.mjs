// Line Awesome(Icons8, MIT) SVG → TypeScript 데이터 생성기
// 사용법: node scripts/build-line-awesome.mjs <line-awesome 패키지 경로>
//   예) npm pack line-awesome@1.3.0 → 압축 해제한 package 폴더 경로
// 브랜드 로고(상표)는 제외합니다.
import fs from "node:fs";
import path from "node:path";

const pkg = process.argv[2];
if (!pkg) { console.error("line-awesome 패키지 경로를 인자로 주세요."); process.exit(1); }
const svgDir = path.join(pkg, "svg");
// 브랜드 로고 판별: Line Awesome 1.x에서 일반 아이콘은 '-solid' 이거나 '-solid' 짝이 있는 regular입니다.
// 짝이 없는 이름(500px, slack, cc-visa …)은 모두 브랜드 로고이므로 제외합니다.
const files = fs.readdirSync(svgDir).filter((f) => f.endsWith(".svg")).map((f) => f.replace(/.svg$/, ""));
const fileSet = new Set(files);
const brands = new Set(files.filter((n) => !n.endsWith("-solid") && !fileSet.has(n + "-solid")));

const round = (d) => d.replace(/-?\d+\.\d+/g, (x) => String(+(+x).toFixed(1))).replace(/\s+/g, " ").trim();
const icons = {};
for (const file of fs.readdirSync(svgDir).sort()) {
  const name = file.replace(/\.svg$/, "");
  if (brands.has(name)) continue;
  const svg = fs.readFileSync(path.join(svgDir, file), "utf8");
  if (!svg.includes('viewBox="0 0 32 32"')) continue;
  const d = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => round(m[1])).join(" ");
  if (d) icons[name] = d;
}


const header = "/* 자동 생성 파일 — scripts/build-line-awesome.mjs. Line Awesome by Icons8 (MIT), 브랜드 로고 제외. 직접 수정하지 마세요. */\n";
fs.writeFileSync("src/icons/line-awesome-data.ts",
  header + "export const lineAwesome: Record<string, string> = " + JSON.stringify(icons) + ";\n");
console.log(`icons: ${Object.keys(icons).length}, brands excluded: ${brands.size}`);
