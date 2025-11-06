import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../Components/Story.css';

const Story = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [storyData, setStoryData] = useState(null);
  

  useEffect(() => {
    fetchStoryData();
  }, [id]);

  const fetchStoryData = async () => {
    try {
      const response = await axios.get(`https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`);
      setStoryData(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const getFirstImage = (imageArray) => imageArray?.[0] || '';

  const getAllParagraphs = (story) => {
    const paragraphs = [];
    story.Storyadvenure?.content?.forEach(section => {
      if (section.Paragraph) paragraphs.push(...section.Paragraph);
    });
    return paragraphs;
  };

  if (!storyData) {
    return null;
  }

  return (
    <div className="story-detail-page">
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <img
          src={`https://ik.imagekit.io/dev24/${getFirstImage(storyData.Image)}`}
          alt={storyData.Title}
          className="hero-image"
        />
        
        <div className="hero-content">
          <button className="back-button" onClick={() => navigate('/')}>
             Back
          </button>
          <h1 className="hero-title">{storyData.Title}</h1>
          {storyData.Status && (
            <span className="hero-status-badge">{storyData.Status}</span>
          )}
        </div>
      </div>

      <div className="content-section">
        {storyData.Storyadvenure?.Storytitle && (
          <div className="story-section">
            <h2 className="section-title">Introduction</h2>
            <p className="story-text">{storyData.Storyadvenure.Storytitle}</p>
          </div>
        )}

        {getAllParagraphs(storyData).length > 0 && (
          <div className="story-section">
            <h2 className="section-title">The Story</h2>
            {getAllParagraphs(storyData).map((para, index) => (
              <p key={index} className="story-paragraph">
                {para}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Story;

