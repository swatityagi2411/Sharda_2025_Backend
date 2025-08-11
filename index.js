const http = require('http');
const fs = require('fs');
const path = require('path');
const formidable = require('formidable');

let uploadedImageBuffer = null;
let uploadedMimeType = '';

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    const htmlPath = path.join(__dirname, 'pages', 'index.html');
    fs.readFile(htmlPath, (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });

  } else if (req.url === '/upload' && req.method === 'POST') {
    const form = new formidable.IncomingForm();

    form.parse(req, (err, fields, files) => {
      const imageFile = files.image;

      fs.readFile(imageFile.path, (err, data) => {
        uploadedImageBuffer = data; // Buffer storing image
        uploadedMimeType = imageFile.mimetype;

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`<h2>Image Uploaded!</h2><a href="/image" target="_blank">View Image</a>`);
      });
    });

  } else if (req.url === '/image' && uploadedImageBuffer) {
    res.writeHead(200, { 'Content-Type': uploadedMimeType });
    res.end(uploadedImageBuffer); // Serve image from Buffer

  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end("404 Not Found");
  }
});

server.listen(8000, () => console.log("Server running on http://localhost:8000"));
