import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./forgotPassword.css";


function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");


    if (!email.trim()) {

      setMessage(
        "Please enter your email address!"
      );

      return;
    }


    try {

      setLoading(true);


      const response = await fetch(
        "http://localhost:8080/api/auth/forgot-password",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );


      const data = await response.text();


      setMessage(data);


      // =========================
      // EMAIL VERIFIED
      // =========================

      if (
        data ===
        "Password reset request generated successfully"
      ) {

        setTimeout(() => {

          navigate("/reset-password");

        }, 1000);

      }


    } catch (error) {

      console.error(
        "Forgot password error:",
        error
      );

      setMessage(
        "Unable to connect to the server"
      );

    } finally {

      setLoading(false);

    }
  };


  // =========================
  // BACK TO LOGIN
  // =========================

  const handleBackToLogin = () => {

    navigate("/login");
  };


  return (

    <div className="forgot-page">

      <div className="forgot-card">


        {/* LEFT SIDE */}

        <div className="forgot-left">

          <div className="forgot-shape forgot-shape-1"></div>

          <div className="forgot-shape forgot-shape-2"></div>


          {/* BRAND */}

          <div className="forgot-brand">

            <div className="forgot-brand-icon">
              EH
            </div>

            <span>
              EmployeeHub
            </span>

          </div>


          {/* CONTENT */}

          <div className="forgot-welcome-content">

            <h1>
              Forgot Your
              <br />
              Password?
            </h1>

            <p>
              No worries! Enter your email address and
              we'll help you get back into your account.
            </p>


            <button
              type="button"
              className="forgot-outline-btn"
              onClick={handleBackToLogin}
            >
              BACK TO SIGN IN
            </button>

          </div>


          <div className="forgot-footer">
            Secure Employee Management
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="forgot-right">

          <div className="forgot-form-container">


            <span className="forgot-form-badge">
              ACCOUNT RECOVERY
            </span>


            <h1>
              Reset Password
            </h1>


            <p className="forgot-subtitle">

              Enter your registered email address to
              continue with password recovery.

            </p>


            {/* FORM */}

            <form onSubmit={handleSubmit}>


              {/* EMAIL */}

              <div className="forgot-input-group">

                <span>
                  ✉️
                </span>


                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  disabled={loading}
                  required
                />

              </div>


              {/* MESSAGE */}

              {message && (

                <p className="forgot-message">

                  {message}

                </p>

              )}


              {/* SUBMIT */}

              <button
                type="submit"
                className="forgot-primary-btn"
                disabled={loading}
              >

                {loading
                  ? "VERIFYING..."
                  : "SEND RESET LINK"}

                <span>
                  →
                </span>

              </button>


            </form>


            {/* SIGN IN */}

            <p className="forgot-signin">

              Remember your password?

              <button
                type="button"
                onClick={handleBackToLogin}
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


export default ForgotPassword;