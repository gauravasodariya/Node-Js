const express = require('express')
const app = express()

const session = require('express-session')
const mongoStore = require('connect-mongo')  

app.use(session({
    secret:'secretpassword',
    resave:false,
    saveUninitialized : false,
    store : mongoStore.create({
        mongoUrl : 'mongodb+srv://gaurav:hello@cluster0.rcvh7rp.mongodb.net/contact-crud?retryWrites=true&w=majority',
        collectionName : 'users'
    }),
    cookie : {maxAge : 1000*60*60*24} 
}))

app.listen(3000,()=>{
    console.log('Server is started on port 3000');
})


app.get('/',(req,res)=>{
    if(req.session.username){
        res.send(`<h2>Username from session is : ${req.session.username}</h2>`)
    }
    else{
        res.send('<h2>No username is found in session</h2>')
    }
})



app.get('/set-username',(req,res)=>{
    req.session.username = 'Yahoo baba'
    res.send('<h2>Username has been set in session</h2')
})

app.get('/destroy',(req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            res.status(500).send('Failed to destroy session')
        }
        res.send('<h2>Session destroy successfully</h2>')
    });
})

app.get('/get-username',(req,res)=>{
    if(req.session.username){
        res.send(`<h2>Username from session is : ${req.session.username}</h2>`)
    }
    else{
        res.send('<h2>No username is found in session</h2>')
    }
})