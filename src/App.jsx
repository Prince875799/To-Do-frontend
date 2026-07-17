import React from 'react'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import AuthContext from './context/AuthContext'
import UserContext from './context/UserContext'
import { Route, Routes } from 'react-router-dom'
import AddTask from './pages/AddTask'
import MyTasks from './pages/MyTasks'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <AuthContext>
    <UserContext>
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path='/login' element={<Login />} />
           <Route path='/register' element={< Register />} />
            <Route path='/add-task' element={<AddTask />} /> 
            <Route path='/tasks'  element={<MyTasks />}/>
            <Route path='/dashboard'  element={<Dashboard />}/>

        </Routes>
     </UserContext>
    </AuthContext>
  )
}

export default App