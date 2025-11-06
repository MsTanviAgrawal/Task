import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../Components/Home.css';

const Home = () => {
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const response = await axios.get('https://mxpertztestapi.onrender.com/api/sciencefiction');
      setStories(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCardClick = (id) => navigate(`/story/${id}`);

  const getFirstImage = (imageArray) => imageArray?.[0] || '';
  const getDescription = (story) => story.Storyadvenure?.Storytitle || '';

  return (
    <div className="home-page">
      <header className="header">
        <h1 className="title">Science Fiction Stories</h1>
        <p className="subtitle">Explore the vast universe of imagination</p>
      </header>

      <div className="stories-container">
        <div className="stories-grid">
          {stories.map((story) => (
            <div key={story._id} className="story-card" onClick={() => handleCardClick(story._id)}>
              <div className="card-image-container">
                {getFirstImage(story.Image) && (
                  <img
                    src={`https://ik.imagekit.io/dev24/${getFirstImage(story.Image)}`}
                    alt={story.Title}
                    className="card-image"
                  />
                )}
                <div className="card-overlay">
                  <span className="read-more">Read More →</span>
                </div>
              </div>

              <div className="card-content">
                <h2 className="card-title">{story.Title}</h2>
                {story.Status && <span className="status-badge">{story.Status}</span>}
                {getDescription(story) && (
                  <p className="card-description">{getDescription(story)}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

