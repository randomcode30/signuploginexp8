const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');

const app = express();


mongoose.connect('mongodb://127.0.0.1:27017/auth_demo', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('views')); 
app.use('/', authRoutes);

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
