const express = require('express')
const app = express()
const Razorpay = require('razorpay')
const { validateWebhookSignature } = require('razorpay/dist/utils/razorpay-utils');
const { error } = require('console');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config()

app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})

app.set('view engine','ejs')
app.use(express.json())
app.use(express.static('public'))

const razorpay=new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
})

app.get('/',(req,res)=>{
    res.render('index',{key:process.env.RAZORPAY_KEY_ID})
})

//create order route
app.post('/create-order',async(req,res)=>{
    try{
        const options = {
            amount :req.body.amount*100,
            currency :"INR",
            receipt : "receipt_"+Date.now()
        }
        const order = await razorpay.orders.create(options)
        res.json(order)
    }catch(err){
        res.status(500).send({error : err.message})
    }
})

app.post('/varify-payment',(req,res)=>{
    try{
        const { razorpay_order_id,razorpay_payment_id, razorpay_signature } = req.body;
        const secret = process.env.RAZORPAY_KEY_SECRET;
        const body = razorpay_order_id+'|'+razorpay_payment_id;

        const isValidSignature = validateWebhookSignature(body, razorpay_signature, secret);

        if(isValidSignature){
            res.status(200).json({status:'ok'})
            console.log("Payment verification successfull");
            
        }else{
            res.status(400).json({ status:'verification_failed'});
            console.log("Payment verification failed");
        }
    }catch(err){
        res.status(500).send({error : err.message})
    }
})

app.get('/payment-success',(req,res)=>{
    res.sendFile(path.join(__dirname,'view/success.html'))
})