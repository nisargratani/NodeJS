const http = require("http")
const express = require("express")

const app = express();

app.use((req,res,next)=>{
    console.log("Im in the middleware");
    next()          // allow the next middleware to execute
});

app.use('/learning',(req,res,next)=>{    // use is for both get and post if you want only post then app.post and for get app.get
    console.log("Im in the second middleware and path is learning");
    res.send("<h1>Hello from Express.js learning</h1>")         // res.redirect('/') use for change page(routing)
});

app.use('/',(req,res,next)=>{
    console.log("Im in the second middleware and path is home");
    res.send("<h1>Hello from Express.js home</h1>")
});

app.listen(3000)