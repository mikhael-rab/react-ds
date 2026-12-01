import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/login", { email, password });
      navigate("/home");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to sign in. Check your credentials or server connection."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/home" className="auth-logo">
          NETFLIX
        </Link>
        <Link to="/home" className="auth-browse-link">
          Browse as Guest
        </Link>
      </header>

      <main className="auth-main">
        <form className="auth-card" onSubmit={handleLogin}>
          <h1>Sign In</h1>
          <p className="auth-subtitle">Welcome back. Pick up right where you left off.</p>

          {error && <div className="auth-error">{error}</div>}

          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <p className="auth-switch">
            New to Netflix? <Link to="/signup">Sign up now</Link>
          </p>
        </form>
      </main>
    </div>
  );
}

export default Login;
