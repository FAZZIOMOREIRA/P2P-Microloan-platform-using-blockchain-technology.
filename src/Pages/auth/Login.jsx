import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return alert("Email and password required.");

    setLoading(true);
    try {
      // Call login from context
      const loggedUser = await login(form.email, form.password);
      if (!loggedUser) return; // login failed

      // Redirect based on role
      if (loggedUser.role === "admin") navigate("/admin");
      else if (loggedUser.role === "lender") navigate("/lender/marketplace");
      else navigate("/borrower");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kard">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <label className="label">Email</label>
        <input
          className="input"
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          required
        />

        <label className="label">Password</label>
        <div style={{ position: "relative" }}>
          <input
            className="input"
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={onChange}
            style={{ paddingRight: "2.5rem" }}
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "0.5rem",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "1rem",
              color: "#555",
            }}
          >
            {showPassword ? "👁️" : "🙈"}
          </span>
        </div>

        <button className="btn btn-primary" type="submit" style={{ marginTop: 12 }}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <p style={{ marginBottom: "8px", fontSize: "0.95rem", color: "#374151" }}>
          Don’t have an account?
        </p>
        <Link to="/register">
          <button className="btn btn-outline">Sign up!</button>
        </Link>
      </div>
    </div>
  );
}
