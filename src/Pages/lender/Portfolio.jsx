import { useAuth } from "../../context/AuthContext.jsx";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Portfolio() {
  const { user } = useAuth();
  const [investments, setInvestments] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchInvestments = async () => {
      try {
        // FIXED: use user._id instead of user.id
        const res = await axios.get(`http://localhost:5001/api/investments/${user._id}`);
        setInvestments(res.data);
      } catch (err) {
        console.error(err.response?.data || err);
        alert("Failed to fetch investments");
      }
    };

    fetchInvestments();
  }, [user]);

  return (
    <div className="card dashboard">
      <h2>📈 Portfolio</h2>
      {!investments.length ? (
        <p>No investments yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Investment</th>
              <th>Amount</th>
              <th>Type</th>
              <th>ROI</th>
            </tr>
          </thead>
          <tbody>
            {investments.map((inv) => (
              <tr key={inv._id}>
                <td>{inv.name}</td>
                <td>${inv.amount.toFixed(2)}</td>
                <td>{inv.type}</td>
                <td>{inv.roi}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
