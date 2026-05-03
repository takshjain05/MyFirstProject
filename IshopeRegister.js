import axios from "axios";
import { Formik, useFormik } from "formik";
import { useState,useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

export function IshopeRegister(){
     let nevigate=useNavigate();
    function handleButtonClick(){
      
       nevigate("/login ");
    }
    const formik=useFormik({
        initialValues:{
            UserId:'',
            UserName:'',
            Password:'',
            Age:0,
            Mobile:'',
            Subscribd:true  
        },
        onSubmit:values=>{
            axios.post("http://localhost:4000/registerUser",values);
            alert("Registerd SuccessFully");
            nevigate("/login")
        }
    })
    return(
        <div className="container-fluid">
         <h1>register New User</h1>
         <form onSubmit={formik.handleSubmit}>
           <dl>
            <dt>UserId </dt>
            <dd><input type="text" value={formik.values.UserId} onChange={formik.handleChange} name="UserId" /></dd>
            <dt>UserName </dt>
            <dd><input type="text" value={formik.values.UserName}  onChange={formik.handleChange} name="UserName" /></dd>
            <dt>Password </dt>
            <dd><input type="password" value={formik.values.Password}  onChange={formik.handleChange} name="Password" /></dd>
            <dt>Age </dt>
            <dd><input type="text" value={formik.values.Age}   onChange={formik.handleChange} name="Age" /></dd>
            <dt>Mobile </dt>
            <dd><input type="text" value={formik.values.Mobile}  onChange={formik.handleChange} name="Mobile"/></dd>
            <dt>Subscribd </dt>
            <dd className="form-switch"><input className="form-check-input" type="checkbox"  onChange={formik.handleChange} checked={formik.values.Subscribd} name="Subscribd" />Yes</dd>
           </dl>
           <button className="btn btn-primary" >Register</button>
         </form>
         <Link to="/login">Already have account ?</Link>
        </div>
    )
}