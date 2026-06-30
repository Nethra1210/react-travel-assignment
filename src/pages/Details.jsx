import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Fallback details if accessed directly without routing state
const DEFAULT_POST = {
  id: "swiss-alps",
  title: "Swiss Alps Adventure",
  tag: "Nature",
  likes: "1.2k",
  img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
  desc: "Witness the majestic peaks and snow-covered valleys of Switzerland. A complete guide to scenic hiking routes and cozy chalet stays.",
  author: "Sarah Jenkins",
  authorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
};

const COMMENTS = [
  { id: 1, user: "Alex Mercer", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80", time: "2h ago", text: "Wow, this looks absolutely stunning! Adding it to my bucket list immediately." },
  { id: 2, user: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80", time: "5h ago", text: "I went here last winter! The chalets are indeed cozy, and the views are unreal." },
];

function Details() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Use location state if available, otherwise fallback
  const post = location.state?.post || DEFAULT_POST;
  
  const [isFaved, setIsFaved] = useState(false);
  const [comments, setComments] = useState(COMMENTS);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const commentObj = {
      id: Date.now(),
      user: "You",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80", // user avatar
      time: "Just now",
      text: newComment,
    };
    
    setComments([commentObj, ...comments]);
    setNewComment("");
  };

  return (
    <div className="fade-in" style={{ position: "relative" }}>
      {/* Header Overlay Buttons */}
      <div className="details-back-header">
        <button className="back-btn" onClick={() => navigate("/")} aria-label="Go back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button 
          className="fav-btn" 
          onClick={() => setIsFaved(!isFaved)}
          aria-label="Add to favorites"
        >
          <svg viewBox="0 0 24 24" className={isFaved ? "active" : ""} fill={isFaved ? "var(--secondary)" : "none"} stroke={isFaved ? "var(--secondary)" : "currentColor"} strokeWidth="2.5">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>

      {/* Hero Image */}
      <div className="details-hero">
        <img src={post.img} alt={post.title} className="details-hero-img" />
        <div className="details-hero-overlay"></div>
      </div>

      {/* Info Card */}
      <div className="details-info-card">
        <span className="details-category">{post.tag}</span>
        <h2 className="details-title">{post.title}</h2>
        <div className="details-meta">
          <div className="details-meta-item">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>5 Days</span>
          </div>
          <div className="details-meta-item">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>4.9 (120 reviews)</span>
          </div>
          <div className="details-meta-item">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>Featured</span>
          </div>
        </div>
      </div>

      {/* Body content */}
      <div className="details-body">
        <p style={{ marginBottom: "16px" }}>
          {post.desc} This destination offers a rare combination of beautiful environments and unique cultures. 
          Travelers will find high-quality hospitality, exceptional scenic photo spots, and guided excursions 
          to historical landmarks.
        </p>
        <p>
          Make sure to pack warm gear and high-traction boots for exploring the wilderness, and don't forget 
          your camera to capture memories that will last a lifetime.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="details-action-bar">
        <button 
          className="action-btn-primary"
          onClick={() => alert(`Booking request initiated for: ${post.title}`)}
        >
          Book This Getaway
        </button>
        <button 
          className="action-btn-secondary"
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert("Link copied to clipboard!");
          }}
          aria-label="Share page"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
            <polyline points="16 6 12 2 8 6"></polyline>
            <line x1="12" y1="2" x2="12" y2="15"></line>
          </svg>
        </button>
      </div>

      {/* Comments section */}
      <div className="details-comments-section">
        <h4 className="details-section-title">Discussion ({comments.length})</h4>
        
        {/* Comment Input Form */}
        <form onSubmit={handleAddComment} style={{ display: "flex", gap: "10px", marginBottom: "18px" }}>
          <input 
            type="text" 
            placeholder="Share your thoughts..." 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: "12px",
              border: "1px solid var(--border-color)",
              outline: "none",
              fontSize: "13px",
            }}
          />
          <button 
            type="submit" 
            style={{
              background: "var(--primary)",
              color: "white",
              border: "none",
              padding: "0 16px",
              borderRadius: "12px",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Post
          </button>
        </form>

        {/* Comment list */}
        {comments.map(c => (
          <div key={c.id} className="comment-item">
            <img src={c.avatar} alt={c.user} className="comment-avatar" />
            <div className="comment-text-box">
              <div className="comment-header">
                <span className="comment-user">{c.user}</span>
                <span className="comment-time">{c.time}</span>
              </div>
              <p className="comment-body">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Details;