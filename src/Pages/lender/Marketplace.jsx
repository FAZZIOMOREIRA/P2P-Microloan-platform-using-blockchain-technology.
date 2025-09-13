import { useState, useEffect } from "react";
import { useWallet } from "../../context/WalletContext.jsx";
import axios from "axios";

export default function Marketplace() {
  const { account } = useWallet();
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        // Fetch only loans with status "requested"
        const res = await axios.get("http://localhost:5001/api/loans/open");
        setLoans(res.data);
      } catch (err) {
        console.error(err.response?.data || err);
        alert("Failed to fetch loans");
      }
    };
    fetchLoans();
  }, []);

  if (!account)
    return <p className="card">Please connect your wallet to view the marketplace.</p>;

  const fund = async (loanId) => {
    try {
      // Send account info to backend to fund the loan
      await axios.post(`http://localhost:5001/api/loans/${loanId}/fund`, { account });
      alert("Funding successful!");
      // Remove funded loan from list
      setLoans(loans.filter((l) => l._id !== loanId));
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Funding failed");
    }
  };

  return (
    <div className="card dashboard">
      <h2>🛒 Marketplace</h2>
      {!loans.length ? (
        <p>No loans available yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Borrower</th>
              <th>Amount</th>
              <th>Term</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l._id}>
                <td>{l._id}</td>
                <td>{l.borrowerName}</td>
                <td>${l.amount}</td>
                <td>{l.term}m</td>
                <td>
                  <button className="btn small" onClick={() => fund(l._id)}>
                    Fund
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
