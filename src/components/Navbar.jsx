import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-slate-600 text-white p-4 shadow mb-4">
      <div className="container mx-auto flex justify-between">
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? "font-bold underline" : ""}
        >
          Home
        </NavLink>
        <NavLink
          to="/pastes"
          className={({ isActive }) => isActive ? "font-bold underline" : ""}
        >
          Pastes
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar