import { useState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import "../styles/Forms.css";

const CreateTournament = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    sport: "",
    location: "",
    description: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const submit = async (e) => {
    e.preventDefault();
    
    if (!form.name || !form.sport || !form.location) {
      const msg = "Tournament name, sport, and location are required";
      setError(msg);
      addToast({ type: "warning", message: msg });
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/api/tournaments", form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setError("");
      addToast({ type: "success", message: "✓ Tournament created successfully!" });
      setTimeout(() => navigate("/tournaments"), 1000);
    } catch (err) {
      const msg = err.response?.data?.message || "Error creating tournament";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page-container">
      <div className="form-header">
        <h2><i className="fas fa-trophy"></i> Create Tournament</h2>
        <Link to="/tournaments" className="btn btn-back">← Back</Link>
      </div>

      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="name"><i className="fas fa-heading"></i> Tournament Name</label>
          <input 
            id="name"
            type="text"
            placeholder="e.g., Summer Cricket Championship" 
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="sport"><i className="fas fa-dumbbell"></i> Sport</label>
          <input 
            id="sport"
            type="text"
            placeholder="e.g., Cricket, Football, Tennis" 
            value={form.sport}
            onChange={(e) => setForm({ ...form, sport: e.target.value })} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location"><i className="fas fa-map-marker-alt"></i> Location</label>
          <input 
            id="location"
            type="text"
            placeholder="e.g., Delhi, Mumbai" 
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description"><i className="fas fa-pen-fancy"></i> Description</label>
          <textarea 
            id="description"
            placeholder="Optional tournament description" 
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <><i className="fas fa-spinner fa-spin"></i> Creating...</>
            ) : (
              <><i className="fas fa-check"></i> Create Tournament</>
            )}
          </button>
          <Link to="/tournaments" className="btn btn-cancel">
            <i className="fas fa-times"></i> Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CreateTournament;
