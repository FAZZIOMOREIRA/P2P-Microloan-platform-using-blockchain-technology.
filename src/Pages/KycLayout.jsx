// src/Pages/KycLayout.jsx
import { Outlet, Link } from "react-router-dom";
import "../index.css";

export default function KycLayout({ role }) {
const menus = {
  borrower: [{ to: "/borrower/profile", label: "⬅ Back" }],
  lender: [{ to: "/lender/profile", label: "⬅ Back" }],
  profile: [{ to: "/profile", label: "⬅ Back" }], // ✅ add this
};


  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul>
          {menus[role]?.map((item) => (
            <li key={item.to}>
              <Link className="btn-back" to={item.to}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main">
        <div className="main-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
