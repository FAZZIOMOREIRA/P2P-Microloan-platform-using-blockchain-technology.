import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth(); // ✅ use context register
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    identityDocument: "",
    password: "",
    role: "borrower",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.identityDocument || !form.password) {
      alert("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      // ✅ only use AuthContext
      const user = await register(form);

      if (user) {
        if (user.role === "lender") navigate("/lender/marketplace");
        else navigate("/borrower");
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kard">
      <h1>Create Account</h1>
      <form onSubmit={handleRegister}>
        <label className="label">Full Name</label>
        <input className="input" type="text" name="name" value={form.name} onChange={onChange} required />

        <label className="label">Email</label>
        <input className="input" type="email" name="email" value={form.email} onChange={onChange} required />

        <label className="label">Identity Document</label>
        <input
          className="input"
          type="text"
          name="identityDocument"
          value={form.identityDocument}
          onChange={onChange}
          placeholder="Passport / ID Number"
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

        <label className="label">Role</label>
        <select className="input" name="role" value={form.role} onChange={onChange}>
          <option value="borrower">Borrower</option>
          <option value="lender">Lender</option>
        </select>

        <button className="btn" type="submit" style={{ marginTop: 12 }}>
          {loading ? "Registering..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}


