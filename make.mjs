// Story highlights for @aidevradar: one cover icon + one intro card per group (1080x1920 PNG).
// Usage: npm ci && npx playwright install chromium && node make.mjs   -> PNGs in out/
// Edit GROUPS below (name, icon, blurb, list of reels) and the colours in svg()/base to make your own.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
const HERE = import.meta.dirname;
const OUT = path.join(HERE, 'out');
fs.mkdirSync(OUT, { recursive: true });
const FONTS = path.join(HERE, 'node_modules/@fontsource/inter/files');

// Lucide-style icons (24x24, stroke 2, round caps)
const ICONS = {
  sparkles: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
  blocks: '<rect width="7" height="9" x="3" y="3" rx="1.5"/><rect width="7" height="5" x="14" y="3" rx="1.5"/><rect width="7" height="9" x="14" y="12" rx="1.5"/><rect width="7" height="5" x="3" y="16" rx="1.5"/>',
};

export const GROUPS = [
  { id: 'start', name: 'Start', icon: 'compass', blurb: 'New here? Watch these first', reels: [
    ['ep11-verification', "Claude saying done isn't proof"], ['ep21-karpathy-rules', "Karpathy's 4 rules"], ['ep04-code-review', "Who reviews Claude's code?"]] },
  { id: 'skills', name: 'Skills', icon: 'sparkles', blurb: 'Teach Claude once, reuse forever', reels: [
    ['ep06-skill-creator', 'Let Claude write your skills'], ['ep09-skill-bloat', 'Too many skills?'], ['ep16-caveman', 'Few token do trick'],
    ['ep17-last30days', '/last30days'], ['ep18-ffmpeg-skill', 'Claude edits your videos'], ['ep20-humanizer', 'Sounds like AI?'], ['ep22-project-skills', 'Project skills']] },
  { id: 'mcp', name: 'MCP', icon: 'plug', blurb: 'Connect Claude to everything', reels: [
    ['ep02-mcp-events', 'MCP Events explained'], ['ep07-code-mode', 'Code Mode in Claude Code'], ['ep08-skills-over-mcp', 'Skills over MCP'], ['ep24-mcp-skill-trust', 'Check what it tells Claude']] },
  { id: 'agents', name: 'Agents', icon: 'bot', blurb: 'Models, subagents, effort', reels: [
    ['ep03-fable-5-2', 'Fable 5.2 in Claude Code?'], ['ep05-haiku-subagents', 'Haiku subagents'], ['ep12-ultrathink', 'ultrathink'],
    ['ep13-fold-subagents', 'Too many subagents?'], ['ep14-cloud-sessions', 'Cloud sessions']] },
  { id: 'review', name: 'Review', icon: 'shield', blurb: 'Ship AI code you can trust', reels: [
    ['ep01-ship', '/ship or git push?'], ['ep04-code-review', "Who reviews Claude's code?"], ['ep11-verification', "Don't trust done."],
    ['ep15-plugin-safety', 'Read before you install'], ['ep26-claude-approvals', 'Claude approves your PRs']] },
  { id: 'build', name: 'Build', icon: 'blocks', blurb: 'Rules, design and apps', reels: [
    ['ep10-mods', 'Mods for Claude Code'], ['ep19-ai-skills-2027', '5 AI skills for 2027'], ['ep21-karpathy-rules', "Karpathy's 4 rules"],
    ['ep23-claude-apps', 'Claude apps'], ['ep25-design-md', 'DESIGN.md'], ['ep27-agents-md', 'AGENTS.md: Claude reads it'], ['ep28-claude-apps-5-things', 'Claude apps: 5 things'], ['ep29-claude-code-mods-3', '3 mods to build'], ['ep30-virality-predictor', 'AI scored our hook']] },
];

