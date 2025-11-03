const express = require('express')
const app = express()

const path = require('path')

app.listen(3000,()=>{
    console.log('Server started on port 3000')
})

app.get('/',(req,res)=>{
    const filePath = '/users/yahoobaba/docs/report.pdf'

    // console.log('Base Name :'+path.basename(filePath))
    // console.log('directory Name :'+path.dirname(filePath))
    // console.log('extention Name :'+path.extname(filePath))

    // const parsed = path.parse(filePath);
    // console.log(parsed);

    // const fullPath = path.join(__dirname,'public','images','one.jpg');
    // console.log(fullPath);

    const absolutePath = path.resolve('publc','one.jpg') //resolve method autometically add path till our current project.
    console.log(absolutePath);
    
      
})