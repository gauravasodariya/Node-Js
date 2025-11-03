const express=require('express');
const app=express();

//listen method is used to start the server
//first parameter is port number and second is callback function
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})

// if we read the data then user send get method to server and send response by server to user
// first parameter is route and second is callback function
app.get('/',(req,res)=>{
    res.send("<h1>Hello from the other side</h1>");
    //response is display at http://localhost:3000/ 
})
//send method is used to send the response to the user in the form of string,html,json 

//nodemon:
//If you make changes in your code (like editing routes, fixing bugs),
// you have to stop the server (Ctrl+C) and run it again manually. solution is nodemon
// Whenever you save changes, it restarts the server automatically.

app.get('/about/:id',(req,res)=>{
    res.send(req.params);
})
app.get('/about/:id',(req,res)=>{
    res.send(req.params.id);
})

//we can give mupltiple parameter inside the single route
//http://localhost:3000/about/1-HarryPotter
//output is { bookId: '1', name: 'HarryPotter' }
app.get('/about/:bookId-:name',(req,res)=>{
    res.send(req.params);
});

//params is used to get the dynamic data from the url
//http://localhost:3000/about/1
//output is { id: '1' }

// A query parameter is extra information that you attach to a URL, usually after a ?.
// It’s used to send data to the server

//ex: 
// http://localhost:3000/products?category=books&page=2
// ? → starts the query string.
// category=books → key = category, value = books.
// page=2 → key = page, value = 2.
// So this means: Get me products where category is books and value is 2."


//response method


