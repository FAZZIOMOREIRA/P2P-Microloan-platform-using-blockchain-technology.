
// src/Pages/Layout2.jsx
import { Outlet, Link } from "react-router-dom";
import "../index.css";

export default function Layout2({ role }) {
  const menus = {
    borrower: [
      { to: "/borrower", label: "📊 Dashboard" },
      { to: "/borrower/request", label: "📝 Loan Request" },
      { to: "/borrower/status", label: "📌 Loan Status" },
      { to: "/borrower/repay", label: "💵 Repayment" },
      { to: "/borrower/wallet", label: "💼 Wallet" },
      { to: "/borrower/settings", label: "⚙️ Settings" },
      { to: "/borrower/profile", label: "👤 Profile" },
    ],
    lender: [
      { to: "/lender", label: "📊 Dashboard" },
      { to: "/lender/marketplace", label: "🛒 Marketplace" },
      { to: "/lender/portfolio", label: "📂 Portfolio" },
      { to: "/lender/earnings", label: "💰 Earnings" },
      { to: "/lender/details", label: "📑 Loan Details" },
      { to: "/lender/wallet", label: "💼 Wallet" },
      { to: "/lender/profile", label: "👤 Profile" },
      
    ],
    admin: [
      { to: "/admin", label: "⚙️ Dashboard" },
      { to: "/admin/users", label: "👥 Users" },
      { to: "/admin/loans", label: "💳 Loans" },
      { to: "/admin/transactions", label: "💸 Transactions" },
      { to: "/admin/reports", label: "📊 Reports" },
      { to: "/admin/settings", label: "🔧 Settings" },
       { to: "/admin/profile", label: "👤 Profile" },
    ],
    profile: [
      { to:"/profile/kyc", label:"Back" },
    ]
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul>
          {menus[role]?.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>{item.label}</Link>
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


/*
// src/Pages/Layout2.jsx
import { Outlet, Link } from "react-router-dom";
import "../index.css";
import Threedots from "../components/Threedots"; // make sure path matches your file structure

export default function Layout2({ role }) {
  const menus = {
    borrower: [
      { to: "/borrower", label: "📊 Dashboard" },
      { to: "/borrower/request", label: "📝 Loan Request" },
      { to: "/borrower/status", label: "📌 Loan Status" },
      { to: "/borrower/repay", label: "💵 Repayment" },
      { to: "/borrower/wallet", label: "💼 Wallet" },
      { to: "/borrower/settings", label: "⚙️ Settings" },
      { to: "/borrower/profile", label: "👤 Profile" },
    ],
    lender: [
      { to: "/lender", label: "📊 Dashboard" },
      { to: "/lender/marketplace", label: "🛒 Marketplace" },
      { to: "/lender/portfolio", label: "📂 Portfolio" },
      { to: "/lender/earnings", label: "💰 Earnings" },
      { to: "/lender/details", label: "📑 Loan Details" },
      { to: "/lender/wallet", label: "💼 Wallet" },
      { to: "/lender/settings", label: "⚙️ Settings"},
      { to: "/lender/profile", label: "👤 Profile" },
    ],
    admin: [
      { to: "/admin", label: "⚙️ Dashboard" },
      { to: "/admin/users", label: "👥 Users" },
      { to: "/admin/loans", label: "💳 Loans" },
      { to: "/admin/transactions", label: "💸 Transactions" },
      { to: "/admin/reports", label: "📊 Reports" },
      { to: "/admin/settings", label: "🔧 Settings" },
      { to: "/admin/profile", label: "👤 Profile" },
    ],
    profile: [
      { to: "/profile/kyc", label: "Back" },
    ],
  };

  return (
    <div className="layout">
      {/* Sidebar *}
      <aside className="sidebar flex flex-col justify-between">
        <ul>
          {menus[role]?.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>{item.label}</Link>
            </li>
          ))}
        </ul>

        {/* Three dots menu at bottom *}
        <div className="mt-auto p-2">
          <Threedots />
        </div>
      </aside>

      {/* Main Content *}
      <main className="main">
        <div className="main-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
*/