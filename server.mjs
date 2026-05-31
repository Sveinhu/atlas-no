// Minimal static-file server with HTTP Basic Auth, used to serve the
// Astro build (dist/) behind a username/password on Render.
//
// Auth is enabled only when BASIC_AUTH_USER and BASIC_AUTH_PASSWORD are set.
// Render injects PORT; we bind to 0.0.0.0 so the service is reachable.
import express from "express";
import { timingSafeEqual } from "node:crypto";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "dist");

const app = express();
app.disable("x-powered-by");

// --- HTTP Basic Auth (timing-safe) ---
function safeEqual(a, b) {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

const AUTH_USER = process.env.BASIC_AUTH_USER;
const AUTH_PASS = process.env.BASIC_AUTH_PASSWORD;

app.use((req, res, next) => {
  // If credentials aren't configured, serve openly (e.g. local builds).
  if (!AUTH_USER || !AUTH_PASS) return next();

  const header = req.headers.authorization || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme === "Basic" && encoded) {
    const decoded = Buffer.from(encoded, "base64").toString("utf8");
    const idx = decoded.indexOf(":");
    const user = decoded.slice(0, idx);
    const pass = decoded.slice(idx + 1);
    if (safeEqual(user, AUTH_USER) && safeEqual(pass, AUTH_PASS)) {
      return next();
    }
  }

  res.set(
    "WWW-Authenticate",
    'Basic realm="AI Safety Atlas (private preview)", charset="UTF-8"'
  );
  return res.status(401).send("Authentication required.");
});

// --- Static files (CSS/JS/images/.md, plus /foo/ -> /foo/index.html) ---
app.use(express.static(DIST, { extensions: ["html"], redirect: false }));

// --- Directory fallback for extensionless routes without a trailing slash,
//     e.g. /read -> dist/read/index.html (Astro's directory build format) ---
app.use((req, res) => {
  const candidate = resolve(DIST, "." + req.path, "index.html");
  if (candidate.startsWith(DIST) && existsSync(candidate)) {
    return res.sendFile(candidate);
  }
  const notFound = join(DIST, "404.html");
  if (existsSync(notFound)) {
    return res.status(404).sendFile(notFound);
  }
  return res.status(404).type("text/plain").send("Not found");
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  const mode = AUTH_USER && AUTH_PASS ? "with Basic Auth" : "OPEN (no auth)";
  console.log(`Serving dist/ on port ${port} ${mode}`);
});
