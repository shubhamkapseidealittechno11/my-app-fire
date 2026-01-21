import React, { useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { authContext } from '../contexts/userContext'

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const {user, logout} = useContext(authContext);
 console.log("user in navbar", user);
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="logo">MyApp</div>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <span className={`hamburger ${open ? 'open' : ''}`} />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </div>
    </header>
  )
}
