import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/memories.css';

import foto1 from '../assets/memories/efeito.jpeg';
import foto2 from '../assets/memories/fav.jpeg';
import foto3 from '../assets/memories/foto2.jpg';
import foto4 from '../assets/memories/polaroidfav.jpeg';

const initialMemories = [
  {
    id: 1, x: "16%", y: "28%", cardX: "10%", cardY: "58%",
    img: foto1, title: "Bem adultos", date: " 2026",
    lat: "23.5505° S", sync: "098-SYNC", text: "Fotinha no cha do miguel"
  },
  {
    id: 2, x: "36%", y: "18%", cardX: "28%", cardY: "68%",
    img: foto2, title: "Perfeita conection", date: " Novembro 2025",
    lat: "22.9068° S", sync: "045-SYNC", text: "Cada segundo parecia infinito."
  },
  {
    id: 3, x: "58%", y: "30%", cardX: "50%", cardY: "58%",
    img: foto3, title: "Primeira Foto de casal", date: " Junho 2022",
    lat: "15.7975° S", sync: "99B-SYNC", text: "As estrelas nunca pareceram tão próximas."
  },
  {
    id: 4, x: "82%", y: "22%", cardX: "72%", cardY: "66%",
    img: foto4, title: "Polaroide perfect", date: " Novembro 2025",
    lat: "23.5505° S", sync: "112-SYNC", text: "Um pedaço do nosso universo."
  },
];

