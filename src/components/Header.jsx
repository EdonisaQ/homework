import React from 'react'
import { Link } from 'react-router-dom'

function Header({ user, onLogout }) {
  return (
    <header className="header">
      <div className="logo">My App</div>
      <nav>
        {user ? (
          <>
            <span className="welcome">Hello, {user.name}</span>
            <button className="logout" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="login-link">Login</Link>
        )}
      </nav>
    </header>
  )
}

export default Header;