const express = require('express')
const app = express();

const mongoose = require('mongoose')

//import dotenv package into your package.
const dotenv = require('dotenv')

//this function reads .env file and parse value and adds them to process.env,simply actually loads .env file values into process.env
dotenv.config()

//mongoose.connect method connect your nodejs application to mongodb database.
const connectDB = () =>{mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('Database Connected')
}).catch(err =>{
    console.log(err)
})}
module.exports = connectDB