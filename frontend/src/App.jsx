import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import UserProfile from './pages/Usersprofile'
import Create from './pages/Createpost'
import Profile from './pages/profile'

function App() {
  

  return (
      <Router>
          <Routes>
              <Route path='' element={<Login/>}/>
              <Route path='/register' element={<Register/>}/>
              <Route path='/profile/users/:username' element={<UserProfile/>}/>
              <Route path='/create' element={<Create/>}/>
              <Route path='/profile' element={<Profile/>}/>
              
          </Routes>
      </Router>
  )
}

export default App
