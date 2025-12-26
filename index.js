const express = require("express")
const app = express();

let port = 3000;

app.listen (port,()=>{

    console.log("kar")
}
)

// app.use ((req,res)=>{console.log(
//  "received")
// res.send("kar")

// });

app.get ("/",(req,res)=>{res.send("/path")})
app.get ("/search",(req,res)=>{res.send("search path")})
