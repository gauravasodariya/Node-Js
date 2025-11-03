const mongoose  = require('mongoose')

const categoryModel = require('../models/category')
const newsModel = require('../models/news')
const userModel = require('../models/user')
const commentModel = require('../models/comment')
const settingModel = require('../models/setting')
const createError = require('../utilities/error-message')
const paginate = require('../utilities/paginate')

const index = async (req,res) => {
    // const news = await newsModel.find()
    // .populate('category',{'name' :1,'slug':1})
    // .populate('author','username')
    // .sort({createdAt : -1})

    const paginatedNews = await paginate(newsModel,{},
        req.query,{
        populate :[
            {path : 'category',select : 'name slug'},
            {path : 'author',select : 'username'}
        ],
        sort : '-createdAt'})

    res.render('index',{paginatedNews,query :req.query});
}
const articleByCategory = async (req,res,next) => {
    const category = await categoryModel.findOne({slug : req.params.name})
    if(!category){
        return next(createError('Category not found',404))
    }
    const paginatedNews = await paginate(newsModel,{category : category._id},
        req.query,{
        populate :[
            {path : 'category',select : 'name slug'},
            {path : 'author',select : 'username'}
        ],
        sort : '-createdAt'})
    res.render('category',{paginatedNews,category,query :req.query});
}
const singleArticle = async (req,res,next) => {
    const singleNews = await newsModel.findById(req.params.id)
    .populate('category',{'name' :1,'slug':1})
    .populate('author','username')
    .sort({createdAt : -1})

    if(!singleNews){
        return Next(createError('Article not found',400))
    }

    //get all comments for this article
    const comments = await commentModel.find({article:req.params.id,status : 'approved'})
    .sort('-createdAt')
    res.render('single',{singleNews,comments});
}
const search = async (req,res,next) => {
    const searchQuery = req.query.search
    const paginatedNews = await paginate(newsModel,{
        $or : [
            {title : {$regex : searchQuery,$options : 'i'}},
            {content : {$regex : searchQuery,$options : 'i'}}
        ]
       },
        req.query,{
        populate :[
            {path : 'category',select : 'name slug'},
            {path : 'author',select : 'username'}
        ],
        sort : '-createdAt'})

    res.render('search',{paginatedNews,searchQuery,query :req.query});
}
const author = async (req,res,next) => {
    const author = await userModel.findOne({_id : req.params.name})
    if(!author){
        return next(createError('Author not found',404))
    }
     const paginatedNews = await paginate(newsModel,{author : req.params.name},
        req.query,{
        populate :[
            {path : 'category',select : 'name slug'},
            {path : 'author',select : 'username'}
        ],
        sort : '-createdAt'})
    res.render('author',{paginatedNews,author,query :req.query});
}
const addComment = async(req,res,next) => { 
  try{
    const {name,email,content} = req.body;
    const comment = new commentModel({name,email,content,article:req.params.id});
    await comment.save();
    res.redirect(`/single/${req.params.id}`);
  }
  catch (error){
    return next(createError('Internal server Error',500));
  }
}

module.exports = {
    index,
    articleByCategory,
    singleArticle,
    search,
    author,
    addComment
}
 