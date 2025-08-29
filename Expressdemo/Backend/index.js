const express=require("express");
const app=express();

//importing cors as middleware to allow cross origin requests
const cors=require("cors");
app.use(cors());//call of cors as middleware
app.use(express.json());
const PORT=5000;
//dummy data
const products=[{id:1,name:"Laptop",price:60000},
                {id:2,name:"Mobile",price:30000},
                {id:3,name:"Tablet",price:25000}
];

//we want to receive response from server to browser so using get method
app.get("/api/products",(req,res)=>{
    res.send(products);//res.end("Hi on browser");
});

//we want to send new product details from browser to server
app.post("/api/products",(req,res)=>{
   const {name ,price} =req.body;

   if(!name||!price)
   {
    return res.status(400).json({error:"Name and price both are required"});
   }

  //creating an object to hold new information received as request from browser 
const newProduct={id:products.length+1,
name,
price,
}

//insert new information stored in newProduct needs to write in products(existing array object)
products.push(newProduct);

//send newProducts as response also
res.status(201).json(newProduct);


});

//delete routing by id
app.delete("/api/products/:id",(req,res)=>{
const id=parseInt(req.params.id);
const index=products.findIndex((p)=>p.id===id)

if(index===-1){
  return res.status(404).json({error:"Product not found"});
}

//remove product from the list
const deleteProduct=products.splice(index,1);
res.json(deleteProduct[0]);
})



app.listen(PORT,()=>{console.log("server is listening");});