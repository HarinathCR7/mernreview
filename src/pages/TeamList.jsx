import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const TeamList = () => {
  const { tournamentId } = useParams();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToast } = useToast();

  const fetchTeams = useCallback(async () => {
    try {
      setLoading(true);
      const [teamsRes] = await Promise.all([
        axios.get(`http://localhost:3000/api/teams/tournament/${tournamentId}`)
      ]);
      setTeams(teamsRes.data);
      setError("");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load teams";
      setError(msg);
      addToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  }, [tournamentId, addToast]);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  return (
    <div className="teams-container">
      <div className="page-header">
        <div>
          <Link to="/tournaments" className="btn btn-back">← Back to Tournaments</Link>
          <h2><i className="fas fa-users"></i> Teams</h2>
        </div>
        <Link to={`/create-team/${tournamentId}`} className="btn btn-primary">
          <i className="fas fa-plus"></i> Create Team
        </Link>
      </div>

      {loading && (
        <div className="loading-state">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading teams...</p>
        </div>
      )}
      
      {error && <div className="error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

      {!loading && teams.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <p>No teams in this tournament yet</p>
          <Link to={`/create-team/${tournamentId}`} className="btn btn-primary">Create the first team</Link>
        </div>
      ) : (
        <div className="teams-grid">
          {teams.map(team => (
            <div key={team._id} className="team-card">
              <div className="card-header">
                <h4><i className="fas fa-shield"></i> {team.name}</h4>
              </div>
              
              <div className="card-body">
                <p><i className="fas fa-dumbbell"></i> <strong>{team.sport}</strong></p>
              </div>

              <div className="card-footer">
                <Link to={`/teams/${team._id}/players`} className="btn btn-primary">
                  <i className="fas fa-user-group"></i> Players
                </Link>
                <Link to={`/teams/${team._id}/add-player`} className="btn btn-primary">
                  <i className="fas fa-user-plus"></i> Add Player
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeamList;
