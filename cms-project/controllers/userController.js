const userModel = require('../models/user')
const categoryModel = require('../models/category')
const newsModel = require('../models/news')
const settingModel = require('../models/setting')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
const {validationResult} = require('express-validator')
const createError= require('../utilities/error-message')
const fs = require('fs')

dotenv.config()

const loginPage = async(req,res) => {
    res.render('admin/login',{
        layout:false,
        errors : 0
    })
}
const adminLogin = async(req,res,next) => {

    const errors = validationResult(req);
    if(!errors.isEmpty()){
        // return res.status(400).json({errors : errors.array()})
        return res.render('admin/login',{
        layout:false,
        errors : errors.array()
    })

    }
    const {email,password} = req.body
    try{
        const user = await userModel.findOne({email})
        if(!user){
            return next(createError('Invalid Email or Password',401))
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return next(createError('Invalid Email or Password',401))
        }
        const token = jwt.sign({
            id : user._id,
            role : user.role,
            username : user.username
        },process.env.JWT_SECRET,{expiresIn:'5h'})
        res.cookie('token',token,{
            httpOnly: true,
            maxAge : 5*60*60*1000
        })
        res.redirect('/admin/dashboard')
    }catch(err){
        // res.status(500).send('Internal server error')
        next(err)
    }
}
const logout = (req,res) => {
   res.clearCookie('token');
   res.redirect('/admin')
}

const dashboard = async(req,res) => {
    try{
        let articleCount;
        if(req.role=='author'){
            articleCount = await newsModel.countDocuments({author : req.id})

        }else{
            articleCount = await newsModel.countDocuments()

        }
        const categoryCount = await categoryModel.countDocuments()
        const userCount = await userModel.countDocuments()

        res.render('admin/dashboard',{
            role : req.role,
            username : req.username,
            articleCount,
            categoryCount,
            userCount
        })
    }catch(err){
        res.status(500).send('Internal server error')
    }
}
const settings = async(req,res) => {
    const settings = await settingModel.findOne()
    res.render('admin/settings',{role:req.role,settings})
}

const saveSettings = async(req,res,next)=>{
    const {websiteTitle,footerDescription} = req.body
    try{
        let setting = await settingModel.findOne()
        if (!setting) {
            setting = new  settingModel()
        }
        setting.websiteTitle = websiteTitle
        setting.footerDescription = footerDescription

        await setting.save()
        res.redirect('/admin/settings')
    }catch(err){
        // res.status(500).send('Internal server error')
        next(err)
    }
}

const allUsers = async(req,res) => {
    const users = await userModel.find()
    res.render('admin/users',{users,role:req.role})
}
const addUserPage = async(req,res) => {
    res.render('admin/users/create',{role:req.role,errors : 0})
}
const addUser = async(req,res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.render('admin/users/create',{
            role:req.role,
            errors : errors.array()})
    }
    await userModel.create(req.body)
    res.redirect('/admin/users')
}
const updateUserPage = async(req,res,next) => {
    const id = req.params.id
    try{
      const user = await userModel.findById(id)
      if(!user){
        return next(createError('User not found',404))
      }
      res.render('admin/users/update',{user,role:req.role,errors : 0})
    }catch(err){
    //    res.status(500).send('Internal server error');
    next(err)
    }
}
const updateUser = async(req,res,next) => {
    const id = req.params.id;
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.render('admin/users/update',{
            user : req.body, 
            role:req.role,
            errors : errors.array()})
    }
    try{
        const user = await userModel.findByIdAndUpdate(id,req.body)
        if(!user){
            return next(createError('User not found',404))
        }
        res.redirect('/admin/users')
    }catch(err){
        // res.status(500).send('Internal server error')
        next(err)
    }
}
const deleteUser = async(req,res,next) => {
    const id = req.params.id;
    try{
        const user = await userModel.findById(id)
        if(!user){
            return next(createError('User not found',404))
        }
        const article = await newsModel.findOne({author : id})
        if(article){
            return res.status(400).json({success : false,message : 'This User is associated with article'})
        }
        await user.deleteOne()
        res.json({success : true})
    }catch(err){
        next(err)
    }
}
module.exports = {
    loginPage,
    adminLogin,
    logout,
    dashboard,
    settings,
    saveSettings,
    allUsers,
    addUserPage,
    addUser,
    updateUserPage,
    updateUser,
    deleteUser
}
