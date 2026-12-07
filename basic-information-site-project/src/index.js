import express from 'express';
import path from 'node:path';

const app = express();

const files = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact-me': 'contact-me.html',
};
const root = import.meta.dirname;

app.get('/', (req, res) => {
  const file = files[req.path];
  res.sendFile(path.join(root, '/pages', file));
});
app.get('/about', (req, res) => {
  const file = files[req.path];
  res.sendFile(path.join(root, '/pages', file));
});
app.get('/contact-me', (req, res) => {
  const file = files[req.path];
  res.sendFile(path.join(root, '/pages', file));
});
app.use((req, res) => {
  res.status(404).sendFile(path.join(root, '/pages', '/404.html'));
});

app.listen(8080, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Server is running at port 8080');
});
