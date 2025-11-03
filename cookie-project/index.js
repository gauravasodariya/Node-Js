const express = require('express')
const app = express()

const cookieParser = require('cookie-parser')

app.listen(3000,()=>{
    console.log('Server is started on port 3000');
})

app.use(cookieParser())
app.use(cookieParser('mysecretkey123'))

app.get('/',(req,res)=>{
    var home = 'Home Page'
    const username = req.cookies.username
    if(!username)
    {
        res.send(`${home} : No cookie found`)
    }
    else
    {
        res.send(`${home} : Cookie found - ${username}`)
    }
})

app.get('/set-cookie',(req,res)=>{
    res.cookie('username','Gaurav',
        {
            maxAge : 1000*60*60*24,
            httpOnly : true,
            signed : true 
        })
        res.send('<h3>Cookie has been set</h3>')
})

app.get('/get-cookie',(req,res)=>{
    // const username = req.cookies.username
    const username = req.signedCookies.username //for signed cookie
    if(!username)
    {
        res.send('No cookie found')
    }
    else
    {
        res.send(`Cookie found : ${username}`)   
    }
})

app.get('/delete-cookie',(req,res)=>{
    res.clearCookie('username');
    res.send('Cookie has been deleted')
})