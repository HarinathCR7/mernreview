import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const PlayerList = () => {
  const { teamId } = useParams();
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToast } = useToast();

  const fetchPlayers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:3000/api/players/team/${teamId}`);
      setPlayers(res.data);
      setError("");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load players";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  }, [teamId, addToast]);

  useEffect(() => {
    fetchPlayers();
  }, [fetchPlayers]);

  return (
    <div className="players-container">
      <div className="page-header">
        <div>
          <Link to="-1" className="btn btn-back">← Back</Link>
          <h2><i className="fas fa-user-group"></i> Team Players</h2>
        </div>
        <Link to={`/teams/${teamId}/add-player`} className="btn btn-primary">
          <i className="fas fa-plus"></i> Add Player
        </Link>
      </div>

      {loading && (
        <div className="loading-state">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading players...</p>
        </div>
      )}
      
      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

      {!loading && players.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <p>No players in this team yet</p>
          <Link to={`/teams/${teamId}/add-player`} className="btn btn-primary">Add the first player</Link>
        </div>
      ) : (
        <div className="players-grid">
          {players.map(p => (
            <div key={p._id} className="player-card">
              <div className="card-header">
                <h4><i className="fas fa-person"></i> {p.name}</h4>
                <span className="badge badge-primary">{p.role}</span>
              </div>
              
              <div className="card-body">
                <p><i className="fas fa-birthday-cake"></i> <strong>Age:</strong> {p.age}</p>
                <p><i className="fas fa-dumbbell"></i> <strong>Sport:</strong> {p.sport}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlayerList;
