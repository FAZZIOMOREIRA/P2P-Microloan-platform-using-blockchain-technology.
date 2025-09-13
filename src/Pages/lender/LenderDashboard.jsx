
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useWallet } from "../../context/WalletContext.jsx";
import { useLoan } from "../../context/LoanContext.jsx";

export default function LenderDashboard() {
  const { user } = useAuth();
  const { account } = useWallet();
  const { loans } = useLoan();

  const openLoans = loans.filter(l => l.status === "requested");

  return (
    <div className="card dashboard">
      <h2>📊Lender Dashboard</h2>
      {user && <p>Welcome, {user.name} ({account || "No wallet"})</p>}

      <p>Open requests: {openLoans.length}</p>

      <div style={{ display:"flex", gap: 8, marginTop: 16 }}>
        <Link className="btn" to="/lender/marketplace">Browse Marketplace</Link>
        <Link className="btn secondary" to="/lender/details">Loan Details</Link>
        <Link className="btn secondary" to="/lender/portfolio">Portfolio</Link>
        <Link className="btn secondary" to="/lender/earnings">Earnings</Link>
        <Link className="btn secondary" to="/profile">Profile</Link>
      </div>
    </div>
  );
}



/* src/Pages/lender/LenderDashboard.jsx
import { NavLink, Outlet } from "react-router-dom";

export default function LenderDashboard() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 py-8">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-md p-6">
        {/* Top Navigation Buttons *}
        <div className="flex gap-4 mb-6">
          <NavLink
            to="/lender/marketplace"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md font-medium ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`
            }
          >
            Marketplace
          </NavLink>

          <NavLink
            to="/lender/portfolio"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md font-medium ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`
            }
          >
            Portfolio
          </NavLink>

          <NavLink
            to="/lender/earnings"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md font-medium ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`
            }
          >
            Earnings
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md font-medium ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`
            }
          >
            Profile
          </NavLink>
        </div>

        {/* Dynamic Content *}
        <div className="border rounded-lg p-6 bg-gray-50">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
*/
