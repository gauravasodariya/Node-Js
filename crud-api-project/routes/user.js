const express = require('express')
const router  = express.Router()

const User = require('../models/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const dotenv = require('dotenv')
dotenv.config();

router.post('/register',async(req,res)=>{
    try{
        const {username,email,password} = req.body
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message : 'Email already exist'})
        }
        const hashPassword = await bcrypt.hash(password,10)
        const user = new User({username,email,password : hashPassword})
        const savedUser = await user.save()
        res.json(savedUser)
    }catch(err){
        res.status(500).json({message : err.message})
    }
})

router.post('/login',async(req,res)=>{
    try{
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user){
        res.status(404).json({message : 'User not exist'})
    }
    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch){
        res.status(404).json({message : 'Password is wrong'})
    }
    //creating token if email and password is correct
    const token = jwt.sign(
        {userId : user._id,username : user.username},
        process.env.JWT_SECRET,
        {expiresIn : '1d'}     
    )
    res.json({token})
    }catch(err){
        res.status(500).json({message : err.message})
    }
})
router.post('/logout',async(req,res)=>{
    res.json({message : 'Logout successfully'})
})

module.exports = router;