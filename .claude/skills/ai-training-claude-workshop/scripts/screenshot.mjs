#!/usr/bin/env node
/*
 * Screenshot a workshop deck in headless Edge/Chrome and report console errors.
 * Loads the deck with ?shot (no GSAP lag-smoothing, 4x speed) so slow headless rendering still finishes animations;
 * each shot also waits for the slide transition before capturing.
 *
 * Usage (Node 22+, or Node 20.10+ with --experimental-websocket):
 *   node scripts/screenshot.mjs <workshop-folder> <out-folder> [options] [name=ch.slide.build[@waitMs] ...]
 *   (ch.slide.build is the deep link #/ch/slide/build written with dots, which survives Git Bash path mangling)
 *
 * Options:
 *   --size=1366x768     viewport (default 1366x768; also check 1920x1080)
 *   --all               one shot per slide, fully built (ignores named shots)
 *   --wait=3500         default wait per shot in ms (slide transitions take ~2-3 s)
 *
 * Examples:
 *   node scripts/screenshot.mjs ./workshops/esg ./shots --all
 *   node scripts/screenshot.mjs ./workshops/esg ./shots hero=1.1 explorer=3.2.4@6000 --size=1920x1080
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const opts = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => { const [k, v] = a.slice(2).split("="); return [k, v ?? true]; }));
const pos = args.filter((a) => !a.startsWith("--"));
const [dir, outDir, ...named] = pos;
if (!dir || !outDir) { console.error("Usage: screenshot.mjs <workshop-folder> <out-folder> [--all] [--size=WxH] [name=#/1/1 ...]"); process.exit(1); }
if (typeof WebSocket === "undefined") { console.error("Needs a global WebSocket: use Node 22+, or run with: node --experimental-websocket ..."); process.exit(1); }
const index = path.resolve(dir, "index.html");
if (!fs.existsSync(index)) { console.error("No index.html in " + dir); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const [W, H] = String(opts.size || "1366x768").split("x").map(Number);
const WAIT = +opts.wait || 3500;

const candidates = process.platform === "win32"
  ? [`${process.env["ProgramFiles(x86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`, `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`, `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`, `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`]
  : process.platform === "darwin"
    ? ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"]
    : ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"];
const browser = candidates.find((p) => p && fs.existsSync(p));
if (!browser) { console.error("No Edge or Chrome found."); process.exit(1); }

const port = 9300 + Math.floor(Math.random() * 600);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "workshop-shot-"));
const proc = spawn(browser, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cleanup = () => { try { proc.kill(); } catch {} try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} };
process.on("exit", cleanup);

let pageInfo;
for (let i = 0; i < 40 && !pageInfo; i++) {
  await sleep(250);
  try { pageInfo = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!pageInfo) { console.error("Browser did not start."); process.exit(1); }

const ws = new WebSocket(pageInfo.webSocketDebuggerUrl);
let id = 0; const pending = new Map(); const errors = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception: " + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
  if (d.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(d.params.type)) errors.push(`${d.params.type}: ` + d.params.args.map((a) => a.value ?? a.description).join(" "));
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log: " + d.params.entry.text + (d.params.entry.url ? " " + d.params.entry.url : ""));
};
await new Promise((r) => (ws.onopen = r));
// Every DevTools call times out, so a stalled headless frame can't hang the run.
const send = (method, params = {}, ms = 15000) => new Promise((r, reject) => {
  const i = ++id;
  const t = setTimeout(() => { pending.delete(i); reject(new Error(`${method} timed out after ${ms} ms`)); }, ms);
  pending.set(i, (d) => { clearTimeout(t); r(d); });
  ws.send(JSON.stringify({ id: i, method, params }));
});
const evalJs = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true })).result?.result?.value;
const capture = async () => {
  try { return await send("Page.captureScreenshot", { format: "png", fromSurface: true }, 20000); }
  catch { await send("Page.bringToFront").catch(() => {}); await sleep(500); return send("Page.captureScreenshot", { format: "png", fromSurface: true }, 30000); }
};
// Hard stop for the whole run: about 20 s per slide plus start-up.
let watchdog;
const armWatchdog = (n) => { clearTimeout(watchdog); watchdog = setTimeout(() => { console.error("\nScreenshot run stalled; stopping. Shots taken so far are in " + outDir); cleanup(); process.exit(2); }, 60000 + n * 20000); };
armWatchdog(5);

await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
await send("Page.bringToFront"); await send("Emulation.setFocusEmulationEnabled", { enabled: true });
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: pathToFileURL(index).href + "?shot#/1/1" });
await sleep(3000);

let shots;
if (opts.all || !named.length) {
  const slides = await evalJs(`WORKSHOP.deck.slides.map(s => ({ ch: s.ci + 1, si: s.si + 1, b: s.builds, layout: s.def.layout }))`);
  if (!slides) { console.error("Deck did not boot (WORKSHOP.deck missing). Check the console errors below.\n" + errors.join("\n")); process.exit(1); }
  shots = slides.map((s, i) => ({ name: `${String(i + 1).padStart(2, "0")}-${s.ch}.${s.si}-${s.layout}`, hash: `#/${s.ch}/${s.si}/${s.b}`, wait: s.layout === "explorer" ? 5000 : WAIT }));
} else {
  shots = named.map((n) => {
    const [name, rest = ""] = n.split("=");
    const [spec, wait] = rest.split("@");
    const nums = (spec.match(/\d+(?:[./]\d+){0,2}$/) || ["1"])[0].split(/[./]/); // accepts 3.2.4, #/3/2/4, or a mangled path ending in /3/2/4
    return { name, hash: "#/" + nums.join("/"), wait: +wait || WAIT };
  });
}

armWatchdog(shots.length + shots.reduce((a, s) => a + s.wait, 0) / 20000);
for (const s of shots) {
  try {
  await evalJs(`location.hash = ${JSON.stringify(s.hash)}`);
  await sleep(s.wait);
  const measure = () => evalJs(`(() => { const el = document.querySelector('.slide.is-active .slide__inner'); return el ? el.scrollHeight - el.clientHeight : 0; })()`);
  let overflow = await measure();
  if (overflow > 4) { await sleep(2000); overflow = await measure(); } // entry animations translate content briefly; only report overflow that persists
  // Headless can hand back the previous frame; force two fresh animation frames before capturing.
  await send("Runtime.evaluate", { expression: "new Promise(r => { requestAnimationFrame(() => requestAnimationFrame(r)); setTimeout(r, 400); })", awaitPromise: true }, 5000).catch(() => {});
  const res = await capture();
  const file = path.join(outDir, `${s.name}.png`);
  fs.writeFileSync(file, Buffer.from(res.result.data, "base64"));
  console.log(`${file}${overflow > 4 ? `   ⚠ content overflows by ${overflow}px` : ""}`);
  } catch (e) { console.log(`${s.name}   ✗ skipped: ${e.message}`); }
}
clearTimeout(watchdog);
console.log(errors.length ? "\nConsole errors/warnings:\n" + [...new Set(errors)].join("\n") : "\nNo console errors.");
ws.close();
cleanup();
process.exit(0);
