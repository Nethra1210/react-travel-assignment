import { useState, useEffect } from "react";

const POST_IMAGES = [
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=300&q=80",
];

const SAVED_IMAGES = [
  "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=300&q=80",
];

function Profile() {
  const [activeTab, setActiveTab] = useState("posts");
  const [darkMode, setDarkMode] = useState(() => {
    // Check if the phone container already has 'dark' class
    return document.querySelector(".phone")?.classList.contains("dark") || false;
  });

  useEffect(() => {
    const phoneElement = document.querySelector(".phone");
    if (phoneElement) {
      if (darkMode) {
        phoneElement.classList.add("dark");
      } else {
        phoneElement.classList.remove("dark");
      }
    }
  }, [darkMode]);

  const imagesToShow = activeTab === "posts" ? POST_IMAGES : SAVED_IMAGES;

  return (
    <div className="fade-in">
      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-avatar-container">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
            alt="Emma Watson" 
            className="profile-avatar"
          />
          <div className="profile-active-dot"></div>
        </div>
        <h2 className="profile-name">Emma Watson</h2>
        <p className="profile-username">@emma_explorer</p>
        <p className="profile-bio">
          Travel Blogger & Photographer. Chasing sunsets and hidden paths around the globe. 🌍📸
        </p>
        
        {/* Profile Stats */}
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-val">120</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-val">24.5k</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat-item">
            <span className="stat-val">482</span>
            <span className="stat-label">Following</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        <div 
          className={`profile-tab ${activeTab === "posts" ? "active" : ""}`}
          onClick={() => setActiveTab("posts")}
        >
          My Posts
        </div>
        <div 
          className={`profile-tab ${activeTab === "saved" ? "active" : ""}`}
          onClick={() => setActiveTab("saved")}
        >
          Bookmarked
        </div>
      </div>

      {/* Grid view of photos */}
      <div className="grid-container">
        {imagesToShow.map((imgUrl, idx) => (
          <div key={idx} className="grid-item">
            <img src={imgUrl} alt={`grid-pic-${idx}`} />
          </div>
        ))}
      </div>

      {/* Settings Menu Card */}
      <div className="settings-menu">
        {/* Toggle Dark Mode */}
        <div className="settings-item">
          <div className="settings-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
            <span>Dark Theme</span>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider"></span>
          </label>
        </div>

        {/* Notifications Setting */}
        <div className="settings-item" onClick={() => alert("Notification settings coming soon!")}>
          <div className="settings-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span>Notifications</span>
          </div>
          <span className="settings-arrow">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </span>
        </div>

        {/* Account Privacy */}
        <div className="settings-item" onClick={() => alert("Privacy settings coming soon!")}>
          <div className="settings-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span>Privacy & Security</span>
          </div>
          <span className="settings-arrow">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Profile;