// Optional CORS proxy for Stem Desk.
// Only needed if the browser refuses the direct call to api.elevenlabs.io.
//
//   node proxy.js
//
// Then set "API base" in the page to http://localhost:8787
// No dependencies, no build step. Node 18+.

const http = require("http");

const PORT = 8787;
const TARGET = "https://api.elevenlabs.io";

http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "xi-api-key, Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") { res.writeHead(204).end(); return; }

  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = Buffer.concat(chunks);

  const headers = {};
  if (req.headers["xi-api-key"]) headers["xi-api-key"] = req.headers["xi-api-key"];
  if (req.headers["content-type"]) headers["content-type"] = req.headers["content-type"];

  try {
    const upstream = await fetch(TARGET + req.url, {
      method: req.method,
      headers,
      body: body.length ? body : undefined
    });
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.writeHead(upstream.status, {
      "Content-Type": upstream.headers.get("content-type") || "application/octet-stream",
      "Access-Control-Allow-Origin": "*"
    });
    res.end(buf);
    console.log(req.method, req.url, "→", upstream.status, buf.length + " bytes");
  } catch (err) {
    res.writeHead(502, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify({ detail: { message: String(err) } }));
  }
}).listen(PORT, () => {
  console.log(`Stem Desk proxy on http://localhost:${PORT} → ${TARGET}`);
});
