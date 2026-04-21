import React from 'react'
import { Link } from 'react-router-dom'
function Home({ user }) {
  if (!user) {
    return (
      <div className="page home-card">
        <h1>Welcome to Our App</h1>
        <p>
          Please sign in to unlock your personalized dashboard. Once logged in, 
          you'll be able to access your profile, customize settings, and explore 
          all features designed just for you.
        </p>

        <section className="home-section">
          <h2>Why Sign In?</h2>
          <ul>
            <li>Access your personal profile</li>
            <li>Customize your settings and themes</li>
            <li>Get support through the contact center</li>
          </ul>
        </section>
      </div>
    )
  }

  return (
    <div className="page home-card">
      <h1>Welcome Back, {user.name}!</h1>
      <p>
        This is your personalized dashboard. From here you can quickly access 
        your profile, settings, and support. Everything you need is just a click away.
      </p>

      <section className="home-section">
        <h2>Quick Links</h2>
        <ul>
          <li><strong>Profile:</strong> View and edit your account details</li>
          <li><strong>Settings:</strong> Customize your experience</li>
          <li><strong>Contact:</strong> Reach out for support</li>
        </ul>
      </section>

      <section className="home-section">
        <h2>Latest Updates</h2>
        <p>
          We've recently added new customization options in Settings and improved 
          the login flow for a smoother experience.
        </p>
      </section>

      <section className="home-section">
        <h2>Tips & Tricks</h2>
        <p>
          Try switching to the neon purple theme in Settings for a bold look, 
          or explore advanced options to unlock hidden features.
        </p>
      </section>
    </div>
  )
}

export default Home

