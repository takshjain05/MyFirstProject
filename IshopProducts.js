import { useState,useEffect } from "react"
import { Link,useParams } from "react-router-dom"
import axios from "axios"

export function IshopProducts(){
    const [category,setCategory]=useState();
    const [products,setProducts]=useState([]);
    let params=useParams();
    useEffect(()=>{
        setCategory(params.category);
        axios.get("http://localhost:4000/getProducts")
        .then(response=>{
            setProducts(response.data);
        })
    })
    return(
        <div>
            <h1>{category} List</h1>
            <ol>
                {
                    products.map(product=>
                        <li key={product.id}>{product.title}</li>
                    )
                }
            </ol>
            <div>
                <Link to="/deshboard">Back to categories</Link>
            </div>
        </div>
    )
}