// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar1() {
  return (
    <nav className="navbar1">
      <h2 className="logo1">LENDLEDGER</h2>
      <ul className="menu1">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Sign up</Link></li>
      </ul>
    </nav>
  );
}

