const express = require('express')
const app = express()

const passport = require('passport')
const google = require('./auth/google')  
const session = require('express-session');

//session setup
app.use(session({
    secret : 'mySecret',
    resave : false,
    saveUninitialized : true
}))
app.use(passport.initialize())
app.use(passport.session())


app.listen(3000,()=>{
    console.log('Server is started on port 3000')
})

app.get('/',(req,res)=>{
    res.send('<a href="/auth/google">Login with Google</a>')
})

app.get('/auth/google',passport.authenticate('google',
    {scope : ['profile','email']}));

app.get('/auth/google/callback',
    passport.authenticate('google',
    {
        failureRedirect:'/',
        successRedirect : '/profile'
    }
))

app.get('/profile',(req,res)=>{
    if(!req.isAuthenticated()){
        return res.redirect('/')
    }  
    res.send(`<h2>Welcom ${req.user.displayName}</h2>
        <img src="${req.user.photos[0].value}">
        <a href='/logout'>Logout</a>`)
})

app.get('/logout',(req,res)=>{
    req.logOut(()=>{
        res.redirect('/');
    });
})
