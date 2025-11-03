import express from 'express';
const app = express();
const router = express.Router();

//router method is used to create a new router object in Express.js.usually used to group releted routes.
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

//use method is used to define middleware functions in Express.js. 
// app.use((req,res,next)=>{
//     console.log('midddleware function executed');
//     next(); //next() function is called to pass control to the next middleware function or router handler.
// })
//----------------------------------------------------------------------
//another method to define middleware function
// const myMiddleware = (req,res,next)=>{
//     console.log('middleware function executed :Method 2');
//     next();
// }

// router.use((req,res,next)=>{
//     console.log('Router specific middleware executed');
//     next();
// });

// router.get('/router',(req,res)=>{
//     res.send("<h2>Router Page</h2>");
// });
// app.use('/',router); //Run middleware/router when the URL starts with '/' and second parameter is the router object.
// app.get('/',(req,res)=>{
//     res.send("<h2>Home Page</h2>");
// })

// app.get('/about',(req,res)=>{
//     res.send("<h2>About Page</h2>");
// })

//-----------------------------------------------------------------------
//error handling middleware
//error base middleware are place after all the routes. so that it can catch any error that occurs in routes or other middleware functions.

app.get('/',(req,res)=>{
    res.send("<h2>Home Page</h2>");
})
app.use((req,res)=>{
    res.send("<h2>Error 404 : Page Not Found</h2>");
});

app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).send('Something broke!');
})