const express=require("express");//similar to require("http"); 
//const myserver=http.createServer()
const app=express();
const PORT=3000;
//simple route
app.get('/',(req,res)=>{
    res.send("Hi I a at Browser");
});
//route with different address
app.get('/about',(req,res)=>{
    res.send("You all are Welcome to Sharda University");
});
//with query parameters
app.get('/hello',(req,res)=>{
    const name=req.query.name||"Guest";
    res.send(`hello,${name}!`);
});
// with Route parameters
app.get('/hello/:name',(req,res)=>{
    const name=req.params.name||"Guest";
    res.send(`hello,${name}!`);
});

app.listen(PORT,()=>{console.log("Server is listening");});//starting the server to listen request and send responses
