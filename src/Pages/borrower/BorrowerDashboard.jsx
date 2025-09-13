import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useWallet } from "../../context/WalletContext.jsx";
import { useLoan } from "../../context/LoanContext.jsx";

export default function BorrowerDashboard() {
  const { user } = useAuth();
  const { account } = useWallet();
  const { loans } = useLoan();

  const myLoans = user ? loans.filter(l => l.borrowerId === user.id) : [];

  return (
    <div className="card dashboard">
      <h2>📊Borrower Dashboard</h2>
      {user && <p>Welcome, {user.name} ({account || "No wallet"})</p>}

      <div style={{ marginTop: 16 }}>
        {myLoans.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Amount</th>
                <th>Term (months)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myLoans.map(l => (
                <tr key={l.id}>
                  <td>#{l.id}</td>
                  <td>${l.amount}</td>
                  <td>{l.term}</td>
                  <td>{l.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No active loan data yet.</p>
        )}
      </div>

      <div style={{ display:"flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
        <Link className="btn" to="/borrower/request">Request Loan</Link>
        <Link className="btn secondary" to="/borrower/status">Loan Status</Link>
        <Link className="btn secondary" to="/borrower/repay">Make a Repayment</Link>
        <Link className="btn secondary" to="/profile">Profile</Link>
      </div>
    </div>
  );
}
