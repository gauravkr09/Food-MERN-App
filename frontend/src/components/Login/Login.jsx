import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import { useStore } from "../../context/StoreContext";
import "./Login.css";

function Login({ setShowLogin }) {
  const { API_URL, authenticate } = useStore();
  const [mode, setMode] = useState("Login");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setShowLogin(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [setShowLogin]);

  const onChange = (event) => {
    setError("");
    setData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    if (mode === "Sign Up" && data.name.trim().length < 2) return "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Enter a valid email address";
    if (data.password.length < 8) return "Password must contain at least 8 characters";
    return "";
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const endpoint = mode === "Login" ? "/api/auth/login" : "/api/auth/register";
      const response = await axios.post(API_URL + endpoint, data);
      await authenticate(response.data.token, response.data.user);
      toast.success(mode === "Login" ? "Welcome back" : "Your account is ready");
      setShowLogin(false);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to continue. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const switchMode = () => {
    setMode((current) => (current === "Login" ? "Sign Up" : "Login"));
    setError("");
  };

  return (
    <div
      className="login"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && setShowLogin(false)}
    >
      <form onSubmit={onSubmit} className="login-popup-container" aria-label={mode + " form"}>
        <div className="login-popup-title">
          <div>
            <p className="login-eyebrow">Welcome to Rasoii</p>
            <h2>{mode}</h2>
          </div>
          <button className="close-login" onClick={() => setShowLogin(false)} type="button">
            <img src={assets.cross_icon} alt="Close" />
          </button>
        </div>

        <div className="login-popup-inputs">
          {mode === "Sign Up" && (
            <label>
              Full name
              <input name="name" type="text" value={data.name} onChange={onChange} autoComplete="name" />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={onChange}
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={data.password}
              onChange={onChange}
              autoComplete={mode === "Login" ? "current-password" : "new-password"}
              required
            />
          </label>
        </div>

        {error && <p className="login-error" role="alert">{error}</p>}
        <button className="login-submit" type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : mode === "Sign Up" ? "Create account" : "Login"}
        </button>

        {mode === "Sign Up" && (
          <p className="terms-copy">By creating an account, you agree to the terms of use and privacy policy.</p>
        )}
        <p className="switch-mode">
          {mode === "Login" ? "New to Rasoii?" : "Already have an account?"}{" "}
          <button type="button" onClick={switchMode}>
            {mode === "Login" ? "Create an account" : "Login here"}
          </button>
        </p>
      </form>
    </div>
  );
}

Login.propTypes = {
  setShowLogin: PropTypes.func.isRequired,
};

export default Login;
