import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useLoan } from "../../context/LoanContext.jsx";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { loans } = useLoan();

  const active = loans.filter(l => l.status === "active").length;
  const delinquency = loans.length ? ((loans.filter(l => l.status === "late").length / loans.length) * 100).toFixed(1) : "0.0";

  return (
    <div className="card dashboard">
      <h2>Admin Dashboard</h2>
      {user && <p>Welcome, {user.name}</p>}

      <div className="grid-3" style={{ marginTop: 8 }}>
        <div className="stat"><h3>Users</h3><p>—</p></div>
        <div className="stat"><h3>Active Loans</h3><p>{active}</p></div>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <Link className="btn" to="/admin/users">Manage Users</Link>
        <Link className="btn secondary" to="/admin/loans">Manage Loans</Link>
        <Link className="btn secondary" to="/admin/transactions">Transactions</Link>
        <Link className="btn secondary" to="/admin/reports">Reports</Link>
        <Link className="btn secondary" to="/admin/settings">Settings</Link>
      </div>
    </div>
  );
}
