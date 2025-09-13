import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import axios from "axios";

export default function AdminProfile() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) setForm({ email: user.email, password: user.password });
  }, [user]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5001/api/admin/${user.id}`, form);
      alert("Admin profile updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  if (!user || user.role !== "admin") return <p className="card">Access denied: Not an admin.</p>;

  return (
    <div className="card dashboard">
      <h2>👤 Admin Profile</h2>
      <label className="label">Email</label>
      <input className="input" name="email" value={form.email} onChange={onChange} />

      <label className="label">Password</label>
      <div style={{ position: "relative" }}>
        <input
          className="input"
          type={showPassword ? "text" : "password"}
          name="password"
          value={form.password}
          onChange={onChange}
          style={{ paddingRight: "2.5rem" }}
        />
        <span
          onClick={() => setShowPassword(!showPassword)}
          style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", cursor: "pointer", fontSize: "1rem", color: "#555" }}
        >
          {showPassword ? "👁️" : "🙈"}
        </span>
      </div>

      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={handleSave}>Save</button>
        <button className="btn secondary" style={{ marginLeft: 8 }} onClick={logout}>🚪 Logout</button>
      </div>
    </div>
  );
}
