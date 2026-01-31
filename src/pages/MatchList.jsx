import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const MatchList = () => {
  const { tournamentId } = useParams();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const { addToast } = useToast();

  const fetchMatches = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:3000/api/matches/tournament/${tournamentId}`);
      setMatches(res.data);
      setError("");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load matches";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  }, [tournamentId, addToast]);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  return (
    <div className="matches-container">
      <div className="page-header">
        <div>
          <Link to="/tournaments" className="btn btn-back">← Back to Tournaments</Link>
          <h2><i className="fas fa-calendar-alt"></i> Match Schedule</h2>
        </div>
        {token && (
          <Link to={`/create-match/${tournamentId}`} className="btn btn-primary">
            <i className="fas fa-plus"></i> Schedule Match
          </Link>
        )}
      </div>

      {loading && (
        <div className="loading-state">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading matches...</p>
        </div>
      )}
      
      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

      {!loading && matches.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <p>No matches scheduled for this tournament</p>
          {token && <Link to={`/create-match/${tournamentId}`} className="btn btn-primary">Schedule the first match</Link>}
        </div>
      ) : (
        <div className="matches-grid">
          {matches.map(match => (
            <div key={match._id} className="match-card">
              <div className="card-header">
                <h4><i className="fas fa-flag-checkered"></i> Match</h4>
                <span className="badge badge-warning">Scheduled</span>
              </div>
              
              <div className="card-body">
                <p><i className="fas fa-users"></i> <strong>{match.teamA?.name} vs {match.teamB?.name}</strong></p>
                <p><i className="fas fa-clock"></i> {new Date(match.matchDate).toLocaleString()}</p>
                <p><i className="fas fa-map-marker-alt"></i> {match.venue}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MatchList;
