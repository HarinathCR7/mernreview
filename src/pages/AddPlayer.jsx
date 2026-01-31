import { useParams, useNavigate, Link } from "react-router";
import { useState } from "react";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import "../styles/Forms.css";

const AddPlayer = () => {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    role: "",
    sport: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const submit = async (e) => {
    e.preventDefault();
    
    if (!form.name || !form.age || !form.role || !form.sport) {
      const msg = "All fields are required";
      setError(msg);
      addToast({ type: "warning", message: msg });
      return;
    }

    if (form.age <= 0) {
      const msg = "Age must be a positive number";
      setError(msg);
      addToast({ type: "warning", message: msg });
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/api/players", {
        ...form,
        team: teamId,
        age: parseInt(form.age)
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setError("");
      addToast({ type: "success", message: "✓ Player added successfully!" });
      setTimeout(() => navigate(-1), 1000);
    } catch (err) {
      const msg = err.response?.data?.message || "Error adding player";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page-container">
      <div className="form-header">
        <h2><i className="fas fa-user-plus"></i> Add Player</h2>
        <Link to="-1" className="btn btn-back">← Back</Link>
      </div>

      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}
      
      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="name"><i className="fas fa-user"></i> Name</label>
          <input 
            id="name"
            type="text"
            placeholder="Enter player's full name" 
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="age"><i className="fas fa-birthday-cake"></i> Age</label>
          <input 
            id="age"
            type="number"
            placeholder="Enter player's age" 
            value={form.age}
            onChange={e => setForm({ ...form, age: e.target.value })} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role"><i className="fas fa-briefcase"></i> Role</label>
          <input 
            id="role"
            type="text"
            placeholder="e.g., Batsman, Bowler, Goalkeeper" 
            value={form.role}
            onChange={e => setForm({ ...form, role: e.target.value })} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="sport"><i className="fas fa-cricket"></i> Sport</label>
          <input 
            id="sport"
            type="text"
            placeholder="e.g., Cricket, Football" 
            value={form.sport}
            onChange={e => setForm({ ...form, sport: e.target.value })} 
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <><i className="fas fa-spinner fa-spin"></i> Adding...</>
            ) : (
              <><i className="fas fa-check"></i> Add Player</>
            )}
          </button>
          <Link to="-1" className="btn btn-cancel">
            <i className="fas fa-times"></i> Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AddPlayer;
