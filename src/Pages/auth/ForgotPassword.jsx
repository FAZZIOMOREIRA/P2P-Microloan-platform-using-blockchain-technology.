import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) return alert("Enter your email");
    setLoading(true);
    try {
      await axios.post("http://localhost:5001/api/auth/forgot-password", { email });
      alert("Reset instructions sent to your email.");
      setEmail("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Forgot Password</h2>
      <p className="small">Enter your email and we'll send reset instructions.</p>
      <input
        className="input"
        type="email"
        placeholder="email@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Sending..." : "Send reset link"}
      </button>
    </div>
  );
}
