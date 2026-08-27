import { Monitor, Bell, Info } from "lucide-react";
import { useEffect, useState } from "react";

import "./Settings.css";

function Settings() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  // APPLY DARK MODE TO WHOLE APPLICATION
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <h1>Settings</h1>

        <p>
          Manage your application preferences and settings
        </p>
      </div>

      {/* APPEARANCE */}
      <div className="settings-card">

        <div className="settings-section-title">
          <div className="settings-icon appearance-icon">
            <Monitor size={24} />
          </div>

          <div>
            <h2>Appearance</h2>

            <p>
              Customize how the application looks
            </p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h3>Dark Mode</h3>

            <p>
              Switch between light and dark appearance
            </p>
          </div>

          <button
            type="button"
            className={`toggle-switch ${
              darkMode ? "active" : ""
            }`}
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
          >
            <span />
          </button>
        </div>

      </div>

      {/* NOTIFICATIONS */}
      <div className="settings-card">

        <div className="settings-section-title">
          <div className="settings-icon notification-icon">
            <Bell size={24} />
          </div>

          <div>
            <h2>Notifications</h2>

            <p>
              Manage notification preferences
            </p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h3>Enable Notifications</h3>

            <p>
              Receive notifications from the application
            </p>
          </div>

          <button
            type="button"
            className={`toggle-switch ${
              notifications ? "active" : ""
            }`}
            onClick={() =>
              setNotifications((prev) => !prev)
            }
          >
            <span />
          </button>
        </div>

        <div className="settings-option">
          <div>
            <h3>Email Notifications</h3>

            <p>
              Receive important updates through email
            </p>
          </div>

          <button
            type="button"
            className={`toggle-switch ${
              emailNotifications ? "active" : ""
            }`}
            onClick={() =>
              setEmailNotifications((prev) => !prev)
            }
          >
            <span />
          </button>
        </div>

      </div>

      {/* SYSTEM INFORMATION */}
      <div className="settings-card">

        <div className="settings-section-title">
          <div className="settings-icon system-icon">
            <Info size={24} />
          </div>

          <div>
            <h2>System Information</h2>

            <p>
              Information about your application
            </p>
          </div>
        </div>

        <div className="system-information">

          <div>
            <span>Application</span>
            <strong>Employee Management</strong>
          </div>

          <div>
            <span>Version</span>
            <strong>1.0.0</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;