import React, { createContext } from "react";
import Athentication from "./athentication";
import Inserting from "./athorization";
import { Router } from "react-router-dom";
import { useState } from "react";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import Detailes_Inserting from "./datainserting";
import Comparasion from "./comparision";
import { useContext } from "react";
export const mycontext = createContext(false);
function Allinone(){
    

    let [checking,Setchecking] = useState(false); //#state to global

    return (
        <div>
            <mycontext.Provider value={[checking,Setchecking]} >
            <Routes>
                <Route path="/" element={<Athentication />} />
                <Route path="/inserting" element ={<Inserting />} />
                <Route path='/detailes_inserting' element={<Detailes_Inserting />} />
                <Route path="/comparasion" element={<Comparasion />} />
            </Routes>
              </mycontext.Provider>
        </div>
    )
}
export default Allinone;