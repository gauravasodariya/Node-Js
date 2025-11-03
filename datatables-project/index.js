const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const User = require('./models/user')


const app = express();
app.use(cors())
app.use(express.json())
app.use(express.static('public'));

const dotenv = require('dotenv')
dotenv.config();
//Connect mongodB
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('Database Connected')
}).catch(err =>{
    console.log(err)
})

app.listen(3000, () => {
    console.log('server started on port 3000');
});


app.get('/api/users',async(req,res)=>{
    const users = await User.find()
    res.json({data : users});
})