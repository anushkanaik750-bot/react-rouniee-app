import { useState } from 'react';
import './CakePage.css';
import cakeImage from '../assets/cake.jpg';

function CakePage({ onBlowCandle }) {
  const [allBlown, setAllBlown] = useState(false);

  const handleBlowCandle = () => {
    setAllBlown(true);

    setTimeout(() => {
      onBlowCandle();
    }, 2500);
  };

  return (
    <div className="cake-container">

      <h1 className="cake-title">
        🎂 MAKE A WISH 🎂
      </h1>

      <p className="blow-instruction">
        {allBlown
          ? '✨ Wish accepted... Opening your surprise ✨'
          : '💖 Close your eyes, make a wish and blow the candles 💖'}
      </p>

      <div className="cake-scene">
        <img
          src={cakeImage}
          alt="Birthday Cake"
          className="cake-image"
        />
      </div>

      {!allBlown ? (
        <button
          className="blow-button"
          onClick={handleBlowCandle}
        >
          💨 BLOW THE CANDLES 💨
        </button>
      ) : (
        <div className="blown-message">
          <span className="celebration">
            🎉 🎂 💖 ✨ 🎊
          </span>
        </div>
      )}

    </div>
  );
}

export default CakePage;