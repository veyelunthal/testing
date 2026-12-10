const express=require('express')

const app=express()

app.get('/hello',(req,res)=>{
    res.status(200).json({
        message:"hello velu"
    })
})
app.get('/home',(req,res)=>{
    res.status(200).json({
        message:"welcome to home"
    })
})
module.exports=app;
