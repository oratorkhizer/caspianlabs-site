// Premium layer (Dec 2026). Chained LAST in vercel.json buildCommand.
// 1) adds the Geist font and /assets/premium.css to every static page in public/ and to the
//    server-rendered pages in api/ (inserted just before </head>);
// 2) swaps emoji used as icons for line icons (<i class=pi-xxx>, drawn by premium.css), only in
//    public/*.html and only outside <script> blocks, so WhatsApp message text is never touched.
// Idempotent: a page that already carries the tag is skipped. To roll back, drop this script
// from the buildCommand.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const V = "4";
const TAG =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&display=swap">' +
  '<link rel="stylesheet" href="/assets/premium.css?v=' + V + '"><link rel="stylesheet" href="/assets/premium-2.css?v=' + V + '">';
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

// Doctor cards on the home page showed initials in a circle. They now show each doctor's real
// photograph, the same files caspianhealthcare.in uses (Supabase bucket site-doctors and the
// clinic site's own /assets). A card whose initials are not listed here keeps its initials.
const SB = "https://gjpbiiqkvzysmdpioexk.supabase.co/storage/v1/object/public/site-doctors/";
const DOCTOR_PHOTOS = {
  KH: [SB + "6a5448278c9d8c6835830b00/1787432103831-88766899.jpg", "Dr Khizer Hussain Junaidy"],
  AM: [SB + "6a6048fac06ffe2559fb889d/1787432117120-955633447.jpg", "Dr Amreen"],
  SM: [SB + "6a60c3ec3a641851840252e4/1784726605299-299744842.jpg", "Dr Sayyed Muzammil AK"],
  AK: ["https://www.caspianhealthcare.in/assets/2026b/doctors/dr-abdullah-kamlur.jpg", "Dr Abdullah Kamlur"],
  SA: [SB + "6a87c2003a641851840252f7/1787281920107-453697284.jpg", "Dr Mohammad Sameer Ahmed"],
  IM: ["https://www.caspianhealthcare.in/assets/2026b/doctors/dr-mohammed-imran.jpg", "Dr Mohammed Imran"],
};

// Two doctors were missing from the home page cards: Dr Mohammad Sameer Ahmed (pulmonologist)
// and Dr Mohammed Imran (neurosurgeon, walk-in clinic). Cards are added at build time, details as
// printed on their caspianhealthcare.in profiles. Also sentence-cases one package line kept in capitals.
const CAL = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><line x1="8" y1="2.5" x2="8" y2="6"/><line x1="16" y1="2.5" x2="16" y2="6"/></svg>';
const EXTRA_DOCS = [
  ["SA", "https://www.caspianhealthcare.in/doctors/dr-sameer-ahmed", "Dr Mohammad Sameer Ahmed", "Pulmonologist", "About 10 years in practice", "https://www.eka.care/doctor/sameer-ahmed-1785177731", "Book appointment", true],
  ["IM", "https://www.caspianhealthcare.in/doctors/dr-mohammed-imran", "Dr Mohammed Imran", "Neurosurgeon &amp; Spine Surgeon", "Walk in, Mon to Sat, 4 to 5 pm", "https://www.caspianhealthcare.in/doctors/dr-mohammed-imran", "See clinic hours", false],
];
function addMissingDoctors(html) {
  const anchor = '\n    </div>\n    <div class="doc-all">';
  if (!html.includes(anchor)) return html;
  let cards = "";
  for (const [ini, url, name, spec, exp, book, label, ext] of EXTRA_DOCS) {
    if (html.includes(url + '"')) continue;
    cards += '\n      <div class="doc">\n        <div class="av">' + ini + '</div>\n        <div class="dn"><a href="' + url + '" style="color:inherit">' + name + '</a></div>\n        <div class="ds">' + spec + '</div>\n        <div class="de">' + exp + '</div>\n        <div class="db"><a href="' + book + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + CAL + label + '</a></div>\n      </div>';
  }
  html = html.replace(anchor, cards + anchor);
  return html.replace('"DR. AMREEN CONSULTATION CHARGE, SPIROMETRY/ LUNG FUNCTION TEST"', '"Dr Amreen consultation, spirometry (lung function test)"');
}
function addDoctorPhotos(html) {
  return html.replace(/<div class="av">([A-Z]{2})<\/div>/g, (m, ini) => {
    const p = DOCTOR_PHOTOS[ini];
    return p ? '<div class="av av-photo"><img src="' + p[0] + '" alt="' + p[1] + '" width="64" height="64" loading="lazy" decoding="async"></div>' : m;
  });
}

let pages = 0, apis = 0;
for (const f of readdirSync("public")) {
  if (!f.endsWith(".html")) continue;
  const p = join("public", f);
  let h = readFileSync(p, "utf8");
  if (!h.includes(MARK) && h.includes("</head>")) { h = h.replace("</head>", TAG + "</head>"); pages++; }
  h = swapIcons(h);
  h = addDoctorPhotos(addMissingDoctors(h));
  writeFileSync(p, h);
}
const API_ICONS = { "1F4CD": "pin", "1F557": "clock", "1F4DE": "phone", "1F4AC": "chat", "1F4A1": "bulb" };
for (const f of readdirSync("api")) {
  if (!f.endsWith(".js")) continue;
  const p = join("api", f);
  const before = readFileSync(p, "utf8");
  let s = before;
  if (!s.includes(MARK) && s.includes("</head>")) { s = s.split("</head>").join(TAG + "</head>"); apis++; }
  // emoji written as \u{...} escapes in the page markup (after a tag or a middot only, so the
  // text of WhatsApp messages is never touched)
  s = s.replace(/(>|·\s{1,2})\\u\{(1F4CD|1F557|1F4DE|1F4AC|1F4A1)\}/g, (m, pre, code) => pre + "<i class=pi-" + API_ICONS[code] + " aria-hidden=true></i>");
  s = s.replace(/(·\s{1,2})✉️/g, "$1<i class=pi-mail aria-hidden=true></i>");
  if (s !== before) writeFileSync(p, s);
}
if (!existsSync("public/assets/premium.css")) throw new Error("premium: public/assets/premium.css missing");
console.log("premium: tag added to " + pages + " pages and " + apis + " api files");
