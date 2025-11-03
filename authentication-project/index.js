const express = require('express')
const app = express()

const session = require('express-session')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const User = require('./models/user')

const dotenv = require('dotenv');
const { href } = require('react-router-dom')
dotenv.config();


//database connection
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('Database Connected')
})
app.listen(3000,()=>{
    console.log('server is started on port 3000')
})
app.set('view engine','ejs')
app.use(express.json())
app.use(express.urlencoded({extended : false}))

app.use(session({
    secret : 'secretkey',
    resave : false,
    saveUninitialized : false
}))

//custom middleware to check user is login ,and if not then it redirect to login page
let checkLogin = (req,res,next)=>{
    //if user is logged then call to next middlware or route handler.
    if(req.session.email)
    {
        next();0
    }
    else
    {
        res.redirect('/login');
    }
}

app.get('/',checkLogin,(req,res)=>{
    res.send(`<h2>Home Page</h2> Hello ${req.session.email}
    <a href='/logout'>Logout</a>`)
})

app.get('/profile',checkLogin,(req,res)=>{
    res.send(`<h2>Profile Page</h2> hello ${req.session.email}\
        <a href='/logout'>Logout</a>`)
})

app.get('/register',(req,res)=>{
    res.render('registration',{error : null})
})

app.get('/login',(req,res)=>{
    //if user is logged then only redirect to home page
    if(req.session.email)
    {
        res.redirect('/')
    }
    else
    {
        res.render('login',{error : null})
    }
})

app.post('/register',async (req,res)=>{
    const {name,email,password} = req.body
    const hasPassword = await bcrypt.hash(password,10);

    await User.create({
        username : name,
        email : email,
        password : hasPassword
    })
    res.redirect('/login')

})

app.post('/login',async(req,res)=>{
    const {email,password} = req.body
    const useremail = await User.findOne({email})
    if(!useremail){
        res.render('login',{error : 'User not found'})
    }
    const isMatch = await bcrypt.compare(password,useremail.password)
    if(!isMatch){
        res.render('login',{error : 'Invalid Password'})
    }
    else
    {
        req.session.email = useremail.email;
        res.redirect('/');
    }
})

app.get('/logout',(req,res)=>{
    req.session.destroy(()=>{
        res.redirect('/login')
    });
})