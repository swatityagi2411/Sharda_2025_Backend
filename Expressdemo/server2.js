const express=require("express");
const app=express();
//use of middleware to parse JSON body
app.use(express.json());

app.post("/register",(req,res)=>{ //sending request or data to server-helps to write and send
   const {username ,email}=req.body;//it will fetch request from body of request and destructure it in two variable string
   res.send(`User ${username} with email ${email} registered successfully!`);//sending response after receiving request

});

//start server
app.listen(3000,()=>{
    console.log("Server is listening");
});

