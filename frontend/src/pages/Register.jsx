
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import "../Auth.css";

function Register() {

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false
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

    if (formData.password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!formData.agree) {
      alert("Please accept the Terms of Use and Privacy Policy.");
      return;
    }

    alert("Registration form is ready. Backend connection is pending.");
  };

  return (
    <AuthLayout page="register">

      <div className="auth-heading">

        <span>START YOUR JOURNEY</span>

        <h2>Create your account</h2>

        <p>
          It only takes a minute to get started.
        </p>

      </div>

      <form onSubmit={handleSubmit} className="auth-form">

        <div className="form-group">
          <label>Full name</label>

          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email address</label>

          <input
            type="email"
            name="email"
            placeholder="you@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>

          <div className="input-wrapper">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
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

        <div className="form-group">
          <label>Confirm password</label>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        <label className="terms-option">

          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />

          <span>
            I agree to the Terms of Use and Privacy Policy.
          </span>

        </label>

        <button type="submit" className="auth-submit">
          Create account
        </button>

      </form>

      <p className="auth-switch">
        Already have an account?
        <Link to="/login"> Log in</Link>
      </p>

    </AuthLayout>
  );
}

export default Register;
