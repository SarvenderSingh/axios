import { useEffect, useState } from "react";
import { useNavigation, useParams } from "react-router-dom";
import axios from "axios";


const Products = () => {
    const [product, setProduct] = useState(null);
    const params = useParams();


    useEffect(() => {
        async function fetchData() {
            try{
                const response = await axios.get(`https://dummyjson.com/products/${params.id}`);
                setProduct(response.data);
            }catch(error){
                console.error("Error fetching product data:", error);
            }
        }
        fetchData();    
    } , [params.id])

console.log(product);
  return <>
  <p>
    Product Details
  </p>
  {
    product ? (
       <div className="product-card">
  <img src={product.thumbnail} alt={product.title} className="product-img"/>

  <div className="product-info">
    <h2>{product.title}</h2>
    <p className="desc">{product.description}</p>
    <p className="price">Price: ₹ {product.price}</p>
    <p className="rating">⭐ {product.rating}</p>
  </div>
</div>
            ) : <p>Loading...</p>
  }
  </>
}

export default Products;