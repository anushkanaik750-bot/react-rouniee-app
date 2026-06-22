import { useState } from 'react';
import './SurprisePage.css';

import surprise1 from '../assets/surprise1.jpeg';
import surprise2 from '../assets/surprise2.jpeg';
import surprise3 from '../assets/surprise3.jpeg';

function SurprisePage() {
  const [selectedSurprise, setSelectedSurprise] = useState(null);

  const surprises = [
    {
      id: 1,
      image: surprise1,
      wish: 'You make my everyday special by always being there with me all the time... My chaos, My Troublemaker, My Strength, My daily vitamin C.. I love you more and more Rouniee! 💕'
    },
    {
      id: 2,
      image: surprise2,
      wish: 'Ik and You also know how bad I am in surprises.. but thank you for always appreciating and supporting me... asach sobt rha but plss ghai noko.. I’m always with u no matter what!!! Jevha time yenr tevha parents la sangu apan... ik its tough for u but trust me ill make everything right... ✨💕'
    },
    {
      id: 3,
      image: surprise3,
      wish: 'Asach mazhi kalji ghet rha.. chuki zhalyvr orad ani asach fights,masti karat rahu till forever.... You will always be my favourite person and my secret gossiper... I do fucked up in many things but I wont fuckup our bond/relation for sure..! 🎂❤️'
    }
  ];

  const handleImageClick = (id) => {
    setSelectedSurprise(selectedSurprise === id ? null : id);
  };

  return (
    <div className="surprise-container">
      <h2 className="surprise-title">🎁 YOUR SURPRISE 🎁</h2>

      <p className="surprise-instruction">
        Click on any image to reveal your wishes
      </p>

      <div className="surprises-grid">
        {surprises.map((surprise) => (
          <div
            key={surprise.id}
            className="surprise-card"
            onClick={() => handleImageClick(surprise.id)}
          >
            <div
              className={`surprise-image ${
                selectedSurprise === surprise.id ? 'active' : ''
              }`}
            >
              <img
                src={surprise.image}
                alt={`surprise-${surprise.id}`}
                className="surprise-photo"
              />

              {selectedSurprise === surprise.id && (
                <div className="wish-overlay">
                  <p className="wish-text">{surprise.wish}</p>
                </div>
              )}
            </div>

            {selectedSurprise !== surprise.id && (
              <p className="click-text">
                Click to view your wish ❤️
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="final-message">
        <h3>🎉 Once Again HAPPY BIRTHDAY MY LOVE! 🎉</h3>
        <p className="love-note">
          HAPPY ROUNIEE DAY 💕✨
        </p>
      </div>
    </div>
  );
}

export default SurprisePage;