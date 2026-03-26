import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <Link to="/">Todolist</Link><br />
        <Link to="/counter-inara>y">Counter</Link><br />
        <Link to="/display">Display</Link>

    </div>
  )
}

export default Navbar