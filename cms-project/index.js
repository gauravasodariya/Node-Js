const express = require('express')
const app = express();

const mogoose = require('mongoose');
const path = require('path');
const exresslayouts = require('express-ejs-layouts');
const cookieParser = require('cookie-parser')
const flash = require('connect-flash');
const minifyHTML = require('express-minify-html-terser')

app.listen(3000,()=>{
    console.log('Server is started on port 3000');
    
})

const dotenv = require('dotenv');
dotenv.config();
mogoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('Database connected');
})

//middlewares
app.use(express.json({limit:'10mb'})); 
app.use(express.urlencoded({extended:true,limit:'10mb'}));
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser())
app.use(exresslayouts);
app.set('layout','layout');
app.set('view engine','ejs');
app.use(minifyHTML({
    override:      true,
    exception_url: false,
    htmlMinifier: {
        removeComments:            true,
        collapseWhitespace:        true,
        collapseBooleanAttributes: true,
        removeAttributeQuotes:     true,
        removeEmptyAttributes:     true,
        minifyJS:                  true
    }
}))

//Routes
app.use('/admin',(req,res,next)=>{
    res.locals.layout = 'admin/layout'
    next();
})
app.use('/admin',require('./routes/admin'))

app.use('/',require('./routes/frontend'))

