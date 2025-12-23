const express = require('express');
const userRouter = require('./routes/user.routes');
// allow dotenv
const dotenv = require('dotenv');
dotenv.config();
// allow connectToDB for mongoose 
const connectToDB = require('./config/db');
connectToDB();
const cookieParser = require('cookie-parser');
const app = express();
const indexRouter = require('./routes/index.routes');

// create ui folder 
app.set('view engine', 'ejs');

// middleware use data show in terminal
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// home page
app.use('/', indexRouter);

// [login page or register page]
app.use('/user', userRouter);


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
