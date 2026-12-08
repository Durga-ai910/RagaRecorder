
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    autoplay: false
  });

  function handleToggle(event) {
    const { name, checked } = event.target;

    setSettings({
      ...settings,
      [name]: checked
    });
  }

  return (
    <div className="settings-page">

      <header className="settings-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <h2>𝄞 Raga Recorder</h2>
      </header>

      <main className="settings-content">

        <h1>Settings</h1>
        <p>Customize your Raga Recorder experience.</p>

        <div className="settings-card">

          <h2>General Settings</h2>

          <div className="setting-item">
            <div>
              <h3>Notifications</h3>
              <p>Receive app notifications.</p>
            </div>

            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleToggle}
            />
          </div>

          <div className="setting-item">
            <div>
              <h3>Dark Mode</h3>
              <p>Use a dark appearance.</p>
            </div>

            <input
              type="checkbox"
              name="darkMode"
              checked={settings.darkMode}
              onChange={handleToggle}
            />
          </div>

          <div className="setting-item">
            <div>
              <h3>Autoplay</h3>
              <p>Automatically play the next recording.</p>
            </div>

            <input
              type="checkbox"
              name="autoplay"
              checked={settings.autoplay}
              onChange={handleToggle}
            />
          </div>

        </div>

      </main>

    </div>
  );
}

export default Settings;
