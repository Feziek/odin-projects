const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');

const paths = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact-me': 'contact-me.html',
};

const server = http.createServer((req, res) => {
  const fileName = paths[req.url] || '404.html';
  const filePath = path.join(__dirname, 'pages', fileName);

  fs.readFile(filePath, (err, file) => {
    if (err) {
      res.writeHead(500, { 'Content-type': 'application/json' });
      res.end(JSON.stringify({ message: 'Server Error!' }));
      return;
    }

    if (fileName === '404.html') {
      res.writeHead(404, { 'Content-type': 'text/html' });
      res.end(file);
      return;
    }

    res.writeHead(200, { 'Content-type': 'text/html' });
    res.end(file);
  });
});

server.listen(8080, () => console.log('Server is running at port 8080'));
