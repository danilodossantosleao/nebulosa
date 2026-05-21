import './App.css';
import { useState, useRef, useEffect } from 'react'; // Importados para controlar o áudio
import { HashRouter as Router, Routes, Route } from 'react-router-dom'; // Trocado para HashRouter para suportar o Electron
import { AnimatePresence } from 'framer-motion';

// Importação da música globalizada
import spaceMusic from './assets/space.mp3'; 

import MemoryDetail from './pages/MemoryDetail';
import Home from './pages/Home';
import Memories from './pages/Memories';
import Emotions from './pages/Emotions';
import Capsules from './pages/Capsules';
import Goals from './pages/Goals';

function App() {
  const [muted, setMuted] = useState(true); // Boa prática: começa mutado para navegadores não bloquearem
  const audioRef = useRef(null);

  // Define o volume inicial assim que o app carrega
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.25;
    }
  }, []);

  // Função para tocar e pausar globalmente
  const togglePlay = () => {
    if (audioRef.current) {
      if (muted) {
        audioRef.current.play().catch((err) => {
          console.log("Aguardando interação inicial do usuário para rodar o som:", err);
        });
      } else {
        audioRef.current.pause();
      }
      setMuted(!muted);
    }
  };

  return (
    <Router>
      {/* ELEMENTO DE ÁUDIO GLOBAL: Fica fora de Routes, nunca morre ao mudar de página */}
      <audio ref={audioRef} src={spaceMusic} loop />

      {/* PLAYER DE MÚSICA FIXO GLOBAL */}
      <div className="music-player global-player">
        <div className="music-cover">🌌</div>
        <div className="music-info">
          <h4>Dan</h4>
          <span>Erika</span>
        </div>
        <button className="play-btn" onClick={togglePlay}>
          {muted ? '🔇' : '▶'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/emotions" element={<Emotions />} />
          <Route path="/capsules" element={<Capsules />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/memory/:id" element={<MemoryDetail />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;