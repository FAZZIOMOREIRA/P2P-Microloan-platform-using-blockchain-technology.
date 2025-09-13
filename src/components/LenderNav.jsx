// src/components/LenderNav.jsx
import { Link } from "react-router-dom";

export default function LenderNav() {
  return (
    <nav className="flex gap-4 p-3 bg-gray-100 border-b">
      <Link to="/marketplace" className="btn">
        Marketplace
      </Link>
      <Link to="/lender" className="btn">
        Dashboard
      </Link>
      <Link to="/profile" className="btn">
        Profile
      </Link>
    </nav>
  );
}
