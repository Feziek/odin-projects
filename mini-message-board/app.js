import express from 'express';
import path from 'node:path';
import { indexRouter } from './src/routes/indexRoute.js';
import { newRouter } from './src/routes/newRoute.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.set('views', path.join(import.meta.dirname, '/src/views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use('/new', newRouter);
app.use('/', indexRouter);

app.listen(PORT, (err) => {
  if (err) {
    console.error(err);
  }

  console.log(`Server is running at ${PORT}`);
});
