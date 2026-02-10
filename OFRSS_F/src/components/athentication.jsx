import axios from "axios";
import React, { useState } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { mycontext } from "./allinone";
import { useContext } from "react";
import "../css/athentication.css";

function Athentication(){
    let username = useRef();
    let password = useRef();
    let navi = useNavigate();
    let [checking,Setchecking] = useContext(mycontext)
    let [for_navigate,Setnav] = useState('Employee');
    let [message,Setmessage] = useState('')
    function forlogin(){
        navi('/inserting')
    }


    function validation(e){
        e.preventDefault();
        console.log(for_navigate)
        if (for_navigate === 'Employee'){
            let data = {
                "username":username.current.value,
                "password":password.current.value}
            axios.post('http://127.0.0.1:8000/authentication/fortakon/',data).then((e)=>{
                    
                    localStorage.setItem("token", e.data.token);
                    Setchecking(true)
                    navi('/comparasion')
            }).catch((e)=>{
                       if(e.status === 400){
            Setmessage("your password and username is doesn't match")
          }
          else{
         Setmessage("Something went wrong ! try again")
          }
            })

        }
        else{
            let data = {
                "username":username.current.value,
                "password":password.current.value}
            axios.post('http://127.0.0.1:8000/authentication/fortakon/',data).then((e)=>{
                   console.log(e.data.token)
                   localStorage.setItem("token", e.data.token);
                   Setchecking(true)
                   navi('/detailes_inserting')
            }).catch((e)=>{
                console.log(e)
            })
        }
           
    }

    return(
       <div className="login-container">
  <p className="login-title">Login</p>

  <form>
    <label>Enter username :</label>
    <input ref={username} type="text" />

    <label>Enter Password :</label>
    <input ref={password} type="password" />

    <select
      value={for_navigate}
      onChange={(e) => Setnav(e.target.value)}
    >
      <option value="Employee">For Employee</option>
      <option value="Manager">For Manager</option>
    </select>

    <input onClick={validation} type="submit" />
  </form>

  <p className="register-text">
    Don't have an account? 
    <button onClick={forlogin}>Register</button>
  </p>

  {message}
</div>

    );
}
export default Athentication;