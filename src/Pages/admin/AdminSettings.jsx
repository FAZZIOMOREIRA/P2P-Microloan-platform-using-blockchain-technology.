import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminSettings() {
  const [fee, setFee] = useState(0);
  const [email, setEmail] = useState("");

  // Fetch current settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/admin/settings");
        setFee(res.data.platformFee);
        setEmail(res.data.supportEmail);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch admin settings");
      }
    };
    fetchSettings();
  }, []);

  const handleUpdate = async () => {
    try {
      await axios.put("http://localhost:5001/api/admin/settings", {
        platformFee: Number(fee),
        supportEmail: email,
      });
      alert("Settings updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update settings");
    }
  };

  return (
    <div className="card dashboard">
      <h2>Admin Settings</h2>

      <label className="label">Platform Fee (%)</label>
      <input className="input" type="number" value={fee} onChange={e => setFee(e.target.value)} />

      <label className="label">Support Email</label>
      <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />

      <button className="btn" style={{ marginTop: 12 }} onClick={handleUpdate}>
        Update Settings
      </button>
    </div>
  );
}
