import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STORIES = [
  { id: 1, name: "Your Story", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" },
  { id: 2, name: "Sarah J.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" },
  { id: 3, name: "David C.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
  { id: 4, name: "Miku S.", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80" },
  { id: 5, name: "Alex M.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80" },
];

const CATEGORIES = ["All", "Trending", "Nature", "Adventure"];

const POSTS = [
  {
    id: "swiss-alps",
    title: "Swiss Alps Adventure",
    tag: "Nature",
    likes: "1.2k",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    desc: "Witness the majestic peaks and snow-covered valleys of Switzerland. A complete guide to scenic hiking routes and cozy chalet stays.",
    author: "Sarah Jenkins",
    authorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
  },
  {
    id: "tokyo-nights",
    title: "Tokyo Neon Nights",
    tag: "Trending",
    likes: "2.4k",
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
    desc: "Immerse yourself in the glowing neon streets, futuristic arcades, and hidden culinary gems of Shinjuku and Shibuya.",
    author: "Miku Sato",
    authorImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80",
  },
  {
    id: "bolivia-salt",
    title: "Salar de Uyuni Oasis",
    tag: "Adventure",
    likes: "940",
    img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
    desc: "Explore the world's largest salt flat in Bolivia. When covered with water, it becomes a giant mirror reflecting the clear sky above.",
    author: "David Chen",
    authorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
  },
];

function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [likesCount, setLikesCount] = useState({});

  const handleLike = (postId, e) => {
    e.stopPropagation();
    setLikesCount(prev => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const filteredPosts = POSTS.filter(post => {
    const matchesCategory = activeCategory === "All" || post.tag === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="home-header">
        <div>
          <h1>Discover Wonders</h1>
          <p className="subtitle">Find your next unique getaway</p>
        </div>
        <img 
          src={STORIES[0].img} 
          alt="Profile Avatar" 
          className="header-avatar"
          onClick={() => navigate("/profile")}
        />
      </div>

      {/* Stories list */}
      <div className="stories-container">
        {STORIES.map(story => (
          <div key={story.id} className="story-wrapper">
            <div className="story-circle">
              <img src={story.img} alt={story.name} className="story-image" />
            </div>
            <span className="story-name">{story.name}</span>
          </div>
        ))}
      </div>

      {/* Search Input */}
      <div className="search-box">
        {/* Search SVG */}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input 
          type="text" 
          placeholder="Search destinations..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Filter list */}
      <div className="categories-container">
        {CATEGORIES.map(category => (
          <button 
            key={category} 
            className={`category-pill ${activeCategory === category ? "active" : ""}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Posts Feed list */}
      <div className="posts-feed">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div 
              key={post.id} 
              className="post-card"
              onClick={() => navigate("/details", { state: { post } })}
              style={{ cursor: "pointer" }}
            >
              <div className="post-image-container">
                <img src={post.img} alt={post.title} className="post-image" />
                <span className="post-tag">{post.tag}</span>
                <span className="post-like-badge">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                  {likesCount[post.id] ? "Liked" : post.likes}
                </span>
              </div>
              <div className="post-content">
                <h3 className="post-title">{post.title}</h3>
                <p className="post-description">{post.desc}</p>
                <div className="post-footer">
                  <div className="post-author">
                    <img src={post.authorImg} alt={post.author} className="author-avatar" />
                    <span className="author-name">{post.author}</span>
                  </div>
                  <button 
                    className="post-action-btn"
                    onClick={(e) => handleLike(post.id, e)}
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill={likesCount[post.id] ? "var(--secondary)" : "none"} stroke={likesCount[post.id] ? "var(--secondary)" : "currentColor"} strokeWidth="2.5">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: "20px" }}>
            No adventures found. Try another search!
          </p>
        )}
      </div>
    </div>
  );
}

export default Home;