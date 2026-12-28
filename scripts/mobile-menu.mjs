// Runs after the client's files (site/) are copied into out/.
// The client's files in site/ are never edited. Only their copies in out/ get a ☰ button
// for phones (see public/mv-menu.css). The menu links, text and colours stay the client's own.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const BUTTON =
  '<button type="button" class="mv-burger" aria-label="Open menu" aria-expanded="false" ' +
  "onclick=\"var h=this.parentNode,o=h.classList.toggle('mv-open');this.setAttribute('aria-expanded',o);" +
  "this.setAttribute('aria-label',o?'Close menu':'Open menu');this.textContent=o?'\u2715':'\u2630'\">\u2630</button>";

// A tap on a menu link (for example "What HRs ask" on the same page) closes the menu.
const CLOSE =
  "onclick=\"if(event.target.closest('a')){var b=this.parentNode.querySelector('.mv-burger');" +
  "if(b&&this.parentNode.classList.contains('mv-open'))b.click()}\"";

let changed = 0;
for (const name of readdirSync("site")) {
  if (!name.endsWith(".html")) continue;
  const path = join(OUT, name);
  const before = readFileSync(path, "utf8");
  if (!before.includes('<header class="nav">') || !before.includes('<nav aria-label="Main">')) continue;
  let s = before;
  if (!s.includes("/mv-menu.css")) s = s.replace("</head>", '<link rel="stylesheet" href="/mv-menu.css"></head>');
  if (!s.includes("mv-burger"))
    s = s.replace(/(<header class="nav">[\s\S]*?)<nav aria-label="Main">/, `$1${BUTTON}<nav aria-label="Main" ${CLOSE}>`);
  if (s !== before) {
    writeFileSync(path, s);
    changed++;
  }
}
console.log(`mobile-menu: added the menu button to ${changed} client pages`);
