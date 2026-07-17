import React from 'react'
import { createContext } from 'react';
import axios from 'axios'
export const authDataContext=createContext();

function AuthContext({children}) {

     let serverUrl="http://localhost:5000"
     let value={
        serverUrl,
     };
  return (
    <authDataContext.Provider value={value}>
        {children}
    </authDataContext.Provider>
  )
}

export default AuthContext