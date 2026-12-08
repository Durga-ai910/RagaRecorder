
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyRecordings() {
  const navigate = useNavigate();

  const [recordings, setRecordings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRecordings() {
      try {
        const user = JSON.parse(
          localStorage.getItem("user") || "null"
        );

        if (!user?.id) {
          setError("Please login to view your recordings.");
          return;
        }

        const response = await fetch(
          `http://localhost:8080/api/recordings?userId=${user.id}`
        );

        if (!response.ok) {
          throw new Error("Unable to load your recordings.");
        }

        const data = await response.json();

        setRecordings(data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadRecordings();
  }, []);

  function formatDate(date) {
    return new Date(date).toLocaleDateString();
  }

  function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  return (
    <div className="my-recordings-page">

      <header className="library-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <h2>𝄞 Raga Recorder</h2>
      </header>

      <main className="simple-library">

        <div className="library-heading">

          <div>
            <h1>My Recordings</h1>
            <p>Your music, saved in one place.</p>
          </div>

          <button
            className="new-recording-btn"
            onClick={() => navigate("/record")}
          >
            + Record New Song
          </button>

        </div>

        {loading ? (

          <p>Loading your recordings...</p>

        ) : error ? (

          <p style={{ color: "red" }}>{error}</p>

        ) : recordings.length === 0 ? (

          <div className="no-recordings">
            <span>🎵</span>
            <h2>No recordings yet</h2>
            <p>
              Your beautiful songs will appear here.
              Start recording your first song!
            </p>
          </div>

        ) : (

          <div className="recordings-list">

            <h2>🎶 Your Saved Songs ({recordings.length})</h2>

            {recordings.map(recording => (

              <div className="recording-item" key={recording.id}>

                <span>🎵</span>

                <div>
                  <h4>{recording.title}</h4>

                  <p>
                    {formatDate(recording.recordedAt)}
                  </p>

                  <small>
                    {formatDuration(recording.duration)}
                  </small>
                </div>

                <audio
                  controls
                  preload="none"
                  src={`http://localhost:8080/api/recordings/${recording.id}/audio`}
                >
                  Your browser does not support audio playback.
                </audio>

              </div>

            ))}

          </div>

        )}

      </main>
    </div>
  );
}

export default MyRecordings;
