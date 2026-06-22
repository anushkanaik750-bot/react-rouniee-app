import './WelcomePage.css';

function WelcomePage({ onStart }) {
  return (
    <div className="welcome-container">
      <div className="stars-background"></div>
      
      <div className="welcome-content">
        <div className="emoji-float emoji1">🎂</div>
        <div className="emoji-float emoji2">🎉</div>
        <div className="emoji-float emoji3">✨</div>
        <div className="emoji-float emoji4">💝</div>
        <div className="emoji-float emoji5">🎊</div>

        <h1 className="birthday-title">Happy Birthday 🥳</h1>
        
        <p className="birthday-subtitle">
          To The Love of My Life, Rouniee💖
        </p>

        <div className="hearts-animation">
          <span className="floating-heart">💖</span>
          <span className="floating-heart">💕</span>
          <span className="floating-heart">💗</span>
          <span className="floating-heart">💓</span>
        </div>

        <button className="start-button" onClick={onStart}>
          ✨ Let's Get Started ✨
        </button>

        <p className="instruction-text">Click the button to continue...</p>
      </div>
    </div>
  );
}

export default WelcomePage;
