
import { useState, useEffect } from "react";
import axios from "axios";

export default function Transactions() {
  const [txs, setTxs] = useState([]);

  const fetchTxs = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/transactions");
      setTxs(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch transactions");
    }
  };

  useEffect(() => {
    fetchTxs();
  }, []);

  return (
    <div className="card dashboard">
      <h2>Transactions</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Hash</th>
            <th>User</th>
            <th>Type</th>
            <th>Amount</th>
            <th>LoanId</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {txs.map(t => (
            <tr key={t.hash}>
              <td className="small">{t.hash.slice(0, 10)}…</td>
              <td>{t.userName || "—"}</td>
              <td>{t.type}</td>
              <td>${t.amount}</td>
              <td>{t.loanId || "—"}</td>
              <td>{new Date(t.date).toLocaleString()}</td>
            </tr>
          ))}
          {!txs.length && (
            <tr><td colSpan={6} className="small">No transactions yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/*
import { useState, useEffect } from "react";
import axios from "axios";

export default function Transactions() {
  const [txs, setTxs] = useState([]);

  const fetchTxs = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/transactions");
      setTxs(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch transactions");
    }
  };

  useEffect(() => {
    fetchTxs();
  }, []);

  return (
    <div className="card dashboard">
      <h2>Transactions</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Hash</th>
            <th>User</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Loan</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {txs.map((t) => (
            <tr key={t._id}>
              <td className="small">{t.hash ? `${t.hash.slice(0, 10)}…` : "—"}</td>
              <td>{t.userId?.name || "—"}</td>
              <td>{t.type}</td>
              <td>${t.amount}</td>
              <td>{t.loanId?._id || "—"}</td>
              <td>{new Date(t.createdAt).toLocaleString()}</td>
            </tr>
          ))}
          {!txs.length && (
            <tr>
              <td colSpan={6} className="small">No transactions yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

*/
