import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar ()
{
    const linkClass = ( { isActive } ) =>
        `rounded-xl px-4 py-2 text-sm font-medium transition ${ isActive ? "bg-black text-white" : "bg-gray-100"
        }`

    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex items-center justify-between max-w-6xl px-4 py-4">
             <div className="flex items-center gap-3">
 <div className="flex items-center gap-3">
  {/* React SVG Icon */}
  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-100">
    <svg
      className="w-6 h-6 text-blue-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="4.5" />
      <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(120 12 12)" />
    </svg>
  </div>

  {/* Text */}
  <div className="leading-tight">
    <h1 className="text-sm font-semibold text-gray-900">
      My React App
    </h1>
    <p className="text-xs text-gray-500">
      React Router + Tailwind
    </p>
  </div>
</div>
</div>

                <nav className="flex gap-2">
                    <NavLink to="/" className={ linkClass }>Home</NavLink>
                    <NavLink to="/about" className={ linkClass }>About</NavLink>
                    <NavLink to="/contact" className={ linkClass }>Contact</NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Navbar;