import http from "node:http";
import { execFileSync, spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const PORT = 3200;
const CANONICAL_URL = `http://localhost:${PORT}/`;
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function listeningPids(port) {
  try {
    if (process.platform === "win32") {
      const output = execFileSync("netstat", ["-ano"], { encoding: "utf8", windowsHide: true });
      const pids = new Set();
      for (const line of output.split(/\r?\n/)) {
        const match = line.trim().match(/^TCP\s+\S+:(\d+)\s+\S+\s+LISTENING\s+(\d+)$/i);
        if (match && Number(match[1]) === port) pids.add(Number(match[2]));
      }
      return [...pids];
    }
    const output = execFileSync("lsof", ["-nP", `-iTCP:${port}`, "-sTCP:LISTEN", "-t"], { encoding: "utf8" });
    return [...new Set(output.split(/\s+/).filter(Boolean).map(Number))];
  } catch {
    return [];
  }
}

function processDetails(pid) {
  if (process.platform === "win32") {
    try {
      const script = `$p = Get-CimInstance Win32_Process -Filter "ProcessId=${pid}"; if ($p) { $p.Name; $p.CommandLine }`;
      const output = execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], { encoding: "utf8", windowsHide: true, stdio: ["ignore", "pipe", "pipe"] }).trim();
      const [name, ...command] = output.split(/\r?\n/);
      return { name: name?.trim() || `PID ${pid}`, command: command.join(" ").trim() };
    } catch {
      return { name: "process details unavailable", command: "" };
    }
  }
  try {
    return { name: "process", command: readFileSync(`/proc/${pid}/cmdline`, "utf8").replaceAll("\0", " ").trim() };
  } catch {
    return { name: `PID ${pid}`, command: "" };
  }
}


function probePortfolio(port) {
  return new Promise(resolve => {
    const request = http.get({ host: "127.0.0.1", port, path: "/", timeout: 1500 }, response => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", chunk => { if (body.length < 30000) body += chunk; });
      response.on("end", () => { response.resume(); resolve(body.includes("Muhammad Anees")); });
    });
    request.on("timeout", () => { request.destroy(); resolve(false); });
    request.on("error", () => resolve(false));
  });
}
const pids = listeningPids(PORT);
if (pids.length > 0) {
  const describe = item => item.command ? `PID ${item.pid}: ${item.command}` : `PID ${item.pid} (${item.name})`;
  const normalizedRoot = projectRoot.replaceAll("\\", "/").toLowerCase();
  const details = pids.map(pid => ({ pid, ...processDetails(pid) }));
  const ownServer = details.some(item => item.command.replaceAll("\\", "/").toLowerCase().includes(normalizedRoot) && /next/i.test(item.command)) || await probePortfolio(PORT);
  if (ownServer) {
    console.log(`\nPort ${PORT} is already serving this portfolio (${projectRoot}).`);
    for (const item of details) console.log(`  ${describe(item)}`);
    console.log(`\nThe cinematic portfolio is already available at ${CANONICAL_URL}`);
    console.log("Reuse that server, or stop it and run npm run dev again after config or route changes.\n");
    process.exit(0);
  }
  console.error(`\nPort ${PORT} is already in use by another application.`);
  for (const item of details) console.error(`  ${describe(item)}`);
  console.error(`\nThis portfolio always uses ${CANONICAL_URL} and will not start on a different port.`);
  console.error("Stop the process above only if you know it is safe, then run npm run dev again.\n");
  process.exit(1);
}

console.log(`Starting the cinematic portfolio at ${CANONICAL_URL}`);
console.log(`Open ${CANONICAL_URL} (the /concept alias redirects to the same homepage)`);
const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextBin, "dev", "--port", String(PORT), ...process.argv.slice(2)], { cwd: projectRoot, stdio: "inherit" });
child.on("exit", code => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    if (!child.killed) child.kill(signal);
    process.exit(0);
  });
}
