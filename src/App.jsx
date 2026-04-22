import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import Login from './pages/Login'

function App() {
  const [user, setUser] = useState(null)

  const handleLogout = () => {
    console.log("User logged out")
    setUser(null)
  }

  return (
    <div className="app-layout">
      <Header user={user} onLogout={handleLogout} />
      <div className="main">
        <Sidebar />
        <section className="content">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/settings" element={<Settings user={user} />} />
            <Route path="/profile" element={<Profile user={user} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
          </Routes>
        </section>
      </div>
    </div>
  )
}


export default App;