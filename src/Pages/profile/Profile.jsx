import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import axios from "axios";

export default function Profile() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", identityDocument: "", password: "" });
  const [showKYC, setShowKYC] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [idFile, setIdFile] = useState(null);
  const [addressFile, setAddressFile] = useState(null);

  useEffect(() => {
    if (user) setForm({ name: user.name, email: user.email, identityDocument: user.identityDocument, password: user.password });
  }, [user]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5001/api/users/${user.id}`, form);
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  const submitKYC = async () => {
    if (!idFile || !addressFile) return alert("Upload all files");
    const formData = new FormData();
    formData.append("idDocument", idFile);
    formData.append("proofOfAddress", addressFile);

    try {
      await axios.post(`http://localhost:5000/api/kyc/${user.id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      alert("KYC submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit KYC");
    }
  };

  return (
    <div className="card dashboard">
      {!showKYC ? (
        <>
          <h2>👤 Profile</h2>
          <p>Welcome, {user?.name}</p>
          <label className="label">Full name</label>
          <input className="input" name="name" value={form.name} onChange={onChange} />

          <label className="label">Email</label>
          <input className="input" name="email" value={form.email} onChange={onChange} />

          <label className="label">Identity Document</label>
          <input className="input" name="identityDocument" value={form.identityDocument} onChange={onChange} />

          <label className="label">Password</label>
          <div style={{ position: "relative" }}>
            <input className="input" type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={onChange} style={{ paddingRight: "2.5rem" }} />
            <span onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", cursor: "pointer" }}>
              {showPassword ? "👁️" : "🙈"}
            </span>
          </div>

          <button className="btn" style={{ marginTop: 12 }} onClick={handleSave}>Save</button>
          <button className="btn secondary" style={{ marginLeft: 8 }} onClick={logout}>🚪 Logout</button>
          <button className="btn" style={{ marginTop: 12 }} onClick={() => setShowKYC(true)}>KYC</button>
        </>
      ) : (
        <>
          <h2>KYC Verification</h2>
          <label className="label">ID Document</label>
          <input type="file" className="input" onChange={e => setIdFile(e.target.files[0])} />

          <label className="label">Proof of Address</label>
          <input type="file" className="input" onChange={e => setAddressFile(e.target.files[0])} />

          <button className="btn" style={{ marginTop: 12 }} onClick={submitKYC}>Submit</button>
          <button className="btn" style={{ marginLeft: 8 }} onClick={() => setShowKYC(false)}>⬅ Back</button>
        </>
      )}
    </div>
  );
}

