import { Link, useNavigate } from "react-router";
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/tournaments" className="navbar-brand">
          <i className="fas fa-trophy"></i>
          <span>Sports Event Registry</span>
        </Link>

        <div className="navbar-menu">
          <Link to="/tournaments" className="navbar-link">
            <i className="fas fa-list"></i>
            Tournaments
          </Link>

          {!token ? (
            <div className="navbar-auth">
              <Link to="/" className="navbar-link">
                <i className="fas fa-sign-in-alt"></i>
                Login
              </Link>
              <Link to="/register" className="navbar-link navbar-link-register">
                <i className="fas fa-user-plus"></i>
                Register
              </Link>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/create-tournament" className="navbar-link">
                <i className="fas fa-plus"></i>
                New Tournament
              </Link>
              <div className="navbar-user">
                <span className="navbar-username">
                  <i className="fas fa-user-circle"></i>
                  {user.username || "User"}
                </span>
                <button onClick={logout} className="navbar-logout">
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
