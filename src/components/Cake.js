import { useState } from 'react';
import './Cake.css';

function Cake({ onBlowCandle }) {
  const [candles, setCandles] = useState(
    Array.from({ length: 5 }, (_, i) => ({ id: i, lit: true }))
  );
  const [allBlown, setAllBlown] = useState(false);

  const handleBlowCandle = () => {
    const newCandles = candles.map(candle => ({
      ...candle,
      lit: false
    }));
    setCandles(newCandles);
    setAllBlown(true);

    // Trigger next page after animation
    setTimeout(() => {
      onBlowCandle();
    }, 2000);
  };

  return (
    <div className="cake-container">
      <div className="confetti-background"></div>

      <h2 className="cake-title">Make a Wish! 🎂</h2>

      <div className="cake-scene">
        {/* Cake Body */}
        <div className="cake">
          <div className="cake-layer cake-top">
            <div className="cake-frosting">
              {/* Candles */}
              <div className="candles-wrapper">
                {candles.map((candle) => (
                  <div key={candle.id} className="candle-container">
                    <div className="candle"></div>
                    {candle.lit && (
                      <div className="flame">
                        <div className="flame-inner"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cake-layer cake-middle"></div>
          <div className="cake-layer cake-bottom"></div>

          <div className="cake-plate"></div>
        </div>

        {/* Sparkles */}
        <div className="sparkles-container">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="sparkle" style={{
              '--delay': `${i * 0.2}s`
            }}></div>
          ))}
        </div>
      </div>

      <div className="blow-section">
        <p className="blow-instruction">
          {allBlown ? '✨ Great! Moving on to your surprise... ✨' : 'Blow the candles and make a wish! 🌬️'}
        </p>
        
        {!allBlown && (
          <button className="blow-button" onClick={handleBlowCandle}>
            🌬️ Blow the Candle 🌬️
          </button>
        )}

        {allBlown && (
          <div className="blown-message">
            <span className="celebration">🎉 🎊 ✨</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cake;
