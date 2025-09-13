import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import axios from "axios";

export default function KYC() {
  const { user } = useAuth();
  const [idFile, setIdFile] = useState(null);
  const [addressFile, setAddressFile] = useState(null);

  const submitKYC = async () => {
    if (!idFile || !addressFile) return alert("Upload all files");
    const formData = new FormData();
    formData.append("idDocument", idFile);
    formData.append("proofOfAddress", addressFile);

    try {
      await axios.post(`http://localhost:5001/api/kyc/${user.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("KYC submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit KYC");
    }
  };

  return (
    <div className="card dashboard">
      <h2>KYC Verification</h2>
      <label className="label">ID Document</label>
      <input type="file" className="input" onChange={(e) => setIdFile(e.target.files[0])} />

      <label className="label">Proof of Address</label>
      <input type="file" className="input" onChange={(e) => setAddressFile(e.target.files[0])} />

      <button className="btn" style={{ marginTop: 12 }} onClick={submitKYC}>Submit</button>
    </div>
  );
}
