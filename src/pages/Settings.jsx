import React from 'react'
import { Link } from 'react-router-dom'
function Settings({ user }) {
  if (!user) {
    return (
      <div className="page">
        <h1>Settings</h1>
        <p>Please sign in to view and customize your settings.</p>
      </div>
    )
  }

  return (
    <div className="page settings-card">
      <h1>{user.name}'s Settings</h1>
      <p>
        Welcome to your personalized settings dashboard. Here you can manage every aspect of your account 
        and tailor the app to your preferences. Explore the sections below to customize your experience.
      </p>

      <section className="settings-section">
        <h2>Account Preferences</h2>
        <p>
          Update your username, email, and password. Keep your information secure and up to date 
          so you never lose access to your account.
        </p>
      </section>

      <section className="settings-section">
        <h2>Theme & Appearance</h2>
        <p>
          Switch between dark, light, and neon purple themes. Adjust font sizes, spacing, and 
          layout density to match your style. Your changes apply instantly across the app.
        </p>
      </section>

      <section className="settings-section">
        <h2>Notifications</h2>
        <p>
          Control alerts for messages, updates, and reminders. Choose whether to receive push 
          notifications, email summaries, or in-app banners.
        </p>
      </section>

      <section className="settings-section">
        <h2>Privacy & Security</h2>
        <p>
          Manage what information is visible to others. Enable two-factor authentication, 
          review login history, and set up recovery options for extra protection.
        </p>
      </section>

      <section className="settings-section">
        <h2>Connected Apps</h2>
        <p>
          Link external services like Google Drive, Outlook, or Dropbox. Sync your data seamlessly 
          and manage integrations from one place.
        </p>
      </section>

      <section className="settings-section">
        <h2>Advanced Options</h2>
        <p>
          Explore developer settings, API keys, and experimental features. These options give you 
          more control if you want to extend or customize the app beyond the basics.
        </p>
      </section>

      <p className="settings-footer">
        These settings are designed to give you full control over your experience. Adjust them anytime 
        to make the app feel truly yours.
      </p>
    </div>
  )
}

export default Settings
