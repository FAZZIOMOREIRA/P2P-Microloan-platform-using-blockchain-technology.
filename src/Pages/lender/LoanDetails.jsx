import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useLoan } from "../../context/LoanContext"; // adjust path if needed

export default function LoanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getLoanById, fetchLoanById } = useLoan();

  const [loan, setLoan] = useState(null);

  useEffect(() => {
    const loadLoan = async () => {
      // 1. Check if loan already exists in context
      let found = getLoanById(id);
      if (found) {
        setLoan(found);
      } else {
        // 2. Otherwise, fetch from API
        const data = await fetchLoanById(id);
        if (data) setLoan(data);
      }
    };
    loadLoan();
  }, [id, getLoanById, fetchLoanById]);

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
        </div>
      )}
      <button
        className="btn secondary"
        style={{ marginTop: 12 }}
        onClick={() => navigate(-1)}
      >
        Back
      </button>
    </div>
  );
}
