/*import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import axios from "axios";

export default function LoanRequest() {
  const { user } = useAuth();
  const [form, setForm] = useState({ amount: "", term: "", purpose: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login");
    if (!form.amount || !form.term) return alert("Enter amount and term");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5001/api/loans", {
        ...form,
        borrowerId: user.id,
        borrowerName: user.name,
      });
      alert("Loan request submitted!");
      setForm({ amount: "", term: "", purpose: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to submit loan request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card dashboard">
      <h2>📝 Request a Loan</h2>
      <form onSubmit={submit}>
        <label className="label">Amount (USD)</label>
        <input className="input" name="amount" type="number" value={form.amount} onChange={onChange} />

        <label className="label">Term (months)</label>
        <select name="term" value={form.term} onChange={onChange}>
          <option value="">Select term</option>
          <option value="6">6</option>
          <option value="12">12</option>
          <option value="18">18</option>
          <option value="24">24</option>
        </select>

        <label className="label">Purpose</label>
        <input className="input" name="purpose" value={form.purpose} onChange={onChange} />

        <button className="btn" style={{ marginTop: 12 }} disabled={loading}>
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}
*/

// src/Pages/LoanRequest.jsx
import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import axios from "axios";

export default function LoanRequest() {
  const { user } = useAuth();
  const [form, setForm] = useState({ amount: "", term: "", purpose: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear previous message

    if (!user) return setMessage("⚠ Please login to request a loan.");
    if (!form.amount || !form.term) return setMessage("⚠ Amount and term are required.");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5001/api/loans", {
        borrowerId: user._id, // correct ID field
        borrowerName: user.name,
        amount: Number(form.amount), // ensure number
        term: Number(form.term),
        purpose: form.purpose,
      });

      setMessage("✅ Loan request submitted successfully!");
      setForm({ amount: "", term: "", purpose: "" });
    } catch (err) {
      console.error("Loan request error:", err.response?.data || err);
      setMessage(
        `❌ Failed to submit loan request: ${err.response?.data?.error || err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card dashboard" style={{ maxWidth: "500px", margin: "auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>📝 Request a Loan</h2>

      <form onSubmit={submit}>
        <label className="label">Amount (USD)</label>
        <input
          className="input"
          name="amount"
          type="number"
          value={form.amount}
          onChange={onChange}
          placeholder="Enter amount"
        />

        <label className="label">Term (months)</label>
        <select name="term" value={form.term} onChange={onChange}>
          <option value="">Select term</option>
          <option value="6">6</option>
          <option value="12">12</option>
          <option value="18">18</option>
          <option value="24">24</option>
        </select>

        <label className="label">Purpose</label>
        <input
          className="input"
          name="purpose"
          value={form.purpose}
          onChange={onChange}
          placeholder="Optional: reason for loan"
        />

        <button className="btn" type="submit" disabled={loading} style={{ marginTop: "12px" }}>
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>

      {message && (
        <p style={{ marginTop: "12px", color: message.startsWith("✅") ? "green" : "red" }}>
          {message}
        </p>
      )}
    </div>
  );
}
