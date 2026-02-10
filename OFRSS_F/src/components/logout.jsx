import React from "react";
import { useNavigate } from "react-router-dom";
import { mycontext } from "./allinone";
import { useContext } from "react";
function Logout(){
    let navi = useNavigate();
     let [checking,Setchecking] = useContext(mycontext); 
    return (
        <div>
            <button onClick={
                ()=>{
                    navi('/')
                    Setchecking(false)
                    localStorage.removeItem("token");
                }
            }>Logout</button>
        </div>
    );
}
export default Logout;