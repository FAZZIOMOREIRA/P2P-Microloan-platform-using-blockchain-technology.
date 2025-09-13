import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function LoanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loan, setLoan] = useState(null);
  const [repayAmount, setRepayAmount] = useState("");

  useEffect(() => {
    const fetchLoan = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/loans/${id}`);
        setLoan(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch loan details");
      }
    };
    fetchLoan();
  }, [id]);

  const handleRepay = async () => {
    if (!repayAmount || repayAmount <= 0) return alert("Enter a valid amount");
    try {
      const res = await axios.post(`http://localhost:5001/api/loans/${id}/repay`, { amount: Number(repayAmount) });
      setLoan(res.data.loan);
      setRepayAmount("");
      alert("Repayment successful!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Repayment failed");
    }
  };

  return (
    <div className="card dashboard">
      <h2>📑 Loan {id}</h2>
      {!loan ? (
        <p>No loan details available yet.</p>
      ) : (
        <div className="small">
          <p><strong>Borrower:</strong> {loan.borrowerName}</p>
          <p><strong>Amount:</strong> ${loan.amount}</p>
          <p><strong>Term:</strong> {loan.term} months</p>
          <p><strong>Status:</strong> {loan.status}</p>
          <p><strong>Purpose:</strong> {loan.purpose || "—"}</p>

          <h4>Repayments:</h4>
          {loan.repayments && loan.repayments.length ? (
            <ul>
              {loan.repayments.map((r, idx) => (
                <li key={idx}>${r.amount} on {new Date(r.date).toLocaleDateString()}</li>
              ))}
            </ul>
          ) : (
            <p>No repayments yet.</p>
          )}

          {loan.status === "active" && (
            <div style={{ marginTop: "12px" }}>
              <input
                type="number"
                placeholder="Repay amount"
                value={repayAmount}
                onChange={(e) => setRepayAmount(e.target.value)}
                className="input"
              />
              <button className="btn" onClick={handleRepay} style={{ marginTop: "6px" }}>
                Submit Repayment
              </button>
            </div>
          )}
        </div>
      )}
      <button className="btn secondary" style={{ marginTop: 12 }} onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}
