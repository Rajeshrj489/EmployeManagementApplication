import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registrion.css";

function Registration() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };


  // Handle registration
  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");

    // Check passwords
    if (formData.password !== formData.confirmPassword) {

      setMessage("Passwords do not match!");

      return;
    }

    try {

      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password
          })
        }
      );

      // Backend returns String
      const data = await response.text();


      if (response.ok) {

        setMessage(
          data || "Registration successful!"
        );

        console.log(
          "Registration Response:",
          data
        );


        // Clear form
        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: ""
        });


        // Redirect to Sign In page
        setTimeout(() => {
          navigate("/signin");
        }, 1000);


      } else {

        setMessage(
          data || "Registration failed!"
        );
      }

    } catch (error) {

      console.error(
        "Registration Error:",
        error
      );

      setMessage(
        "Cannot connect to server!"
      );
    }
  };


  return (

    <div className="auth-page">

      <div className="auth-card">


        {/* LEFT SIDE */}

        <div className="auth-left">

          <div className="shape shape-1"></div>

          <div className="shape shape-2"></div>

          <div className="shape shape-3"></div>


          <div className="brand">

            <div className="brand-icon">
              EM
            </div>

            <span>
              EmployeeHub
            </span>

          </div>


          <div className="welcome-content">

            <h1>
              Welcome
              <br />
              Back!
            </h1>


            <p>
              Manage your employees efficiently
              and securely from one place.
            </p>


            {/* LEFT SIDE SIGN IN */}
            <button
              type="button"
              className="outline-btn"
              onClick={() => navigate("/signin")}
            >
              SIGN IN
            </button>

          </div>


          <div className="auth-footer">

            Secure Employee Management

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="auth-right">

          <div className="form-container">


            <span className="form-badge">

              JOIN OUR TEAM

            </span>


            <h1>
              Create Account
            </h1>


            <p className="subtitle">

              Create your account and start
              managing employees.

            </p>


            {/* REGISTRATION FORM */}

            <form onSubmit={handleSubmit}>


              {/* USERNAME */}

              <div className="input-group">

                <span>👤</span>

                <input
                  type="text"
                  name="username"
                  placeholder="Full Name"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* EMAIL */}

              <div className="input-group">

                <span>✉️</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* PASSWORD */}

              <div className="input-group">

                <span>🔒</span>

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* CONFIRM PASSWORD */}

              <div className="input-group">

                <span>🔐</span>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* MESSAGE */}

              {message && (

                <p
                  style={{
                    textAlign: "center",
                    marginBottom: "15px",
                    color: message.toLowerCase().includes("success")
                      ? "#087f72"
                      : "#dc2626",
                    fontWeight: "600"
                  }}
                >

                  {message}

                </p>

              )}


              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="primary-btn"
              >

                CREATE ACCOUNT

                <span>→</span>

              </button>


            </form>


            {/* BOTTOM SIGN IN */}

            <p className="mobile-login">

              Already have an account?

              <button
                type="button"
                onClick={() => navigate("/signin")}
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

export default Registration;