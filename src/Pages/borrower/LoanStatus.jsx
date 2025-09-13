/*import { useAuth } from "../../context/AuthContext.jsx";
import { useState, useEffect } from "react";
import axios from "axios";

export default function LoanStatus() {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchLoans = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/loans/borrower/${user.id}`);
        setLoans(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch loans");
      }
    };
    fetchLoans();
  }, [user]);

  return (
    <div className="card dashboard">
      <h2>📌 Loan Status</h2>
      {!loans.length ? (
        <p>No loans found yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Amount</th><th>Term</th><th>Status</th></tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>${l.amount}</td>
                <td>{l.term}m</td>
                <td>{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
*/

import { useAuth } from "../../context/AuthContext.jsx";
import { useState, useEffect } from "react";
import axios from "axios";

export default function LoanStatus() {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchLoans = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5001/api/loans/borrower/${user._id}` // FIXED: use _id
        );
        setLoans(res.data);
      } catch (err) {
        console.error(err.response?.data || err);
        alert("Failed to fetch loans");
      }
    };
    fetchLoans();
  }, [user]);

  return (
    <div className="card dashboard">
      <h2>📌 Loan Status</h2>
      {!loans.length ? (
        <p>No loans found yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Amount</th><th>Term</th><th>Status</th></tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l._id}>
                <td>{l._id}</td>
                <td>${l.amount}</td>
                <td>{l.term}m</td>
                <td>{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
