const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const server = http.createServer((req, res) => {
    // CORS fix
  res.setHeader("Access-Control-Allow-Origin", "*");
  
  if (req.url === '/data') {
    const filePath = path.join(__dirname, 'sample.txt');

    fs.access(filePath, fs.constants.F_OK, (err) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        return res.end("File not found");
      }

      res.writeHead(200, { "Content-Type": "text/plain" });
      fs.createReadStream(filePath).pipe(res);
    });
  }

  else if (req.url === '/system') {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      hostname: os.hostname(),
      platform: os.platform(),
      freeMemory: os.freemem(),
      totalMemory: os.totalmem()
    }, null, 2));
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

server.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});
