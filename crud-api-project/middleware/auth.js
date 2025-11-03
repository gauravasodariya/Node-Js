//code to check user is authenticate or not ,if authenticated then it can access all student routes


const jwt = require('jsonwebtoken')
const User = require('../models/user')
const dotenv = require('dotenv')
dotenv.config();
//create middleware for check user is authenticated via token
const auth = async (req,res,next)=>{
    try{
        const header = req.headers['authorization']
        if(typeof header !='undefined'){
            const bearer = header.split(' ')
            const token =  bearer[1];
            const user = jwt.verify(token,process.env.JWT_SECRET)

            req.token = user;
            next()
        }
        else{
           res.status(401).json({message : 'No token provided'})
        }
    }
    catch(err){
        res.status(403).json({message : 'Invalid or exprired token'});
    }
}
module.exports = auth