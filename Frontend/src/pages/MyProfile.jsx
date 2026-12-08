
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MyProfile() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("user") || "null");

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    fullName: savedUser?.name || "",
    email: savedUser?.email || "",
    phone: savedUser?.phone || ""
  });

  function handleChange(event) {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value
    });
  }

  function handleSave() {
    const updatedUser = {
      ...savedUser,
      name: profile.fullName,
      email: profile.email,
      phone: profile.phone
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    setIsEditing(false);
    alert("Profile updated successfully!");
  }

  return (
    <div className="profile-page">

      <header className="profile-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <h2>𝄞 Raga Recorder</h2>
      </header>

      <main className="profile-content">

        <h1>My Profile</h1>
        <p>Manage your personal information.</p>

        <div className="profile-card">

          <div className="profile-avatar">
            👤
          </div>

          <h2>{profile.fullName}</h2>
          <p>{profile.email}</p>

          <div className="profile-form">

            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              disabled={!isEditing}
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              disabled={!isEditing}
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              disabled={!isEditing}
            />

          </div>

          {!isEditing ? (
            <button
              className="edit-profile-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          ) : (
            <button
              className="edit-profile-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>
          )}

        </div>

      </main>

    </div>
  );
}

export default MyProfile;
