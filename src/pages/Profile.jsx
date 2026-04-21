import React from 'react'
import { Link } from 'react-router-dom'
function Profile({ user }) {
  if (!user) {
    return (
      <div className="page">
        <h1>Profile</h1>
        <p>Please sign in to view your profile.</p>
      </div>
    )
  }

  return (
    <div className="page profile-card">
      <img src={user.photo} alt="User Avatar" className="profile-avatar" />
      <h2>{user.name}</h2>
      <p>Signed in successfully</p>
    </div>
  )
}

export default Profile