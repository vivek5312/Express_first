
const express=require('express');

const app=express();


app.use((req,res,next)=>{
    res.send("<h1>Server is up and running on port 3000! Ready to handle requests.s</h1>")
})

app.listen(3000);