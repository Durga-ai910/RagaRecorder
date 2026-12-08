
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const userName = user?.name || "User";

  const [recordings, setRecordings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:8080/api/recordings?userId=${user.id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load recordings");
        }
        return response.json();
      })
      .then((data) => {
        setRecordings(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user?.id, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <h1>𝄞 Raga</h1>
          <h2>Recorder</h2>
          <p>Sing • Record • Relive</p>
        </div>

        <nav className="sidebar-menu">
          <div className="menu-item active"
            onClick={() => navigate("/dashboard")}>
            🏠 Dashboard
          </div>

          <div className="menu-item"
            onClick={() => navigate("/record")}>
            🎙️ Record Music
          </div>

          <div className="menu-item"
            onClick={() => navigate("/my-recordings")}>
            🎵 My Recordings
          </div>

          <div className="menu-item"
            onClick={() => navigate("/my-profile")}>
            👤 My Profile
          </div>

          <div className="menu-item"
            onClick={() => navigate("/settings")}>
            ⚙️ Settings
          </div>

          <div className="menu-item" onClick={handleLogout}>
            🚪 Logout
          </div>
        </nav>

        <div className="sidebar-footer">
          Music is the language of the soul... 🎶
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <h3>🎵 Let the music flow...</h3>

          <div className="user-info">
            👤 Welcome, {userName}!
          </div>
        </header>

        <section className="welcome-banner">
          <h1>Welcome to</h1>
          <h2>Raga Recorder, {userName}!</h2>

          <p>
            Capture your voice, preserve your music...
            <br />
            and keep the melody forever! 💛
          </p>
        </section>

        <section className="dashboard-bottom">
          <div className="recent-recordings">
            <h2>📊 Recent Recordings</h2>

            {loading && <p>Loading your recordings...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && recordings.length === 0 && (
              <p>No recordings yet. Start recording your music! 🎙️</p>
            )}

            {!loading && !error &&
              recordings.slice(0, 5).map((recording) => (
                <div className="recording-item" key={recording.id}>
                  <span>▶️</span>

                  <div>
                    <h4>{recording.title}</h4>
                    <p>{formatDate(recording.recordedAt)}</p>
                  </div>

                  <small>
                    {formatDuration(recording.duration || 0)}
                  </small>
                </div>
              ))}

            {recordings.length > 0 && (
              <button onClick={() => navigate("/my-recordings")}>
                View All Recordings
              </button>
            )}
          </div>

          <div className="music-journey">
            <h2>Your Music Journey</h2>

            <div className="music-count">🎵</div>

            <h1>{loading ? "..." : recordings.length}</h1>

            <p>Recordings</p>

            <blockquote>
              "Keep singing...
              <br />
              Your voice creates magic!"
            </blockquote>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
