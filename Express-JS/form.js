const express = require("express")
const bodyParser = require("body-parser")

const app = express();

app.use(bodyParser.urlencoded({extended:false}))    /// To fetch form data we can use this

app.use('/add-product',(req,res,next)=>{    
    res.send("<html><form action='/product' method='post'><input type='text' name='name'></input><button type='submit'>submit</button></form></html>")         
});

app.post('/product',(req,res,next)=>{  
    console.log(req.body)           // here we will get form data
    res.redirect("/")         
});

app.use('/',(req,res,next)=>{
    res.send("<h1>Hello from Express.js home</h1>")
});

app.listen(3000)