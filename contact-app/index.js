// const express=require('express');

import express from 'express';
const app=express();

// const mongoose = require('mongoose');
import path from 'path';



import contactRoutes from './routes/contactRoutes.js';

import connectDb from './config/db.js';
connectDb(); //call the function to connect to the database

//process.env file is used to access environment variables defined in the .env file.
const PORT = process.env.PORT;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});



// Used in express to set application-level settings.
// ‘View engine’ tells express which template engine to use ,here use EJS templates.
app.set('view engine','ejs');

app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(process.cwd(),'public')));

// For any request that starts with /(any name), use the routes defined inside contactRoutes.”
app.use('/',contactRoutes);


//process.cwd() returns absolute path of current working directory of the Node.js process.
// path.join() method joins all given path to create an absolute path to the public directory, which is then served as static files using express.static middleware.    