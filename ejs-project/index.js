// const express=require('express');
import { name } from 'ejs';
import express from 'express';
const app=express();

//it is used to set the view engine
app.set('view engine','ejs');

app.use(express.urlencoded({extended:true})); //it is used to parse the form data so that it can be accessed in req.body

app.use(express.static('public')); //it is used to serve static files like css,js,image etc.
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
app.get('/',(req,res)=>{
    res.send('Home Page');
});
let item=['apple','banana','grapes']; //passing array to ejs file
var user = [
    {name:'Raj',age:21,city:'Bangalore'},
    {name:'Ravi',age:22,city:'Chennai'},
    {name:'Ramesh',age:23,city:'Mumbai'},
    {name:'Rahul',age:24,city:'Delhi'} //passing array of objects to ejs file
]
// res.render is used to render the ejs file
app.get('/about',(req,res)=>{
    // res.render('about',{name:'Raj',age:21,item : item});
    res.render('about',{name:'Raj',age:21,item :user});
});
app.get('/form',(req,res)=>{
    res.render('form',{message:''});
})
app.post('/submit',(req,res)=>{
    const name=req.body.myName
    const message=`Hello ${name} You submitted the form`;
    res.render('form',{message:message});
});


