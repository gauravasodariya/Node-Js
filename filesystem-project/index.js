const express = require('express') 
const app = express()

const fs = require('fs')

app.listen(3000, () => {
    console.log('Server started on port 3000');
});

//write file
app.get('/write-file',(req,res)=>{
    fs.writeFile('./public/output.txt','This is test message',(err)=>{
        if(err){
            return res.status(500).send('Failed to write file')
        }
        res.send('File written successfully')
    })          
});

//read file
app.get('/read-file',(req,res)=>{
     fs.readFile('./public/output.txt','utf-8',(err,data)=>{
        if(err){
            return res.status(500).send('File not found')
        }
        res.setHeader('Content-Type','text/plain')
        res.send(data)
    })  
});

//appned file
app.get('/append-file',(req,res)=>{
    fs.appendFile('./public/output.txt','\nGood morning',(err)=>{
        if(err){
            return res.status(500).send('Failed to append file')
        }
        
        res.send("Content appended")
    }) 
});

//delete file 
app.get('/delete-file',(req,res)=>{
    fs.unlink('./public/output.txt',(err)=>{
        if(err){
            return res.status().send('Failed to delete file')
        }
        res.send('File deleted successfully')
    })
});

//read a folder
app.get('/read-folder',(req,res)=>{
    fs.readdir('./public',(err,files)=>{
        if(err){
            return res.status(500).send('Folder not found')
        }
        res.send(files)
    })
});

//file rename
app.get('/rename-file',(req,res)=>{
    fs.rename('./public/output.txt','./public/new-output.txt',(err)=>{
        if(err){
            return res.status(500).send('Failed to rename file')
        }
        res.send('File renamed successfully')
    })
});

//stream data
app.get('/stream-text',(req,res)=>{
    const fileStream = fs.createReadStream('./public/new-output.txt')

    fileStream.on('open',()=>{
        fileStream.pipe(res)
    })
    fileStream.on('error',()=>{
        return res.status(500).send('File nout found')
    })
})

//create folder
app.get('/create-folder',(req,res)=>{
    fs.mkdir('./public/myFolder',(err)=>{
        if(err){
            return res.status(500).send('Error in creating folder')
        }
        res.send('Folder created successfully')
    })
});

//rename folder
app.get('/rename-folder',(req,res)=>{
    fs.rename('./public/myFolder','./public/newFolder',(err)=>{
        if(err){
            return res.status(500).send('Error in rename folder')
        }
        res.send('Folder renamed successfully')
    })
});

//delete folder : method : rmdir,rm
app.get('/delete-folder',(req,res)=>{
    fs.rmdir('./public/newFolder',(err)=>{
        if(err){
            return res.status(500).send('Error in deleting folder')
        }
        res.send('Folder deleted successfully')
    })
});

//read pdf file 
app.get('/read-pdf',(req,res)=>{
    fs.readFile('./public/data.pdf',(err,data)=>{
        if(err){
            return res.status(500).send('PDF not found')
        }
        res.setHeader('Content-Type','application/pdf')
        res.send(data)
    })
})

//read JSON file  
app.get('/read-json',(req,res)=>{
    fs.readFile('./public/data.json',(err,data)=>{
    if(err){
        return res.status(500).send('JSON file not found')
    }
    res.setHeader('Content-Type','application/json')
    res.send(data)
    })
})

//write json file
app.get('/write-json',(req,res)=>{
    const newData = {
        name : 'gaurav',
        email : 'gaurav@gmail.com',
        gender : 'male',
        address : 'India'
    }
    fs.writeFile('./public/data.json',JSON.stringify(newData),(err)=>{
        if(err){
            return res.status(500).send('Error in writing JSON data')
        }
        res.send('JSON data written successfully')
    })
})


//write json file with keep existing data(append json data)
//steps : 1)read the json file
//2)convert to js object
//3)put in array and push new data
app.get('/append-json',(req,res)=>{
    const newData = {
        name : 'raj',
        email : 'raj@gmail.com',
        gender : 'male',
        address : 'India'
    }
    fs.readFile('./public/data.json',(err,data)=>{
        if(err){
            return res.status(500).send('Failed to read JSON data')
        }
        let jsondata;

        //convert json data to js object
        jsondata = JSON.parse(data)

        if(!Array.isArray(jsondata)){
            jsondata = [jsondata];
        }
        jsondata.push(newData);

    fs.writeFile('./public/data.json',JSON.stringify(jsondata),(err)=>{
            if(err){
                return res.status(500).send('Failed to write JSON data');
            }
            res.send('JSON data append successfully');
        })
       
    })
}) 

//read image file
app.get('/read-image',(req,res)=>{
    fs.readFile('./public/one.png',(err,data)=>{
        if(err){
            return res.status(500).send('Image not found')
        }
        res.setHeader('Content-Type','image/png')
        res.send(data);
    })
})

//read video file 
app.get('/read-video',(req,res)=>{
    fs.readFile('./public/earth.mp4',(err,data)=>{
        if(err){
            return res.status(500).send('Video not found')
        }
        res.setHeader('Content-Type','video/mp4')
        res.send(data);
    })
})

//getting file information of file
app.get('/file-info',(req,res)=>{
    fs.stat('./public/data.pdf',(err,stats)=>{
        if(err){
            return res.status(500).send('File not found')
        }
        res.send(stats);
    })
})

//check file is exist
app.get('/file-exist',(req,res)=>{
    fs.access('./public/data.pdf',(err)=>{
        if(err){
            return res.status(500).send('File not found')
        }
        res.send('File found');
    })
})