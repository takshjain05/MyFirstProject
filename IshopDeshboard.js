import axios from "axios";
import { useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export function IshopDeshboard(){
    let navigate=useNavigate();
    const [userid,setuserid]=useState();
    const [cookies,setCookie,removeCookie]=useCookies();
    const [categories,setcategories]=useState([]);
    function loadCategories(){
        axios.get("http://127.0.0.1:4000/getCategories")
        .then(response=>{
            setcategories(response.data);
        })
    }
    useEffect(()=>{
       if(cookies["userid"]==undefined){
        navigate("/login")
       }else{ setuserid(cookies["userid"]);}
        loadCategories();
    });
    function handleClick(){
        removeCookie("userid");
        navigate("/login");
    }
    return(

        <div className="container-fluid">
           <h1>Welcome To Deshboard- {userid} <button className="btn btn-link" onClick={handleClick}>signout</button></h1>
          <h2>Produsts Categories</h2>
          <ol> 
            {
                categories.map(item=>
                    <li key={item.category}><Link to={"/Products"+item.category}>{item.category.toUppercase()}</Link></li>
                )
            }
          </ol>
        </div>
    )
}