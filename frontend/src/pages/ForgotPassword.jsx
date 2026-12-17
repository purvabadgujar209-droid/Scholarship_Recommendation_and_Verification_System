
import { useState } from "react";
import {
  Mail,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff
} from "lucide-react";

import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import "../Auth.css";

function ForgotPassword() {

  // Step management
  const [step, setStep] = useState(1);

  // Form states
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Security states
  const [resetToken, setResetToken] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Loading and messages
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Django backend URL from .env
  const API = import.meta.env.VITE_API_BASE_URL;

  // STEP 1: SEND OTP
  const sendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API}/api/auth/forgot-password/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send OTP.");
      }

      setStep(2);
      setMessage("OTP request successful. Check your email.");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: VERIFY OTP
  const verifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API}/api/auth/verify-reset-otp/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            otp
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid or expired OTP.");
      }

      setResetToken(data.reset_token);
      setStep(3);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: RESET PASSWORD
  const resetPassword = async (e) => {
    e.preventDefault();

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API}/api/auth/reset-password/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            reset_token: resetToken,
            new_password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setStep(4);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>

      <div className="auth-heading">

        <span>ACCOUNT RECOVERY</span>

        <h2>
          {step === 1 && "Forgot your password?"}
          {step === 2 && "Verify your OTP"}
          {step === 3 && "Create new password"}
          {step === 4 && "Password reset successful!"}
        </h2>

        <p>
          {step === 1 &&
            "Enter your registered email address to receive a verification code."}

          {step === 2 &&
            `Enter the 6-digit code sent to ${email}.`}

          {step === 3 &&
            "Choose a new secure password for your account."}

          {step === 4 &&
            "Your password has been successfully updated."}
        </p>

      </div>

      {/* STEP 1: EMAIL */}

      {step === 1 && (

        <form onSubmit={sendOTP} className="auth-form">

          <div className="form-group">

            <label>Email address</label>

            <div className="input-wrapper">

              <input
                type="email"
                placeholder="you@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Mail size={20} />

            </div>

          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

        </form>

      )}

      {/* STEP 2: OTP */}

      {step === 2 && (

        <form onSubmit={verifyOTP} className="auth-form">

          <div className="form-group">

            <label>Enter 6-digit OTP</label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              required
            />

          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            type="button"
            className="resend-otp"
            disabled={loading}
            onClick={sendOTP}
          >
            Resend OTP
          </button>

        </form>

      )}

      {/* STEP 3: NEW PASSWORD */}

      {step === 3 && (

        <form onSubmit={resetPassword} className="auth-form">

          <div className="form-group">

            <label>New password</label>

            <div className="input-wrapper">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            <label>Confirm new password</label>

            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>

        </form>

      )}

      {/* STEP 4: SUCCESS */}

      {step === 4 && (

        <div className="reset-success">

          <ShieldCheck size={55} />

          <h3>Password updated!</h3>

          <p>
            Your password has been successfully changed.
            You can now log in using your new password.
          </p>

          <Link
            to="/login"
            className="auth-submit login-reset-link"
          >
            Go to Login
          </Link>

        </div>

      )}

      {/* ERROR AND STATUS MESSAGE */}

      {message && (

        <p className="reset-message" role="alert">
          {message}
        </p>

      )}

      {step !== 4 && (

        <Link to="/login" className="back-login">
          <ArrowLeft size={17} />
          Back to Login
        </Link>

      )}

    </AuthLayout>
  );
}

export default ForgotPassword;
