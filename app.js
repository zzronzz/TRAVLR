const express = require('express');
const path = require('path');
const handlebars = require('hbs');
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const apiRoutes = require('./app_api/routes/index');
require('./app_api/models/db');

const app = express();
const port = 3000;

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

handlebars.registerPartials(__dirname + '/app_server/views/partials');

app.get('/test', (req, res) => {
  res.send('Express test route is working');
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
}); 