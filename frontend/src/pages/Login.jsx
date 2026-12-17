
import { useState } from "react";
import { Mail, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import "../Auth.css";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter your email and password.");
      return;
    }

    alert("Login form is ready. Backend connection is pending.");
  };

  return (
    <AuthLayout page="login">

      <div className="auth-heading">

        <span>WELCOME BACK</span>

        <h2>Log in to ScholarSpot</h2>

        <p>
          Continue discovering opportunities made for you.
        </p>

      </div>

      <form onSubmit={handleSubmit} className="auth-form">

        <div className="form-group">

          <label>Email address</label>

          <div className="input-wrapper">

            <input
              type="email"
              name="email"
              placeholder="you@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Mail size={20} />

          </div>

        </div>

        <div className="form-group">

          <label>Password</label>

          <div className="input-wrapper">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>

          </div>

        </div>

        <div className="form-options">

          <label className="remember-option">
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
            />
            Remember me
          </label>

          <Link to="/forgot-password">
            Forgot password?
          </Link>

        </div>

        <button type="submit" className="auth-submit">
          Log in
        </button>

      </form>

      <div className="demo-divider">
        <span></span>
        Demo access
        <span></span>
      </div>

      <button
        className="admin-demo"
        type="button"
        onClick={() => alert("Administrator demo access is not connected yet.")}
      >
        Continue as administrator
      </button>

      <p className="auth-switch">
        New to ScholarSpot?
        <Link to="/register"> Create an account</Link>
      </p>

    </AuthLayout>
  );
}

export default Login;
