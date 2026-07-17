import React from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import AddTask from '../components/AddTask';
import RecentTask from '../components/RecentTask';
import { useState } from 'react';
import { useContext } from 'react';
function Home() {
  
  

  return (
   
    <div className="min-h-screen bg-gray-100">
      
      <Navbar />
      <RecentTask />
      <div className="max-w-6xl mx-auto p-5">
         <Card />
      </div> 
      
      {/* <AddTask/> */}
      
    </div>
  );
};




export default Home