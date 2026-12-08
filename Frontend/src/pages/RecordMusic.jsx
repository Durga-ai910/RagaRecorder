
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function RecordMusic() {
  const navigate = useNavigate();

  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [songName, setSongName] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  async function startRecording() {
    try {
      setMessage("");

      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        setMessage("Your browser does not support audio recording.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      streamRef.current = stream;
      chunksRef.current = [];

      setRecordedBlob(null);
      setPreviewUrl("");
      setSeconds(0);
      elapsedRef.current = 0;

      clearInterval(timerRef.current);

      let recorder;

      if (MediaRecorder.isTypeSupported("audio/webm")) {
        recorder = new MediaRecorder(stream, {
          mimeType: "audio/webm"
        });
      } else {
        recorder = new MediaRecorder(stream);
      }

      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm"
        });

        setRecordedBlob(audioBlob);
        setPreviewUrl(URL.createObjectURL(audioBlob));
        setRecording(false);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };

      startTimeRef.current = Date.now();

      recorder.start();
      setRecording(true);

      timerRef.current = setInterval(() => {
        const elapsed = Math.floor(
          (Date.now() - startTimeRef.current) / 1000
        );

        elapsedRef.current = elapsed;
        setSeconds(elapsed);
      }, 250);

    } catch (error) {
      setMessage("Microphone access denied. Please allow microphone permission.");
    }
  }

  function stopRecording() {
    clearInterval(timerRef.current);
    timerRef.current = null;

    if (startTimeRef.current) {
      const finalSeconds = Math.floor(
        (Date.now() - startTimeRef.current) / 1000
      );

      elapsedRef.current = finalSeconds;
      setSeconds(finalSeconds);
      startTimeRef.current = null;
    }

    if (recorderRef.current && recorderRef.current.state === "recording") {
      recorderRef.current.stop();
    }

    setRecording(false);
  }

  async function handleSave() {
    if (!songName.trim()) {
      setMessage("Please enter a song name.");
      return;
    }

    if (!recordedBlob) {
      setMessage("Please record a song first.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user?.id) {
      setMessage("Please login again. User information not found.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const formData = new FormData();

      formData.append("userId", user.id);
      formData.append("title", songName.trim());
      formData.append("duration", elapsedRef.current);

      formData.append(
        "audioFile",
        recordedBlob,
        "recording.webm"
      );

      const response = await fetch(
        "http://localhost:8080/api/recordings/upload",
        {
          method: "POST",
          body: formData
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Upload failed");
      }

      alert("Your recording has been saved to MySQL successfully!");

      navigate("/my-recordings");

    } catch (error) {
      setMessage(error.message || "Unable to save recording. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="record-page">

      <header className="record-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <h2>🎵 Raga Recorder</h2>
      </header>

      <main className="record-content">

        <h1>Record Your Music</h1>
        <p>Let your voice create beautiful memories.</p>

        <div className="record-card">

          <div className="microphone-icon">🎙️</div>

          <h2>
            {recording ? "Recording..." : "Ready to Record?"}
          </h2>

          <p>
            {recording
              ? "Your musical journey is being captured!"
              : "Take a deep breath and start singing."}
          </p>

          <div className="record-timer">
            {formatTime(seconds)}
          </div>

          <div className="record-controls">

            <button
              className="start-record"
              onClick={startRecording}
              disabled={recording || saving}
            >
              ● Start Recording
            </button>

            <button
              className="stop-record"
              onClick={stopRecording}
              disabled={!recording}
            >
              ■ Stop
            </button>

          </div>

          {recordedBlob && (
            <div className="record-save-section">

              <h3>🎧 Preview Your Recording</h3>

              <audio controls src={previewUrl} />

              <input
                type="text"
                placeholder="Enter song name"
                value={songName}
                onChange={(event) => setSongName(event.target.value)}
              />

              <button
                className="new-recording-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Uploading..." : "Save Recording"}
              </button>

            </div>
          )}

          {message && (
            <p style={{ color: "red" }}>{message}</p>
          )}

          <p className="record-note">
            Sing freely. Your music deserves to be remembered!
          </p>

        </div>

      </main>
    </div>
  );
}

export default RecordMusic;
