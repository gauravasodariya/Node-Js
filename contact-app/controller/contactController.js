import contact from '../models/contact.js'; //import the contact model to interact with the contacts collection in the database.


import mongoose from 'mongoose';

export const getAllContact=async( req,res)=>{
    // const contacts=await contact.find()

    const {page=1,limit=3}=req.query;
    const option ={
        page : parseInt(page),
        limit :parseInt(limit)
    };
    const result = await contact.paginate({},option) //paginate method is provided by mongoose-paginate-v2 to fetch paginated results.
    
    // res.send(result);

    res.render('home',{
        contacts:result.docs,
        totalPages:result.totalPages,
        currentPage:result.page,   
        pagecount:result.pagingCounter,
        hasPrevPage:result.hasPrevPage,
        hasNextPage:result.hasNextPage,
        prevPage:result.prevPage,
        nextPage:result.nextPage,
    })


};
//export the getContact function to be used in other files, such as contactRoutes.js for handling the home page route.

export const getContact = async( req,res)=>{
    //this checks if the provided id is a valid MongoDB ObjectId.
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        
    }
    try{
    const contacts=await contact.findById(req.params.id);
    if(!contacts){
        res.render('404',{message:'Contact not found'});
    }
    res.render('showContact',{contacts});
    }catch(error){
        res.render('500',{message:error}); 
    }
}
export const addContactPage = async(req,res)=>{
    res.render('addContact');   
}

export const addContact= async ( req,res)=>{
        await contact.create({
        firstName:req.body.first_name,
        lastName:req.body.last_name,
        email:req.body.email,
        phone:req.body.phone,
        address:req.body.address
    })
        res.redirect('/');
}

export const updateContactPage = async ( req,res)=>{
    const contacts=await contact.findById(req.params.id);
    res.render('updateContact',{contacts}); 
}

export const updateContact = async ( req,res)=>{
    //req.body is only used when in form name attribute and in contact schema column name are same.
    // await contact.findByIdAndUpdate(req.params.id,req.body)
    
    await contact.findByIdAndUpdate(req.params.id,{
        firstName:req.body.first_name,
        lastName:req.body.last_name,
        email:req.body.email,
        phone:req.body.phone,
        address:req.body.address
    })
    res.redirect('/');
}

export const deleteContact = async( req,res)=>{
    await contact.findByIdAndDelete(req.params.id).then(()=>{
        res.redirect('/');
    }).catch((err)=>{
        console.log("Error in deleting contact",err);
    });
} 