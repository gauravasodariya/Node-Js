//import mongoose module to interact with MongoDB database.
import mongoose from 'mongoose';

//it is used to load environment variables from .env file into process.env.
import dotenv from 'dotenv';
dotenv.config();

// //Database connection
const connectDb=()=>{
     mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
    console.log("Database connected");
 })
}
export default connectDb; //export the connectDb function so that it can be imported and used in other files, like index.js for database connection.