const svg = (name, size, stroke = 1.6) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#c8ff3d" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
const base = `
@font-face{font-family:Inter;font-weight:400;src:url(file://${FONTS}/inter-latin-400-normal.woff2)}
@font-face{font-family:Inter;font-weight:600;src:url(file://${FONTS}/inter-latin-600-normal.woff2)}
@font-face{font-family:Inter;font-weight:800;src:url(file://${FONTS}/inter-latin-800-normal.woff2)}
@font-face{font-family:Inter;font-weight:900;src:url(file://${FONTS}/inter-latin-900-normal.woff2)}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:#07080a;font-family:Inter;color:#f4f6f2;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:72px 72px}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 25%,rgba(7,8,10,.95) 78%)}
.glow{position:absolute;left:50%;top:50%;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;background:radial-gradient(circle,rgba(200,255,61,.16),transparent 62%)}`;

// Highlight cover: the icon sits in the centre circle Instagram crops to.
const coverHTML = g => `<style>${base}
.ring{position:absolute;left:50%;top:50%;width:560px;height:560px;margin:-280px 0 0 -280px;border-radius:50%;border:6px solid #c8ff3d;
 background:radial-gradient(circle at 50% 40%,#1a2010,#0c0e0a 70%);box-shadow:0 0 80px rgba(200,255,61,.35),inset 0 0 60px rgba(200,255,61,.12);display:flex;align-items:center;justify-content:center}
</style><div class="grid"></div><div class="vig"></div><div class="glow"></div><div class="ring">${svg(g.icon, 300)}</div>`;

// Intro card: first story of each highlight, lists what is inside.
const cardHTML = g => `<style>${base}
.pill{position:absolute;top:120px;left:50%;transform:translateX(-50%);background:#c8ff3d;color:#07080a;font-weight:800;font-size:36px;letter-spacing:3px;padding:16px 36px;border-radius:999px}
.ic{position:absolute;top:240px;left:50%;margin-left:-115px;width:230px;height:230px;border-radius:50%;border:5px solid #c8ff3d;display:flex;align-items:center;justify-content:center;background:#0f130b;box-shadow:0 0 60px rgba(200,255,61,.3)}
h1{position:absolute;top:500px;width:100%;text-align:center;font-weight:900;font-size:150px;letter-spacing:-4px}
.sub{position:absolute;top:690px;width:100%;text-align:center;font-weight:600;font-size:44px;color:#9aa094}
ol{position:absolute;top:800px;left:110px;right:110px;list-style:none;padding:0;display:flex;flex-direction:column;gap:16px}
li{display:flex;align-items:center;gap:26px;background:#12151a;border:1px solid rgba(255,255,255,.08);border-radius:28px;padding:18px 30px;font-weight:600;font-size:${g.reels.length > 5 ? 40 : 44}px}
li b{flex:none;width:64px;height:64px;border-radius:50%;border:3px solid #c8ff3d;color:#c8ff3d;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800}
.tap{position:absolute;bottom:130px;width:100%;text-align:center;font-weight:600;font-size:44px;color:#f4f6f2}
.tap span{color:#c8ff3d}
.h{position:absolute;bottom:70px;width:100%;text-align:center;font-size:30px;color:#6b7066}
</style><div class="grid"></div><div class="vig"></div>
<div class="pill">AI DEV RADAR</div><div class="ic">${svg(g.icon, 130, 1.8)}</div>
<h1>${g.name}</h1><div class="sub">${g.blurb} · ${g.reels.length} reels</div>
<ol>${g.reels.map(([, t], i) => `<li><b>${i + 1}</b>${t.replace(/&/g, '&amp;')}</li>`).join('')}</ol>
<div class="tap">Tap <span>→</span> to watch each one</div><div class="h">@aidevradar</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const tmp = path.join(OUT, '_page.html');
for (const g of GROUPS) {
  for (const [kind, html] of [['cover', coverHTML(g)], ['intro', cardHTML(g)]]) {
    fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8">${html}`);
    await page.goto('file://' + tmp); await page.evaluate(() => document.fonts.ready);
    const out = path.join(OUT, `${g.id}-${kind}.png`); await page.screenshot({ path: out }); console.log(out);
  }
}
fs.unlinkSync(tmp);
fs.writeFileSync(path.join(OUT, 'groups.json'), JSON.stringify(GROUPS, null, 2));
await browser.close();
