//it is node js server used to cretae web server and api. 
const express = require('express') 
const app = express(); //create express application object ,which you use to define routes,middleware,etc.

const path = require('path')
const rateLimit = require('express-rate-limit')
// const helmet = require('helmet')

//cors is middleware that enables cross-origin resource sharing. allows your api to be accessed from different domain(useful if frontend and backend run on different server)
const cors = require('cors');

//loads the student router file and user router file.
const studentRoutes = require('./routes/student') 
const student = require('./models/student')

const auth  = require('./middleware/auth')
const userRoutes = require('./routes/user')


//import the function to connect to mongodb.
const conectDB = require('./config/db');
conectDB()
const PORT = process.env.PORT 
app.listen(PORT,'0.0.0.0',()=>{
    console.log('Server is started on port 3000')
})

const limiter = rateLimit({
    windowMs : 1000*60,
    max :  100,
    message : 'Too many request from this ip,please try again later.'
})

app.use(express.urlencoded({extended: false})) //middleware provided by express to parse the from data sent in http request. false means allows parsing simple object only not nested objects.

app.use(express.json()) //middleware to parse payloads sent by the client(application.json)

app.use(cors()) //allows your server to accept request from other domains.

//express.static is middleware to serve static files(images,css),etc. 
//this is essential for serving uploaded files to client via url.
app.use('/uploads',express.static(path.join(__dirname,'uploads')))

// app.use(helmet())

app.use(limiter)
app.use('/api/user',userRoutes)
app.use(auth)
app.use('/api/student',studentRoutes)


