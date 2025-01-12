const express = require('express');
const path = require('path');
const expressHandlebars = require('express-handlebars');
const methodOverride = require('method-override')

const SortMiddleware = require('./app/middlewares/SortMiddleware')

//const morgan = require("morgan");
const app = express();
const port = 3000;

const route = require('./routes');
const db = require('./config/db');

//Connect to db
db.connect();

// Use static folder
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  express.urlencoded({
    extended: true,
  }),
);
app.use(express.json());

app.use(methodOverride('_method'))

//Custom middleware
app.use(SortMiddleware);

// HTTP Logger
//app.use(morgan("combined"));

// Template engine
app.engine(
  'hbs',
  expressHandlebars.engine({
    extname: '.hbs',
    helpers: require('./helpers/handlebars')
}),
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources', 'views'));

//Route init
route(app);

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
