import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Settings() {
  const { user } = useAuth();
  const [notification, setNotification] = useState("Email");

  const updateSettings = async () => {
    try {
      await axios.put(`http://localhost:5001/api/settings/${user.id}`, { notification });
      alert("Settings updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update settings");
    }
  };

  return (
    <div className="card dashboard">
      <h2>⚙️ Settings</h2>
      <label className="label">Notifications</label>
      <select value={notification} onChange={(e) => setNotification(e.target.value)}>
        <option>Email</option>
        <option>SMS</option>
        <option>Push</option>
      </select>

      <button className="btn" style={{ marginTop: 12 }} onClick={updateSettings}>Update</button>
    </div>
  );
}
