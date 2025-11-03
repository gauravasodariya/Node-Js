const categoryModel = require('../models/category')
const newsModel = require('../models/news')
const createError= require('../utilities/error-message')
const {validationResult} = require('express-validator')


const allCategory = async(req,res) => {
    const categories = await categoryModel.find() 
    res.render('admin/categories',{categories,role:req.role})
}
const addCategoryPage = async(req,res) => {
    res.render('admin/categories/create',{role:req.role,errors : 0})
}
const addCategory = async(req,res,next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.render('admin/categories/create',{
            role:req.role,
            errors : errors.array()})
    }
    try{
        await categoryModel.create(req.body)
        res.redirect('/admin/category')
    }catch(err){
        // res.status(400).send(err)
        next(err)
    }
}
const updatCategoryPage = async(req,res) => {
    const id = req.params.id
    const category = await categoryModel.findById(id)
    if(!category){
        return next(createError('Category not found',404))
    }
    res.render('admin/categories/update',{category,role:req.role,errors : 0})
}
const updatCategory = async(req,res,next) => {
    const id = req.params.id
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        const category = await categoryModel.findById(id)
        return res.render('admin/categories/update',{
            category,
            role:req.role,
            errors : errors.array()})
        }
    try{
        const category = await categoryModel.findById(id)
        if(!category){
            return next(createError('Category not found', 404))
        }
        category.name = req.body.name
        category.description = req.body.description
        await category.save()
        res.redirect('/admin/category')
    }catch(err){
        // res.status(400).send(err)
        next(err)
    }
}
const deletCategory = async(req,res,next) => {
    const id = req.params.id
    try{
        const category = await categoryModel.findById(id)
        if(!category){
            return next(createError('Category not found',404))
        }
        const article = await newsModel.findOne({category : id})
        if(article){
            return res.status(400).json({success : false,message : 'This category is associated with an article'});
        }
        await category.deleteOne()
        res.json({success:true})
    }catch(err){
        next(err)
    }
}
module.exports = {
    allCategory,
    addCategoryPage,
    addCategory,
    updatCategoryPage,
    updatCategory,
    deletCategory
}
