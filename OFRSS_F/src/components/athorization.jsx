import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../css/athorization.css'
function Inserting(){
   
    let username = useRef();
    let password = useRef();
    let email = useRef();
    let navi = useNavigate();
    let [message,Setmessage] = useState('')
    function forregi(){
      navi('/')
    }


    function registering(e){
        e.preventDefault();
    let data = {
        "username":username.current.value,
        "password":password.current.value,
        "email":email.current.value
    }
   axios.post('http://127.0.0.1:8000/authentication/registration/', data)
      .then((e)=>{
        console.log(e.data, e.status);
      })
      .catch((e) => {
        console.log(e.status)
           if(e.status === 400){
            Setmessage("Your email or username is already existed")
          }
          else{
         Setmessage("Something went wrong ! try again")
          }
});

    }

    return(
<div className="form-wrap">
  <div className="form-card">
    <div className="title">
      <h2>Create account</h2>
      <p>Enter your details to register</p>
    </div>

    <form onSubmit={(e) => e.preventDefault()}>
      
      <div className="row">
        <label>Enter Email :</label>
        <input ref={email} type="email" className="input" />
      </div>

      <div className="row">
        <label>Create Username :</label>
        <input ref={username} type="text" className="input" />
      </div>

      <div className="row">
        <label>Create Password :</label>
        <input ref={password} type="password" className="input" />
      </div>

      <button className="primary-btn" onClick={registering}>
        Register
      </button>
    </form>

    <p className="helper">
      You already have an account?{" "}
      <button onClick={forregi}>Login</button>
    </p>
    {message}
  </div>
</div>

    );
}
export default Inserting;