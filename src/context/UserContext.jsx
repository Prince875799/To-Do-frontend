import React from 'react'
import { useState } from 'react';
import { createContext } from 'react';
import { authDataContext } from './AuthContext';
import { useEffect } from 'react';
import { useContext } from 'react';
import axios from 'axios'
export const userDataContext=createContext();
const UserContext=({children})=>{
    let [userData,setUserData]=useState("");
    let {serverUrl}=useContext(authDataContext);

    const getCurrentUser=async()=>{
        if(!serverUrl) return; // Logic check: serverUrl na ho toh request mat bhejo

        try {
            let result=await axios.get(`${serverUrl}/api/auth/profile`,
                {withCredentials:true,}
            );
            setUserData(result.data);
        } catch (error) {
            if(error.response && error.response.status==401){
                console.log("User not authenticated {Logged Out State");
            }
            else{
                console.log("Actual fetching error",error);
            }
            setUserData(null);
        }
    };



useEffect(()=>{
    getCurrentUser();
},[serverUrl]);

let value={
    userData,
    setUserData,
    getCurrentUser,
}

  return (
     <userDataContext.Provider value={value}>
        {children}
     </userDataContext.Provider>
  )
}

export default UserContext