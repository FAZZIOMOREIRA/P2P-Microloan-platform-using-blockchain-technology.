import { useState, useEffect } from "react";
import axios from "axios";

export default function Loans() {
  const [loans, setLoans] = useState([]);

  const fetchLoans = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/loans");
      setLoans(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch loans");
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const updateStatus = async (loanId, status) => {
    try {
      await axios.put(`http://localhost:5001/api/loans/${loanId}/status`, { status });
      setLoans(loans.map(l => (l.id === loanId ? { ...l, status } : l)));
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="card dashboard">
      <h2>Manage Loans</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Borrower</th>
            <th>Amount</th>
            <th>Term</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {loans.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.borrowerName}</td>
              <td>${l.amount}</td>
              <td>{l.term}</td>
              <td>{l.status}</td>
              <td>
                <button className="btn small" onClick={() => updateStatus(l.id, "active")}>Activate</button>
                <button className="btn small secondary" style={{ marginLeft: 6 }} onClick={() => updateStatus(l.id, "closed")}>Close</button>
              </td>
            </tr>
          ))}
          {!loans.length && (
            <tr><td colSpan={6} className="small">No loans yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
