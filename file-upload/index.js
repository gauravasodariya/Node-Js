const { error } = require('console')
const express = require('express')
const app=express()

const multer = require('multer') 
const path = require('path')

app.listen(3000,()=>{
    console.log('server started on port 3000')
})

app.set('view engine', 'ejs'); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: false })); 

const storage = multer.diskStorage({ //diskStorage is used to store file on disK

    destination:(req,file,cb) => {
        cb(null,'./uploads');
    },
    filename :(req,file,cb) => {
        const newFileName=Date.now()+path.extname(file.originalname);
        cb(null,newFileName);    
    }
})

//code to only all image file allowed to upload
// if(file.mimetype.startsWith('image/'))

const fileFilter = (req,file,cb)=>{
//condition in if only jpg,png is allowed
    if(file.mimetype == 'image/jpeg' || file.mimetype=='image/png')
    {
        cb(null,true);
    }
    else
    {
        cb(new Error('Only images are allowed'),false)
    }
}

const upload = multer({
    storage : storage, 
    limits : {
        fileSize : 1024*1024*3
    },
    // fileFilter : fileFilter
})

app.get('/',(req,res)=>{
   res.render('form');
})

//for upload single file
// app.post('/submit',upload.single('userfile'),(req, res) => {
//     if(!req.file || req.file.length == 0)
//     {
//         res.status(400).send('No file uploaded')
//     }
//     res.send(req.file); 
// },(error,req,res,next)=>{
//     if(error instanceof multer.MulterError)
//     {
//         return res.status(400).send(`Multer error : ${error.message}`);
//     }
//     else if(error)
//     {
//         res.status(500).send(`Something went wrong : ${error,message}`)
//     }
//     next();
// });


//for upload multiple file(3),for this we add attribute named multiple="multiple" in form.ejs in file field.
app.post('/submit',upload.array('userfile',3),(req, res) => {
    if(!req.file || req.files.length == 0)
    {
        res.status(400).send('No file uploaded')
    }
    res.send(req.file); 
},(error,req,res,next)=>{
    if(error instanceof multer.MulterError) 
    {
        return res.status(400).send(`Multer error : ${error.message}`);
    }
    else if(error)
    {
        res.status(500).send(`Something went wrong : ${error,message}`) 
    }
    next();
});

