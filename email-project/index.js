const express = require('express')
const app = express()
const path = require('path')
const nodemailer = require('nodemailer')

app.listen(3000,()=>{
    console.log('Server started on port 3000')
})

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.set('view engine','ejs')

const transporter = nodemailer.createTransport({
    host : 'smtp.gmail.com',
    port : 587,
    secure : false,
    auth : {
        user : 'gauravasodariya44@gmail.com',
        pass: 'kvsmmnndtvkwhdui'
    }
})

app.get('/', (req, res)=>{
    res.render('mailPage');   
});


app.post('/send-email',async(req,res)=>{
    const {to,subject,message} = req.body;

    const mailOption = {
    from : 'gauravasodariya44@gmail.com',
    to : to,
    subject : subject,
    text : message,
    attchment : [
        {
            filename : 'data.pdf',  //we can give another name also
            path : path.join(__dirname,'files','data.pdf')
        }
        
        //to attach second file
        // {
        //     filename : 'docs.pdf',  //we can give another name also
        //     path : path.join(__dirname,'files','docs.pdf')
        // }
    ]
}
    try{
        const info = await transporter.sendMail(mailOption)
        res.json({message : 'Email send successfully ',info})
    }catch(err){
        res.status(500).json({message : 'Failed to send email ',err})
    }
})


