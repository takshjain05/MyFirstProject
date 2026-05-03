import { useState,useEffect } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
export function IshopeLogin(){
    const [Users,setUsers]=useState([]);
    const [cookies,setCookie,removeCookie]=useCookies();
    let navigate=useNavigate();
    const formik=useFormik({
        initialValues:{
            UserId:'',
            Password:''
        },
        onSubmit:values=>{
           for(var user of Users){
            if(user.UserId==values.UserId && user.Password==values.Password){
                alert("Login Success");
                setCookie("userid",user.UserId);
                   navigate("/deshboard");
            }
            else{
                navigate("/errorPage");
            }
           }
        }
    });
    useEffect(()=>{
        axios.get("http://localhost:4000/getusers")
        .then(response=>{
            setUsers(response.data);
        })
    },[]);
    return(
        <div>
            <h2>Login User</h2>
            <form onSubmit={formik.handleSubmit}>
            <dl>
                <dt>UserId</dt>
                <dd><input type="text" value={formik.values.UserId} onChange={formik.handleChange} name="UserId"/></dd>
                <dt>password</dt>
                <dd><input type="password" value={formik.values.Password} onChange={formik.handleChange} name="Password"/></dd>
            </dl>
            <button className="btn btn-primary" >Login</button>
            </form>
            <Link to="/register">New User</Link>
        </div>
    )
}