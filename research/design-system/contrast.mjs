// WCAG 2.1 contrast check for the proposed Nacencomm palette.
// Run: node research/design-system/contrast.mjs
const lum = (hex) => {
  const c = hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const pairs = [
  // [label, fg, bg, min]
  ["primary text on white", "#0055E6", "#FFFFFF", 4.5],
  ["white on primary (button)", "#FFFFFF", "#0055E6", 4.5],
  ["white on primary-hover", "#FFFFFF", "#0046BF", 4.5],
  ["primary on primary-50 tint", "#0055E6", "#EEF4FF", 4.5],
  ["primary-700 on primary-50", "#003A9E", "#EEF4FF", 4.5],
  ["foreground ink on white", "#0B1A33", "#FFFFFF", 4.5],
  ["foreground ink on surface", "#0B1A33", "#F5F8FC", 4.5],
  ["muted-fg on white", "#4A5877", "#FFFFFF", 4.5],
  ["muted-fg on surface", "#4A5877", "#F5F8FC", 4.5],
  ["white on navy (dark section)", "#FFFFFF", "#0A1B3D", 4.5],
  ["navy-muted text on navy", "#B4C3DE", "#0A1B3D", 4.5],
  ["accent cyan on navy", "#5CE1E6", "#0A1B3D", 4.5],
  ["primary-300 on navy", "#7FA8FF", "#0A1B3D", 4.5],
  ["success on white", "#0B7A4B", "#FFFFFF", 4.5],
  ["warning-fg on warning-bg", "#8A4B00", "#FFF4E0", 4.5],
  ["destructive on white", "#C8102E", "#FFFFFF", 4.5],
  ["input border vs white (UI 3:1)", "#76849C", "#FFFFFF", 3],
  ["focus ring primary vs white (UI 3:1)", "#0055E6", "#FFFFFF", 3],
];

let fail = 0;
for (const [label, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${label}  ${fg} / ${bg}`);
}
process.exit(fail ? 1 : 0);
