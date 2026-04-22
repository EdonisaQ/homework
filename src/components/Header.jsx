import React from 'react'
import { Link } from 'react-router-dom'

function Header({ user, onLogout }) {
  let navContent
  if (user) {
    navContent = (
      <>
        <span className="welcome">Hello, {user.name}</span>
        <button className="logout" onClick={onLogout}>Logout</button>
      </>
    )
  } else {
    navContent = (
      <Link to="/login" className="login-link">Login</Link>
    )
  }
  return (
    <header className="header">
      <div className="logo">My App</div>
      <nav>
        {navContent}
      </nav>
    </header>
  )
}

export default Header