import { useParams, useNavigate, Link } from "react-router";
import { useState } from "react";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import "../styles/Forms.css";

const CreateTeam = () => {
  const { tournamentId } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [sport, setSport] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const submit = async (e) => {
    e.preventDefault();
    
    if (!name || !sport) {
      const msg = "Team name and sport are required";
      setError(msg);
      addToast({ type: "warning", message: msg });
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/api/teams", {
        name,
        sport,
        tournament: tournamentId
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setError("");
      addToast({ type: "success", message: "✓ Team created successfully!" });
      setTimeout(() => navigate(`/teams/tournament/${tournamentId}`), 1000);
    } catch (err) {
      const msg = err.response?.data?.message || "Error creating team";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page-container">
      <div className="form-header">
        <h2><i className="fas fa-shield"></i> Create Team</h2>
        <Link to={`/teams/tournament/${tournamentId}`} className="btn btn-back">← Back</Link>
      </div>

      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}
      
      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="name"><i className="fas fa-heading"></i> Team Name</label>
          <input 
            id="name"
            type="text"
            placeholder="e.g., Thunder Warriors" 
            value={name}
            onChange={e => setName(e.target.value)} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="sport"><i className="fas fa-dumbbell"></i> Sport</label>
          <input 
            id="sport"
            type="text"
            placeholder="e.g., Cricket, Football" 
            value={sport}
            onChange={e => setSport(e.target.value)} 
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <><i className="fas fa-spinner fa-spin"></i> Creating...</>
            ) : (
              <><i className="fas fa-check"></i> Create Team</>
            )}
          </button>
          <Link to={`/teams/tournament/${tournamentId}`} className="btn btn-cancel">
            <i className="fas fa-times"></i> Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CreateTeam;
