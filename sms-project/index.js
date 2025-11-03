const express = require('express')
const app = express()
const path = require('path')
const twilio = require('twilio')

const dotenv = require('dotenv')
dotenv.config();

app.listen(3000,()=>{
    console.log('Server started on port 3000')
})

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.set('view engine','ejs')

const accountId = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN

const client = new twilio(accountId,authToken)

app.get('/',(req,res)=>{
    res.render('smsPage');
})

app.post('/send-sms',async(req,res)=>{
    const {phone,message} = req.body; 

    try{
        const result = await client.messages.create({
            body: message,
            from : process.env.TWILIO_PHONE_NUMBER,
            to : phone
        })

        res.status(200).json({sid : result.sid, message : 'SMS send successfully'})
    }catch(err){
        res.status(500).json({message : 'Failed to send SMS'})
    }
})