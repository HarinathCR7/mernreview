import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router";
import axios from "axios";
import { useToast } from "../context/ToastContext";


const Tournaments = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const { addToast } = useToast();

  const fetchTournaments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/tournaments");
      setTournaments(res.data);
      setError("");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load tournaments";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchTournaments();
  }, [fetchTournaments]);

  return (
    <div className="tournaments-container">
      <div className="page-header">
        <h2><i className="fas fa-trophy"></i> Tournaments</h2>
        {token && (
          <Link to="/create-tournament" className="btn btn-primary">
            <i className="fas fa-plus"></i> Create Tournament
          </Link>
        )}
      </div>

      {loading && (
        <div className="loading-state">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading tournaments...</p>
        </div>
      )}
      
      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

      {!loading && tournaments.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <p>No tournaments available yet</p>
          {token && <Link to="/create-tournament" className="btn btn-primary">Create the first tournament</Link>}
        </div>
      ) : (
        <div className="tournaments-grid">
          {tournaments.map(t => (
            <div key={t._id} className="tournament-card">
              <div className="card-header">
                <h4><i className="fas fa-medal"></i> {t.name}</h4>
                <span className="badge badge-primary">{t.sport}</span>
              </div>
              
              <div className="card-body">
                <p><i className="fas fa-map-marker-alt"></i> <strong>{t.location}</strong></p>
                <p className="card-description">{t.description || "No description provided"}</p>
              </div>

              <div className="card-footer">
                <Link to={`/teams/tournament/${t._id}`} className="btn btn-primary">
                  <i className="fas fa-users"></i> Teams
                </Link>
                <Link to={`/matches/tournament/${t._id}`} className="btn btn-primary">
                  <i className="fas fa-calendar-alt"></i> Matches
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tournaments;