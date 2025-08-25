const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const myserver = http.createServer((req, res) => {
  // Enable CORS for all requests
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.url === '/data') {
    res.writeHead(200, { "Content-Type": "text/plain" });

    const readStream = fs.createReadStream(path.join(__dirname, 'sample.txt'));
    readStream.on('error', () => {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("File not found on prescribed path");
    });
    readStream.pipe(res);

  } else if (req.url === '/system') {
    try {
      const systemInfo = {
        hostname: os.hostname(),
        platform: os.platform(),
        freeMemory: os.freemem(),
        totalMemory: os.totalmem()
      };
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(systemInfo, null, 2));

    } catch (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Error while fetching system info");
    }

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 URL not found");
  }
});

myserver.listen(3000, () => {
  console.log("Server listening on port 3000");
});
