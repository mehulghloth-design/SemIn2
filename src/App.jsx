import { useState, useEffect } from "react";
import "./App.css";
export default function App() {

 const [products, setProducts] = useState([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {

  fetch("https://fakestoreapi.com/products")
   .then(res => res.json())
   .then(data => {
    setProducts(data);
    setLoading(false);
   });

 }, []);

 if (loading) {
  return <h2>Loading...</h2>;
 }

 return (
  <div>
   <h1>Product List</h1>

   {products.map(product => (
    <div key={product.id}>
     <h3>{product.title}</h3>
     <p>Price: ${product.price}</p>
    </div>
   ))}
   <br />
   <br />
   <br />
   
<footer>
    
    <p>@ KL University   2026</p>
  </footer>
  </div>
 );
}