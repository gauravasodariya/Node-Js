const express = require('express')
const multer = require('multer')
const xlsx = require('xlsx')
const path = require('path')
const ejs = require('ejs')

const app = express()

app.set('view engine','ejs')


app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})

const upload = multer({
    dest : 'uploads/'
})
app.get('',(req,res)=>{
    res.render('excel')
})

app.post('/upload-excel',upload.single('excelFile'),(req,res)=>{
    const filePath = path.join(__dirname,'uploads',req.file.filename)

    const workbook = xlsx.readFile(filePath)
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    const data = xlsx.utils.sheet_to_json(worksheet)

    res.json({
        message :'Excel file uploaded successfully',
        data
    })
})

//export excel file(write data into excel file)
app.get('/export-excel',(req,res)=>{
    const data = [
        {name : 'raj',age : '30',city : 'india'},
        {name : 'ravi',age : '25',city : 'india'},
        {name : 'tarun',age : '32',city : 'india'},
        {name : 'sahil',age : '22',city : 'india'}
    ]
   const worksheet= xlsx.utils.json_to_sheet(data);
   const workbook = xlsx.utils.book_new();
   xlsx.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    const excelBuffer = xlsx.write(workbook, { bookType: 'xlsx', type: 'buffer' });    
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=data.xlsx');
    res.send(excelBuffer)})
