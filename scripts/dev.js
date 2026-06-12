#!/usr/bin/env node
const { spawn, exec } = require("child_process");
const http = require("http");

const port = process.env.PORT || 3000;
const url = `http://localhost:${port}`;
const maxAttempts = 40;
const retryDelay = 250;

function openBrowser(address) {
  const platform = process.platform;
  const command =
    platform === "win32"
      ? `start "" "${address}"`
      : platform === "darwin"
        ? `open "${address}"`
        : `xdg-open "${address}"`;

  exec(command, (error) => {
    if (error) {
      console.error(`Failed to open browser automatically: ${error.message}`);
    }
  });
}

function checkServer(attempt = 1) {
  const request = http.request(
    url,
    { method: "HEAD", timeout: 2000 },
    (res) => {
      if (res.statusCode >= 200 && res.statusCode < 400) {
        openBrowser(url);
      } else if (attempt < maxAttempts) {
        setTimeout(() => checkServer(attempt + 1), retryDelay);
      } else {
        console.warn(
          `Unable to open browser; server did not respond after ${maxAttempts} attempts.`,
        );
      }
    },
  );

  request.on("error", () => {
    if (attempt < maxAttempts) {
      setTimeout(() => checkServer(attempt + 1), retryDelay);
    } else {
      console.warn(
        `Unable to open browser; server did not respond after ${maxAttempts} attempts.`,
      );
    }
  });

  request.end();
}

const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";
const nextDev = spawn(npxBin, ["next", "dev"], {
  stdio: "inherit",
});

checkServer();

nextDev.on("exit", (code) => process.exit(code));
nextDev.on("error", (error) => {
  console.error("Failed to start Next.js dev server:", error);
  process.exit(1);
});
