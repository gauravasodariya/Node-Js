const mongoose = require('mongoose')

const settingSchema = new mongoose.Schema({
    websiteTitle:{
        type:String,
        required : true
    },
    footerDescription:{
        type: String,
        require: true
    }
})
module.exports=mongoose.model('setting',settingSchema)