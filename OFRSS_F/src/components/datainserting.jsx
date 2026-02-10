import axios from "axios";
import React, { useRef, useState, useEffect } from "react";

import Logout from "./logout";
import { useNavigate } from "react-router-dom";
import { mycontext } from "./allinone";
import { useContext } from "react";
import '../css/datainserting.css'
function Detailes_Inserting() {
  const name = useRef();
  const image = useRef();

let photo = useRef();
let [message, Setmessage] = useState();
let [checking, Setchecking] = useContext(mycontext);

let navi = useNavigate();

useEffect(() => {
  if (!checking) {
    navi("/");
  }
}, [checking]);
  function sending(e) {
    e.preventDefault();

    if (!image.current.files || image.current.files.length === 0) {
      console.log("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("name", name.current.value);
    formData.append("images", image.current.files[0]);

    const token = localStorage.getItem("token"); // you should save it at login

    axios
      .post("http://127.0.0.1:8000/inserting_detailes/inserting/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Token ${token}`,
        },
      }).then((e) => {
        if (e.status==200){
          Setmessage("data is seccussfully inserted")
        }
      }).catch((e) => {

        Setmessage("face is not recognition prepararly")
      });
  }

  return (
  <div className="emp-wrap">

  <div className="emp-logout">
    <Logout />
  </div>

  <div className="emp-card">
    <h2>Add New Employee</h2>

    <form onSubmit={sending}>
      
      <div className="emp-row">
        <label>Enter Name of Employee:</label>
        <input ref={name} type="text" className="emp-input" />
      </div>

      <div className="emp-row">
        <label>Choose one Photo:</label>
        <input ref={image} type="file" className="emp-input" />
      </div>

      <input type="submit" className="emp-btn" value="Save Employee" />
    </form> <br />
    {message}
  </div> <br />
  
</div>

  );
}

export default Detailes_Inserting;
