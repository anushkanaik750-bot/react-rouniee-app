import { useState, useRef } from "react";
import WelcomePage from "./pages/WelcomePage";
import CakePage from "./pages/CakePage";
import SurprisePage from "./pages/SurprisePage";

import song from "./assets/romantic-song.mp3";

function App() {
  const [page, setPage] = useState("welcome");
  const audioRef = useRef(null);

  const startJourney = () => {
    audioRef.current.play();
    setPage("cake");
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={song} type="audio/mpeg" />
      </audio>

      {page === "welcome" && (
        <WelcomePage onStart={startJourney} />
      )}

      {page === "cake" && (
        <CakePage
          onBlowCandle={() => setPage("surprise")}
        />
      )}

      {page === "surprise" && (
        <SurprisePage />
      )}
    </>
  );
}

export default App;