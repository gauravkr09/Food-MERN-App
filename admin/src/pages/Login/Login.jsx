import axios from "axios";
import PropTypes from "prop-types";
import { useState } from "react";
import { assets } from "../../assets/assets";
import { API_URL } from "../../config/api";
import "./Login.css";

function Login({ onLogin }) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await axios.post(API_URL + "/api/auth/login", credentials);
      if (response.data.user.role !== "admin") {
        setError("This account does not have administrator access.");
        return;
      }
      onLogin(response.data.token, response.data.user);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to log in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={submit}>
        <img src={assets.logo} alt="Rasoii" />
        <p className="admin-login-kicker">Secure dashboard</p>
        <h1>Admin Login</h1>
        <label>
          Email address
          <input
            type="email"
            value={credentials.email}
            onChange={(event) => setCredentials((current) => ({ ...current, email: event.target.value }))}
            autoComplete="email"
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={credentials.password}
            onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))}
            autoComplete="current-password"
            minLength="8"
            required
          />
        </label>
        {error && <p className="admin-login-error" role="alert">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </button>
        <p className="admin-login-help">
          Create the first administrator by running <strong>npm run seed:admin</strong> in the backend folder.
        </p>
      </form>
    </div>
  );
}

Login.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default Login;
