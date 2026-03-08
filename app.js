const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.get('/test', (req, res) => {
  res.send('Express test route is working');
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});