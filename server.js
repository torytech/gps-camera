// GPS Camera standalone server: serves the single-page app over HTTPS
// (Railway terminates TLS) so camera and geolocation prompts work in Chrome.
const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 3000;
const indexPath = path.join(__dirname, "index.html");
const indexHtml = fs.readFileSync(indexPath);

const server = http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];

  if (url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("ok");
    return;
  }

  if (url === "/" || url === "/index.html") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
      // Explicitly allow this origin to use camera and geolocation.
      "Permissions-Policy": "camera=(self), geolocation=(self), microphone=()",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    });
    res.end(indexHtml);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
});

server.listen(port, () => {
  console.log(`GPS Camera listening on port ${port}`);
});
