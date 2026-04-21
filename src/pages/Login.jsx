import React, { useState } from 'react'
import { Link } from 'react-router-dom'
function Login({ setUser }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log("Login attempt:", { username, password })

    if (username === 'edonisa' && password === 'password123') {
      console.log("Login successful for:", username)
      setError('')
      setSuccessMessage(`Welcome back, ${username}!`)
      setUser({ name: username, photo: '/prf.webp' }) 
    } else {
      console.log("Error: Invalid credentials")
      setSuccessMessage('')
      setError('Invalid username or password')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Sign In</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        {error && <p className="error">{error}</p>}
        {successMessage && <p className="success">{successMessage}</p>}
      </div>
    </div>
  )
}

export default Login;