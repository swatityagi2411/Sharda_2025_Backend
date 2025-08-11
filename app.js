const http=require('http');
const PORT=3000;
const fs=require('fs');

const myServer=http.createServer((req,res)=>{
    console.log("Request Received");
    switch(req.url)
    {
        case '/':fs.readFile('./pages/index.html',(err,data)=>{
            res.end(data);

        })
            
        break;
        case '/login':fs.readFile('./pages/login.html',(err,data)=>{
            res.end(data);

        })
    
        break;
        case '/profile':res.end("Profile page");
        break;
    }
});

myServer.listen(PORT,()=>{console.log("Server is listening")});