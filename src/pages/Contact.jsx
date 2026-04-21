import React from 'react'
import { Link } from 'react-router-dom'
function Contact() {
  return (
    <div className="page contact-card">
      <h1>Contact Support</h1>
      <p>
        Need help with your account? Our support team is here to assist you with login issues, 
        profile updates, and general questions.
      </p>

      <section className="contact-section">
        <h2>Email Us</h2>
        <p>support@myapp.com</p>
      </section>

      <section className="contact-section">
        <h2>Phone</h2>
        <p>+383 44 123 456</p>
      </section>

      <section className="contact-section">
        <h2>Live Chat</h2>
        <p>Available weekdays from 9:00 AM - 6:00 PM CET.</p>
      </section>

      <section className="contact-section">
        <h2>FAQ</h2>
        <p>
          Visit our Help Center to find answers to common questions about signing in, 
          managing your profile, and customizing settings.
        </p>
      </section>

      <section className="contact-section">
        <h2>Feedback</h2>
        <p>
          We value your opinion! Share your thoughts and suggestions to help us improve 
          your experience.
        </p>
      </section>
    </div>
  )
}

export default Contact
