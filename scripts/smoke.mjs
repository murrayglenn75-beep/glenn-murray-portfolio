import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const port = process.env.SMOKE_PORT ?? "3310";
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port], { stdio: "inherit" });

try {
  let ready = false;
  for (let attempt = 0; attempt < 50 && !ready; attempt++) {
    assert.equal(server.exitCode, null, "Next.js exited before becoming ready");
    try {
      const probe = await fetch(origin, { signal: AbortSignal.timeout(1000) });
      ready = probe.status === 200;
      await probe.body?.cancel();
    } catch (error) {
      if (!(error instanceof TypeError) && error.name !== "TimeoutError") throw error;
    }
    if (!ready) await sleep(200);
  }
  assert.ok(ready, "Production server did not become ready");
  const cases = [
    ["/", ["AI Product Engineer", "Ireland", "View selected work", "Contact me", "View résumé", "Browse all projects"]],
    ["/projects", ["AI Authority Kernel", "Fluxo", "Signet"]],
    ["/projects/ai-authority-kernel", ["https://github.com/murrayglenn75-beep/ai-authority-kernel/blob/main/docs/REVIEWER_QUICKSTART.md", "Release candidate", "My role", "What was tested", "Limits"]],
    ["/projects/fluxo", ["https://fluxo-fintech-xi.vercel.app/", "https://github.com/murrayglenn75-beep/fluxo/blob/main/docs/REVIEWER_QUICKSTART.md", "Sandbox demo", "My role", "What was tested", "Limits", "demo data and moves no real funds", "Watch transfer walkthrough", "Walkthrough transcript", "/demos/fluxo-transfer.mp4", "/demos/fluxo-transfer.en.vtt"]],
    ["/contact", ["Get in touch", "Ireland", "hybrid or remote"]],
    ["/resume", ["Résumé", "Ireland", "hybrid or remote", "Professional experience"]],
    ["/about", ["About Glenn Murray", "Ireland", "hybrid or remote"]],
    ["/engineering-approach", ["Engineering Approach"]],
    ["/ai-systems-and-methods", ["Systems"]],
    ["/certifications", ["Certifications"]],
    ["/robots.txt", ["User-Agent:"]],
    ["/sitemap.xml", ["https://glenn-murray-portfolio.vercel.app/projects/fluxo"]],
  ];
  for (const [pathname, expected] of cases) {
    const response = await fetch(origin + pathname, { redirect: "error", signal: AbortSignal.timeout(5000) });
    assert.equal(response.status, 200, pathname);
    assert.ok(response.headers.has("content-security-policy"), `Missing CSP: ${pathname}`);
    const html = await response.text();
    for (const fragment of expected) assert.ok(html.includes(fragment), `Missing ${fragment} on ${pathname}`);
    if (["/", "/about", "/resume", "/contact"].includes(pathname)) {
      assert.doesNotMatch(html, /S[aã]o Paulo|full working overlap|US East Coast|glenn-portfolio\.vercel\.app/i, pathname);
    }
    if (pathname === "/") {
      const selection = html.match(/data-testid="selected-projects"[^>]*>(.*?)<\/section>/s)?.[1];
      assert.ok(selection?.includes("/projects/fluxo") && selection?.includes("/projects/ai-authority-kernel"), "homepage selected cases");
      assert.equal((selection.match(/<article/g) || []).length, 2, "exactly two featured cases");
      assert.match(html, /rel="canonical" href="https:\/\/glenn-murray-portfolio\.vercel\.app\/?"/);
    }
    if (pathname === "/projects/fluxo") {
      assert.match(response.headers.get("content-security-policy"), /media-src 'self'/);
      assert.match(html, /<video[^>]*controls/);
      assert.doesNotMatch(html, /<video[^>]*autoplay/i);
      assert.ok(html.includes('href="#transfer-walkthrough"') && html.includes('id="transfer-walkthrough"'));
    }
    if (pathname === "/projects/ai-authority-kernel") assert.doesNotMatch(html, /<video/);
    console.log(`Pass: ${pathname}`);
  }
  const media = await fetch(origin + "/demos/fluxo-transfer.mp4", {
    headers: { Range: "bytes=0-31" },
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(media.status, 206, "video should support seeking with partial HTTP responses");
  assert.match(media.headers.get("content-type"), /^video\/mp4/);
  const bytes = Buffer.from(await media.arrayBuffer());
  assert.equal(bytes.length, 32);
  assert.equal(bytes.toString("ascii", 4, 8), "ftyp", "asset is not an MP4");
  const captions = await fetch(origin + "/demos/fluxo-transfer.en.vtt", { signal: AbortSignal.timeout(5000) });
  assert.equal(captions.status, 200);
  assert.match(await captions.text(), /^WEBVTT\r?\n/);
  const poster = await fetch(origin + "/demos/fluxo-transfer.webp", { method: "HEAD", signal: AbortSignal.timeout(5000) });
  assert.equal(poster.status, 200);
  assert.match(poster.headers.get("content-type"), /^image\/webp/);
  console.log("Pass: Fluxo media, poster, captions and range requests");
  const legacyResume = await fetch(origin + "/glenn-murray-resume.pdf", { redirect: "manual", signal: AbortSignal.timeout(5000) });
  assert.equal(legacyResume.status, 307, "legacy résumé PDF should redirect temporarily");
  assert.equal(legacyResume.headers.get("location"), "/resume");
  await legacyResume.body?.cancel();
  console.log("Pass: legacy résumé PDF redirects to the current HTML résumé");
  const missing = await fetch(origin + "/projects/does-not-exist", { signal: AbortSignal.timeout(5000) });
  assert.equal(missing.status, 404);
  await missing.body?.cancel();
  console.log("Pass: unknown case study returns 404");
} finally {
  server.kill();
}
