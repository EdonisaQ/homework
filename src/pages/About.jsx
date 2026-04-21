import React from 'react'
import { Link } from 'react-router-dom'
function About() {
  return (
    <div className="page about-card">
      <h1>About Us</h1>
      <p>
        This application was built to provide a clean, modern dashboard experience 
        where users can sign in, manage their profile, and customize settings. 
        Our goal is to combine simplicity with a cinematic, polished design.
      </p>

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          We believe that technology should feel intuitive and visually appealing. 
          That's why we designed this app with a focus on responsive layouts, 
          smooth interactions, and a theme that adapts to your preferences.
        </p>
      </section>

      <section className="about-section">
        <h2>What We Offer</h2>
        <ul>
          <li>Secure login and personalized profiles</li>
          <li>Customizable settings with theme options</li>
          <li>Integrated contact and support features</li>
          <li>Modern UI with neon accents and responsive design</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Our Vision</h2>
        <p>
          We aim to create a platform that feels both professional and personal. 
          Whether you're managing your account, exploring settings, or reaching out 
          for support, the experience should be seamless and enjoyable.
        </p>
      </section>

      <p className="about-footer">
        Thank you for being part of our journey. We're constantly improving and 
        adding new features to make your experience even better.
      </p>
    </div>
  )
}

export default About
