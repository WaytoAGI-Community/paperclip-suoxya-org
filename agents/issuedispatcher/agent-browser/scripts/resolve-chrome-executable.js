#!/usr/bin/env node

// src/resolve-chrome-executable.ts
import { execFileSync } from "child_process";
import { existsSync } from "fs";
import { platform } from "os";
import { resolve } from "path";
function resolveChromeExecutable(explicit) {
  if (explicit && explicit.trim()) {
    const p = resolve(explicit.trim());
    if (existsSync(p)) {
      return p;
    }
    throw new Error(`Chrome executable not found: ${p}`);
  }
  const plat = platform();
  const candidates = [];
  if (plat === "darwin") {
    candidates.push("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary", "/Applications/Chromium.app/Contents/MacOS/Chromium");
  } else if (plat === "linux") {
    for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"]) {
      try {
        const found = execFileSync("which", [name], {
          stdio: ["ignore", "pipe", "ignore"]
        }).toString().trim();
        if (found) {
          candidates.push(found);
        }
      } catch {}
    }
  } else if (plat === "win32") {
    const localAppData = process.env["LOCALAPPDATA"];
    if (localAppData) {
      candidates.push(`${localAppData}\\Google\\Chrome\\Application\\chrome.exe`, `${localAppData}\\Chromium\\Application\\chrome.exe`);
    }
    candidates.push("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files\\Chromium\\Application\\chrome.exe", "C:\\Program Files (x86)\\Chromium\\Application\\chrome.exe");
    for (const name of ["chrome.exe", "chromium.exe", "chrome", "chromium"]) {
      try {
        const foundRaw = execFileSync("where", [name], {
          stdio: ["ignore", "pipe", "ignore"]
        }).toString().trim();
        const found = foundRaw.split(/\r?\n/).map((line) => line.trim()).find((line) => line.length > 0);
        if (found) {
          candidates.push(found);
        }
      } catch {}
    }
  }
  for (const c of candidates) {
    if (existsSync(c)) {
      return c;
    }
  }
  throw new Error("Could not find a Chrome/Chromium executable on this system.");
}
function parseExecutablePath(argv) {
  const idx = argv.findIndex((arg) => arg === "--executable-path");
  return idx >= 0 ? argv[idx + 1] : undefined;
}
try {
  const executablePath = resolveChromeExecutable(parseExecutablePath(process.argv.slice(2)));
  process.stdout.write(executablePath + `
`);
} catch (e) {
  const msg = e instanceof Error ? e.message : String(e);
  process.stderr.write(msg + `
`);
  process.exit(1);
}

//# debugId=E7FB65481D6C985264756E2164756E21
