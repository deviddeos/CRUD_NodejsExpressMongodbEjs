import express from 'express';
import route from './routes/route.js';
import connect from './db/db.js';
import bodyParser from 'body-parser';

const DATABASEURL = process.env.DATABASEURL||'mongodb://localhost:27017'
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded());


//ejs setup
app.set('views', './views');
app.set('view engine', 'ejs');


connect(DATABASEURL)
app.use('/', route);

app.listen(port, () => {
    console.log('Server running on port 3000....');
})