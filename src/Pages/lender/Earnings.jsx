import { useAuth } from "../../context/AuthContext.jsx";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Earnings() {
  const { user } = useAuth();
  const [earnings, setEarnings] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchEarnings = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/earnings/${user.id}`);
        setEarnings(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch earnings");
      }
    };
    fetchEarnings();
  }, [user]);

  return (
    <div className="card dashboard">
      <h2>💰 Earnings</h2>
      {!earnings.length ? (
        <p>No earnings data yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>Date</th><th>Source</th><th>Amount</th></tr>
          </thead>
          <tbody>
            {earnings.map(e => (
              <tr key={e.id}>
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td>{e.source}</td>
                <td>${e.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
