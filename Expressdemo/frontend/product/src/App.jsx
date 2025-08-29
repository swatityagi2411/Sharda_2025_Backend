import { useEffect,useState } from "react";
import axios from "axios";

function App(){
const [products,setProducts]=useState([]);//states to receive information from server that is id,name and price
const[name,setName]=useState("");
const[price,setPrice]=useState("");
  
//fetching of products
useEffect(()=>{
fetchProducts();
},[]);

const fetchProducts=()=>
{
 axios.get("http://localhost:5000/api/products")

  .then((res)=>setProducts(res.data))
  .catch((err)=>console.error("Error fetching products:",err));

};
//sending request to server via form
//Handle form submission
const handleSubmit=(e)=>
{
  e.preventDefault();//to stop default ation

  axios.post("http://localhost:5000/api/products",{name,price:parseFloat(price)})
  .then((res)=>{
    setProducts((prev)=>[...prev,res.data]);
    setName("");
    setPrice("");
  })
  .catch((err)=>console.log(err));
};

//Handler for managing your delete request
 const handleDelete=(id)=>
 {
axios.delete('http://localhost:5000/api/products/${id}')
.then(()=>{
  setProducts((prev)=>prev.filter((p)=>p.id!==id));
}
)
.catch((err)=>console.error("error deleteing product:",err));
 }



return(
<div className="App">
<h1>List of Products</h1>
<form onSubmit={handleSubmit} style={{marginBottom:"20px"}}>
<label>Enter Product name:</label>
<input 
type="text"
placeholder="Product Name"
value={name}
onChange={(e)=>setName(e.target.value)} required/>

<label>Enter Product Price:</label>
<input 
type="text"
placeholder="Product Price"
value={price}
onChange={(e)=>setPrice(e.target.value)} required/>

<button type="submit">Add Product</button>
</form>

<ul>
{products.map((p)=>(

  <li key={p.id}>
    {p.name}- rs{p.price}
   <button onClick={()=>handleDelete(p.id)}>Delete</button>
  </li>
))}

</ul>



</div>
);

}
export default App;