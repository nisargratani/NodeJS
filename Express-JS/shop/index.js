const express = require("express")
const bodyParser = require("body-parser")
const path = require("path")


const admin = require("./routes/admin.js")
const shop = require("./routes/shop.js")


const app = express();

app.use(bodyParser.urlencoded({extended:false}))   

app.use('/admin',admin);  // provided path will be start from admin/add-product like that
app.use(shop);

app.use('/',(req,res,next)=>{
    res.status(404).sendFile(path.join(__dirname,'views','error.html'));
});

app.listen(3000)

