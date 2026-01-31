import { useParams, useNavigate } from "react-router";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import "../styles/Forms.css";

const CreateMatch = () => {
  const { tournamentId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    teamA: "",
    teamB: "",
    matchDate: "",
    venue: ""
  });
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const fetchTeams = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/teams/tournament/${tournamentId}`);
      setTeams(res.data);
    } catch {
      addToast({ type: "error", message: "Failed to load teams" });
    }
  }, [tournamentId, addToast]);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const submit = async (e) => {
    e.preventDefault();
    
    if (!form.teamA || !form.teamB || !form.matchDate || !form.venue) {
      addToast({ type: "error", message: "All fields are required" });
      return;
    }

    if (form.teamA === form.teamB) {
      addToast({ type: "error", message: "Team A and Team B must be different" });
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/api/matches", {
        tournament: tournamentId,
        teamA: form.teamA,
        teamB: form.teamB,
        matchDate: form.matchDate,
        venue: form.venue
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      addToast({ type: "success", message: "Match scheduled successfully!" });
      setTimeout(() => {
        navigate(`/matches/tournament/${tournamentId}`);
      }, 1000);
    } catch (err) {
      const msg = err.response?.data?.message || "Error scheduling match";
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate(`/matches/tournament/${tournamentId}`);
  };

  return (
    <div className="form-page-container">
      <div className="form-header">
        <h1>Schedule Match</h1>
        <button onClick={handleCancel} className="btn-back">
          <i className="fas fa-arrow-left"></i> Back
        </button>
      </div>

      <div className="form-card">
        <form onSubmit={submit}>
          <div className="form-group">
            <label htmlFor="teamA">
              <i className="fas fa-shield-alt"></i> Team A
            </label>
            <select 
              id="teamA"
              value={form.teamA}
              onChange={e => setForm({ ...form, teamA: e.target.value })}
              required
            >
              <option value="">Select Team A</option>
              {teams.map(team => (
                <option key={team._id} value={team._id}>{team.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="teamB">
              <i className="fas fa-shield-alt"></i> Team B
            </label>
            <select 
              id="teamB"
              value={form.teamB}
              onChange={e => setForm({ ...form, teamB: e.target.value })}
              required
            >
              <option value="">Select Team B</option>
              {teams.map(team => (
                <option key={team._id} value={team._id}>{team.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="matchDate">
              <i className="fas fa-calendar-alt"></i> Match Date & Time
            </label>
            <input 
              id="matchDate"
              type="datetime-local"
              value={form.matchDate}
              onChange={e => setForm({ ...form, matchDate: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="venue">
              <i className="fas fa-map-marker-alt"></i> Venue
            </label>
            <input 
              id="venue"
              type="text"
              placeholder="Enter venue location" 
              value={form.venue}
              onChange={e => setForm({ ...form, venue: e.target.value })}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              <i className="fas fa-check-circle"></i> {loading ? "Scheduling..." : "Schedule Match"}
            </button>
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              <i className="fas fa-times-circle"></i> Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMatch;