function Memories() {
  const [memories, setMemories] = useState([]);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newText, setNewText] = useState('');
  const [base64Image, setBase64Image] = useState('');

  useEffect(() => {
    const localData = localStorage.getItem('nebula_memories');
    if (localData) {
      setMemories(JSON.parse(localData));
    } else {
      setMemories(initialMemories);
      localStorage.setItem('nebula_memories', JSON.stringify(initialMemories));
    }

    const glow = document.querySelector('.cursor-glow');
    const moveGlow = (e) => {
      if (glow) {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', moveGlow);
    return () => window.removeEventListener('mousemove', moveGlow);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBase64Image(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!newTitle || !newText || !newDate) return;

    const randomX = Math.floor(Math.random() * 70) + 15;
    const randomY = Math.floor(Math.random() * 30) + 15;

    const newMemory = {
      id: Date.now(),
      x: `${randomX}%`,
      y: `${randomY}%`,
      cardX: `${randomX - 6}%`,
      cardY: `${randomY + 35}%`,
      img: base64Image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500',
      title: newTitle,
      date: newDate,
      lat: `${(Math.random() * 90).toFixed(4)}° S`,
      sync: `${Math.floor(Math.random() * 900) + 100}-SYNC`,
      text: newText
    };

    const updatedMemories = [...memories, newMemory];
    setMemories(updatedMemories);
    localStorage.setItem('nebula_memories', JSON.stringify(updatedMemories));

    setNewTitle(''); setNewDate(''); setNewText(''); setBase64Image('');
    setIsFormOpen(false);
  };

  return (
    <div className="universe-container">
      <div className="cursor-glow"></div>
      <div className="deep-space-bg"></div>
      <div className="space-gradient"></div>
      <div className="nebula nebula1"></div>
      <div className="nebula nebula2"></div>
      <div className="stars-layer"></div>
      <div className="stars-layer layer2"></div>
      <div className="floating-particles"></div>

      <svg className="constellation-lines">
        <defs>
          <filter id="glow-path">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <motion.path
          d="M 200 180 L 420 130 L 700 210 L 1000 160"
          className="path-glow"
          filter="url(#glow-path)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 4, ease: 'easeInOut' }}
        />
      </svg>

      <div className="star-points">
        {memories.map((m) => (
          <motion.div
            key={m.id}
            className="star"
            style={{ left: m.x, top: m.y }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            whileHover={{ scale: 2 }}
            onClick={() => setSelectedMemory(m)}
          >
            <div className="star-core"></div>
            <div className="star-aura"></div>
            <span className="star-label">{m.title}</span>
          </motion.div>
        ))}
      </div>

      <header className="fui-nav" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div className="title-block">
          <motion.h1 initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
            Nossas Memórias
          </motion.h1>
          <p className="subtitle-tech">CONSTELAÇÕES • NOSSO UNIVERSO • MEMÓRIAS</p>
        </div>

        <motion.button 
          className="add-memory-btn"
          onClick={() => setIsFormOpen(true)}
          whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(168, 85, 247, 0.6)" }}
          whileTap={{ scale: 0.95 }}
          style={{ background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.5)', color: '#fff', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', letterSpacing: '1px', backdropFilter: 'blur(5px)', transition: 'all 0.3s ease' }}
        >
          ➕ Expandir Universo
        </motion.button>
      </header>

      <main className="memories-grid">
        {memories.map((m) => (
          <motion.div key={m.id} className="memories-card-wrapper" style={{ left: m.cardX, top: m.cardY }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -10 }}>
            <div className="hud-line-connector"></div>
            <div className="glow-border">
              <div className="card-body">
                <div className="photo-frame">
                  <img src={m.img} alt={m.title} />
                  <div className="scanline-effect"></div>
                </div>
                <div className="photo-info">
                  <div className="meta-header">
                    <span className="meta-tag">{m.sync}</span>
                    <span className="meta-tag">{m.lat}</span>
                  </div>
                  <h3 className="card-title-tech">{m.title}</h3>
                  <p className="card-date-tech">{m.date}</p>
                  <div className="eq-bars">
                    {[...Array(12)].map((_, i) => (
                      <motion.div key={i} className="eq-bar" animate={{ height: [4, 18, 6, 15, 4] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.05 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </main>

      <AnimatePresence>
        {isFormOpen && (
          <motion.div className="memory-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsFormOpen(false)} style={{ zIndex: 10000 }}>
            <motion.div className="memory-modal-content" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={(e) => e.stopPropagation()} style={{ padding: '30px', maxWidth: '450px', background: 'rgba(15, 12, 30, 0.85)', border: '1px solid rgba(168, 85, 247, 0.4)' }}>
              <h2 style={{ marginBottom: '5px', fontSize: '1.5rem' }}>Nova Coordenada Estelar</h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginBottom: '20px' }}>Grave um novo momento na história da Nebulosa.</p>
              
              <form onSubmit={handleAddMemory} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="text" placeholder="Título da Memória" value={newTitle} onChange={e => setNewTitle(e.target.value)} required style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff' }} />
                <input type="text" placeholder="Data" value={newDate} onChange={e => setNewDate(e.target.value)} required style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff' }} />
                
                <label htmlFor="file-upload" style={{ cursor: 'pointer', background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(168, 85, 247, 0.5)', padding: '12px', borderRadius: '8px', color: '#fff', textAlign: 'center' }}>
                  {base64Image ? "✓ Foto Carregada" : "📸 Selecionar Foto do Dispositivo"}
                </label>
                <input id="file-upload" type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                
                <textarea placeholder="Relato da sua memória" rows="4" value={newText} onChange={e => setNewText(e.target.value)} required style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', resize: 'none' }} />
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button type="button" onClick={() => setIsFormOpen(false)} style={{ flex: 1, background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '12px', borderRadius: '8px', cursor: 'pointer' }}>Abortar</button>
                  <button type="submit" style={{ flex: 1, background: 'rgb(168, 85, 247)', border: 'none', color: '#fff', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Alimentar Núcleo</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div className="memory-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedMemory(null)} style={{ zIndex: 10001 }}>
            <motion.div className="memory-modal-content" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <img src={selectedMemory.img} alt={selectedMemory.title} />
              <h2>{selectedMemory.title}</h2>
              <span>{selectedMemory.date}</span>
              <p>{selectedMemory.text}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Memories;