// Premium layer (Dec 2026). Chained LAST in vercel.json buildCommand.
// 1) adds the Geist font and /assets/premium.css to every static page in public/ and to the
//    server-rendered pages in api/ (inserted just before </head>);
// 2) swaps emoji used as icons for line icons (<i class=pi-xxx>, drawn by premium.css), only in
//    public/*.html and only outside <script> blocks, so WhatsApp message text is never touched.
// Idempotent: a page that already carries the tag is skipped. To roll back, drop this script
// from the buildCommand.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const V = "1";
const TAG =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&display=swap">' +
  '<link rel="stylesheet" href="/assets/premium.css?v=' + V + '">';
const MARK = "/assets/premium.css";

const ICONS = [
  ["\u{1F468}‍⚕️", "doc"], ["\u{1F468}‍⚕", "doc"],
  ["⚕️", "med"], ["⚕", "med"],
  ["\u{1FA78}", "drop"], ["\u{1F52C}", "micro"], ["\u{1F9EA}", "flask"], ["\u{1F9A0}", "cell"],
  ["\u{1FA7B}", "xray"], ["\u{1F4C8}", "chart"], ["\u{1F4CB}", "clip"], ["✅", "check"],
  ["\u{1F3AF}", "target"], ["\u{1F4B0}", "rupee"], ["\u{1F517}", "link"], ["\u{1F4E4}", "share"],
  ["\u{1F3E2}", "bldg"], ["\u{1F5D3}️", "cal"], ["\u{1F5D3}", "cal"], ["\u{1F5FA}️", "map"], ["\u{1F5FA}", "map"],
  ["\u{1F512}", "lock"], ["\u{1F3E0}", "home"], ["\u{1F4AC}", "chat"],
  ["\u{1F4CD}️", "pin"], ["\u{1F4CD}", "pin"],
  ["\u{1F4DE}️", "phone"], ["\u{1F4DE}", "phone"],
  ["\u{1F557}️", "clock"], ["\u{1F557}", "clock"],
  ["\u{1F50D}️", "search"], ["\u{1F50D}", "search"],
  ["✉️", "mail"],
  ["\u{1F3E5}️", "hosp"], ["\u{1F3E5}", "hosp"],
];

function swapIcons(html) {
  // keep <script>...</script> blocks untouched
  return html.split(/(<script[\s\S]*?<\/script>)/i).map((part) => {
    if (/^<script/i.test(part)) return part;
    for (const [e, n] of ICONS) part = part.split(e).join("<i class=pi-" + n + " aria-hidden=true></i>");
    return part;
  }).join("");
}

let pages = 0, apis = 0;
for (const f of readdirSync("public")) {
  if (!f.endsWith(".html")) continue;
  const p = join("public", f);
  let h = readFileSync(p, "utf8");
  if (!h.includes(MARK) && h.includes("</head>")) { h = h.replace("</head>", TAG + "</head>"); pages++; }
  h = swapIcons(h);
  writeFileSync(p, h);
}
for (const f of readdirSync("api")) {
  if (!f.endsWith(".js")) continue;
  const p = join("api", f);
  let s = readFileSync(p, "utf8");
  if (s.includes(MARK) || !s.includes("</head>")) continue;
  s = s.split("</head>").join(TAG + "</head>");
  writeFileSync(p, s);
  apis++;
}
if (!existsSync("public/assets/premium.css")) throw new Error("premium: public/assets/premium.css missing");
console.log("premium: tag added to " + pages + " pages and " + apis + " api files");
