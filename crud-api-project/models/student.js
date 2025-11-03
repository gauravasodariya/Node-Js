const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
     firstName : {
        type : String,
        require : true
     },
     lastName : {
        type : String,
        require : true
     },
     email : {
        type  :String,
        require : true,
        unique : true
     },
     phone : {
        type : String,
        require : true
     },
     gender :{
        type : String,
        enum :['Male','Female','Other'],
        require : true
     },
     profile_pic : {
        type : String
     }
})
//this create model(collection).mongodb autometically makes it plural(students)
const student = mongoose.model('student',studentSchema)

module.exports = student  