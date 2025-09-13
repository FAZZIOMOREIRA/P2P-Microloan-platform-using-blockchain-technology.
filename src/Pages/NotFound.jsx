import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="kard">
      <h5>404 – Page not found</h5>

      <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
        <button className="btn secondary" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </div>
  );
}
