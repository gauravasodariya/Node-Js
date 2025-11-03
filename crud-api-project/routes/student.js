const express = require('express')
const router = express.Router() //create router object to handle routes for student.


const Student = require('../models/student') //loads the student models,so we can interact with student collection

const multer  = require('multer') //multer is nodejs middleware used for handling file uploads in express app.
//it helps you receive files from forms and save them on your server or memory.

const path = require('path') //helps you work with folder path in a way that works on all operating system.

const fs = require('fs') //it allows you to read,write,delete,rename  files/folder.

//diskstorage is specifically saves file to your servers disk.it tells multer where to save files and what filename to use.
//parameter : req - request object contains form data,etc.
// file - an object with information about the uploaded file,ex : originalname,filetype,size.
//cb - it is callback function first argument is error(null if no error) and second argument is destination path
const storage  = multer.diskStorage({
    destination : (req,file,cb)=>{
        cb(null,'./uploads')
    },
    filename : (req,file,cb)=>{
        const newFilename = Date.now()+
        '-'+file.originalname
        cb(null,newFilename)
    }
})

//this is custom function you gives to multer to control which files are allowed.
const fileFilter = (req,file,cb)=>{
    if(file.mimetype.startsWith('image/')){
        cb(null,true) //callback function you must call to accept or reject the file.here accept the file (no error)
    }
    else{
        cb(new Error('Only imags are allolwed'),false) //if file is not image,we reject it.
    }
}
//we create middleware named upload.you use it in your routes to handle file uploads.
const upload = multer({
    storage : storage,
    fileFilter : fileFilter,
    limit : 1024*1024*5
})

//http://localhost:3000>page=1&limit=3
//get all student record
router.get('/',async(req,res)=>{
    try{
        const search = req.query.search || ''
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 2

        const skip = (page-1)*limit;

        const query = {
            $or :[
                {firstName : {$regex : search, $options: 'i'}},
                {lastName :  {$regex : search, $options: 'i'}}
            ]
        }

        const total = await Student.countDocuments(query)


        const students = await Student.find(query).skip(skip).limit(limit);

        res.json({
            total,
            page,
            limit,
            totalPages:Math.ceil(total/limit),
            students
        })
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
})

//get single student record
router.get('/:id',async(req,res)=>{
    try{
        const student = await Student.findById(req.params.id)
        if(!student)
        {
            res.status(400).json({message : 'Student not found'})
        }
        res.json(student)

    }
    catch(err){
        res.status(500).json({message : err.message})
    }
})

//add new student
router.post('/',upload.single('profile_pic'),async(req,res)=>{
    try{
       const student = new Student(req.body)
       if(req.file){
        student.profile_pic  = req.file.filename
       }
       const newStudent = await student.save()
       res.status(201).json({newStudent})
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
})

//update student record
router.put('/:id',upload.single('profile_pic'),async(req,res)=>{
    try{
        const existingStudent = await Student.findById(req.params.id)
        if(!existingStudent){
            if(req.file){
                const filepath = path.join('./uploads',req,file.filename)
                fs.unlink(filepath,(err)=>{
                    if(err){
                        console.log('Failed to delete image : ',err);
                    }
                })
            }
            res.status(400).json({message : 'Student not found'})
        }
        if(req.file){
            if(existingStudent.profile_pic){
            const oldfilePath = path.join('./uploads',existingStudent.profile_pic)

            //unlink function is used to delete file from system.it has two paramter: path- the file path you want to delete,callback - function that run after the delettion attempt.
            fs.unlink(oldfilePath,(err)=>{
                if(err){
                    console.log(`Failed to delete old image : ${err}`);                
                }
            })
        }
        req.body.profile_pic = req.file.filename;
        }
        const student = await Student.findByIdAndUpdate(req.params.id,req.body,
        {new : true}) //this tells mongoose to return the updated docuements,not the old one.
        { 
            if(!student){
                res.status(400).json({message : 'Student not found'})
            }
            res.json(student)
        }
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
})

//delete student record
router.delete('/:id',async(req,res)=>{
    try{
        const student = await Student.findByIdAndDelete(req.params.id)
        if(!student)
        {
            res.status(400).json({message : 'Student not found'})
        }
        if(student.profile_pic){
            const filePath = path.join('./uploads',student.profile_pic)
            fs.unlink(filePath,(err)=>{
                if(err){
                    console.log(`Failed to delete : ${err}`);                
                }
            })
        }
        res.json({message : 'Student deleted successfully'})
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
})

module.exports = router