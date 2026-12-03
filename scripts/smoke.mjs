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
    ["/", ["/projects/ai-authority-kernel", "/projects/fluxo"]],
    ["/projects", ["AI Authority Kernel", "Fluxo"]],
    ["/projects/ai-authority-kernel", ["https://github.com/murrayglenn75-beep/ai-authority-kernel", "Release candidate"]],
    ["/projects/fluxo", ["https://fluxo-fintech-xi.vercel.app/", "Sandbox demo"]],
    ["/contact", ["Contact"]],
    ["/resume", ["/glenn-murray-resume.pdf"]],
    ["/robots.txt", ["User-Agent:"]],
    ["/sitemap.xml", ["/projects/fluxo"]],
  ];
  for (const [pathname, expected] of cases) {
    const response = await fetch(origin + pathname, { redirect: "error", signal: AbortSignal.timeout(5000) });
    assert.equal(response.status, 200, pathname);
    assert.ok(response.headers.has("content-security-policy"), `Missing CSP: ${pathname}`);
    const html = await response.text();
    for (const fragment of expected) assert.ok(html.includes(fragment), `Missing ${fragment} on ${pathname}`);
    console.log(`Pass: ${pathname}`);
  }
  const missing = await fetch(origin + "/projects/does-not-exist", { signal: AbortSignal.timeout(5000) });
  assert.equal(missing.status, 404);
  await missing.body?.cancel();
  console.log("Pass: unknown case study returns 404");
} finally {
  server.kill();
}
