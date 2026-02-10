import axios from "axios";
import React, { useRef, useState, useEffect } from "react";
import Logout from "./logout";
import { useNavigate } from "react-router-dom";
import { mycontext } from "./allinone";
import { useContext } from "react";
import '../css/comparasion.css'
function Comparasion() {

let photo = useRef();
let [message, Setmessage] = useState();
let [checking, Setchecking] = useContext(mycontext);

let navi = useNavigate();

useEffect(() => {
  if (!checking) {
    navi("/");
  }
}, [checking]);









 function handleChange() {
  const data = new FormData();
  data.append("photo", photo.current.files[0]);

  const token = localStorage.getItem("token");
  

  axios
    .post(
      "http://127.0.0.1:8000/detailes_validations/inserting/",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Token ${token}`,
        },
      }
    )
    .then((res) => {
      console.log("SUCCESS >>>", res.status, res.data);
      Setmessage("you have the access");
      setTimeout(() => Setmessage(""), 20000);
    })
    .catch((err) => {
      console.log("ERROR >>>", err.response?.status, err.response?.data || err.message);
      Setmessage("face is not recognition");
      setTimeout(() => Setmessage(""), 20000);
    });
}

  return (
    <div className="capture-wrap">

  <div className="logout-btn">
    <Logout />
  </div>

  <div className="capture-box">
    <form>
      <label>
        &#128247; Provide Your Face Here:
        <br />
        <input ref={photo} onChange={handleChange} type="file" />
      </label><br />
      {message}
    </form>
  </div>

</div>

  );
}

export default Comparasion;
