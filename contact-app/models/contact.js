import mongoose from 'mongoose'; //import mongoose module to define schema and interact with MongoDB database.

//we import mongoose-paginate-v2 to add pagination capabilities to our contact schema.mongoose-paginate-v2 is a popular pagination plugin for Mongoose.
import mongoosePaginate from 'mongoose-paginate-v2';


const contactSchema=new mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    phone:String,
    address:String
});

contactSchema.plugin(mongoosePaginate); //pluging method is used to add the pagination functionality to the contactSchema.
const contact=mongoose.model('Contact',contactSchema);

export default contact;