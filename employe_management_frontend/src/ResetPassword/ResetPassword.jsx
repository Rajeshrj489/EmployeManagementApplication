import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./resetPassword.css";

function ResetPassword() {

  const navigate = useNavigate();

  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


  // =========================
  // RESET PASSWORD
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");


    // Check reset token

    if (!token.trim()) {

      setMessage("Please enter the reset token");

      return;
    }


    // Check password length

    if (newPassword.length < 6) {

      setMessage(
        "Password must contain at least 6 characters"
      );

      return;
    }


    // Check password match

    if (newPassword !== confirmPassword) {

      setMessage("Passwords do not match");

      return;
    }


    try {

      setLoading(true);


      const response = await fetch(
        "http://localhost:8080/api/auth/reset-password",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            token: token.trim(),
            newPassword: newPassword,
          }),
        }
      );


      const data = await response.text();


      if (!response.ok) {

        throw new Error(
          data || "Unable to reset password"
        );
      }


      // Success message

      setMessage(
        data || "Password reset successfully"
      );


      // Clear form

      setToken("");
      setNewPassword("");
      setConfirmPassword("");


      // Redirect to login

      setTimeout(() => {

        navigate("/login");

      }, 1500);


    } catch (error) {

      console.error(
        "Reset password error:",
        error
      );

      setMessage(
        error.message ||
        "Unable to reset password"
      );

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className="reset-page">

      <div className="reset-card">


        {/* LEFT SIDE */}

        <div className="reset-left">

          <div className="reset-brand">

            <div className="reset-logo">
              EH
            </div>

            <span>
              EmployeeHub
            </span>

          </div>


          <div className="reset-left-content">

            <h1>
              Create New
              <br />
              Password
            </h1>


            <p>
              Enter your reset token and create
              a secure new password for your account.
            </p>


            <button
              type="button"
              className="reset-back-btn"
              onClick={() => navigate("/login")}
            >
              BACK TO SIGN IN
            </button>

          </div>


          <div className="reset-footer">
            Secure Employee Management
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="reset-right">

          <div className="reset-form-container">


            <p className="reset-badge">
              PASSWORD RECOVERY
            </p>


            <h1>
              Reset Password
            </h1>


            <p className="reset-subtitle">
              Enter your reset token and create a new password.
            </p>


            <form onSubmit={handleSubmit}>


              {/* RESET TOKEN */}

              <div className="reset-input-group">

                <label>
                  Reset Token
                </label>

                <input
                  type="text"
                  placeholder="Enter reset token"
                  value={token}
                  onChange={(e) =>
                    setToken(e.target.value)
                  }
                  required
                />

              </div>


              {/* NEW PASSWORD */}

              <div className="reset-input-group">

                <label>
                  New Password
                </label>

                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  required
                />

              </div>


              {/* CONFIRM PASSWORD */}

              <div className="reset-input-group">

                <label>
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                />

              </div>


              {/* MESSAGE */}

              {message && (

                <p className="reset-message">

                  {message}

                </p>

              )}


              {/* SUBMIT */}

              <button
                type="submit"
                className="reset-submit-btn"
                disabled={loading}
              >

                {loading
                  ? "RESETTING..."
                  : "RESET PASSWORD →"}

              </button>


            </form>


            <p className="reset-login-text">

              Remember your password?

              <button
                type="button"
                onClick={() =>
                  navigate("/login")
                }
              >

                SIGN IN

              </button>

            </p>


          </div>

        </div>


      </div>

    </div>
  );
}

export default ResetPassword;