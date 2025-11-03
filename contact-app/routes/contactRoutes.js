
import express from 'express';
const router=express.Router();

import {getAllContact,getContact,addContact,addContactPage,updateContactPage,updateContact,deleteContact} from '../controller/contactController.js';


//1.Home page route which are shoeing all the contacts
router.get('/',getAllContact);

//when user request for home page then getAllContact function will be autometically called.

//2. showCantacts route which is display perticular contact details
router.get('/showContact/:id',getContact);

//3. route for adding new contact
router.get('/addContact',addContactPage);

//4.route for send data to server
router.post('/addContact',addContact);

//5.route for get data(By id) for update 
router.get('/updateContact/:id',updateContactPage);

//6.route for send new updated data to server
router.post('/updateContact/:id',updateContact);

//7.route for delete contact
router.get('/deleteContact/:id',deleteContact);    

export default router; //export the router instance so that it can be imported and used in other files, like index.js to set up the server and middleware.