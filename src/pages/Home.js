import '../styles/home.css'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Planet from '../components/Planet'
import ParticlesBackground from '../components/ParticlesBackground'
import ShootingStars from '../components/ShootingStars'
import memories from '../data/memories'
import { Link } from 'react-router-dom'
import { db } from '../firebaseConfig'
import { collection, addDoc, getDocs } from 'firebase/firestore'

function Home() {
  const criarMemoria = async () => {
    try {
      await addDoc(collection(db, "memories"), {
        title: "Primeiro encontro",
        text: "Foi o começo do nosso universo.",
        date: "12 Fevereiro 2025",
        createdAt: new Date()
      })
      console.log("Memória criada!")
    } catch (error) {
      console.log(error)
    }
  }

  const nebulaRef = useRef(null)
  const blackHoleRef = useRef(null)
  const universeRef = useRef(null)

  const [selectedMemory, setSelectedMemory] = useState(null)
  const [currentPhrase, setCurrentPhrase] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [firebaseMemories, setFirebaseMemories] = useState([])

  const phrases = [
    "Mesmo entre bilhões de estrelas, encontrei você.",
    "Nosso universo começou naquele primeiro olhar.",
    "Você transformou meu caos em constelação.",
    "Algumas almas parecem destinadas.",
    "O infinito ficou pequeno depois que te conheci."
  ]

  const carregarMemorias = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "memories"))
      const lista = []
      querySnapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          ...doc.data()
        })
      })
      setFirebaseMemories(lista)
      console.log(lista)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    carregarMemorias()

    const interval = setInterval(() => {
      setCurrentPhrase((prev) =>
        prev === phrases.length - 1 ? 0 : prev + 1
      )
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="universe"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      ref={universeRef}
      onMouseMove={(e) => {
        const x = (e.clientX / window.innerWidth) - 0.5
        const y = (e.clientY / window.innerHeight) - 0.5

        const glow = document.querySelector('.cursor-glow')
        if (glow) {
          glow.style.left = `${e.clientX}px`
          glow.style.top = `${e.clientY}px`
        }

        if (nebulaRef.current) {
          nebulaRef.current.style.transform = `translate(${x * 20}px, ${y * 20}px)`
        }

        if (blackHoleRef.current) {
          blackHoleRef.current.style.transform = `translate(calc(-50% + ${x * 10}px), calc(-50% + ${y * 10}px))`
        }
      }}
    >
      {/* BACKGROUND */}
      {/* <ParticlesBackground /> */}
{/* <ShootingStars /> */}
      <div className="stars moving-stars"></div>

      {/* CAMADAS ESPACIAIS */}
      <div className="space-layer layer-back"></div>
      <div className="space-layer layer-middle"></div>
      <div className="space-layer layer-front"></div>

      <div className="cursor-glow"></div>

      <div ref={nebulaRef} className="nebula nebula1"></div>
      <div className="nebula nebula2"></div>

      <div ref={blackHoleRef} className="black-hole"></div>

      {/* BOTÃO SIDEBAR (ÚNICO E CORRIGIDO) */}
      <div
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <div className="logo-orbit"></div>
      </div>

      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="logo-area">
          <h2>Nebulosa</h2>
          <p>Nosso universo</p>
        </div>

        <div className="menu">
          <Link to="/memories">
            <button>📸 Memórias</button>
          </Link>

          <Link to="/emotions">
            <button>💜 Emoções</button>
          </Link>

          <Link to="/capsules">
            <button>☄️ Cápsulas</button>
          </Link>

          <Link to="/goals">
            <button>🎯 Metas</button>
          </Link>
        </div>
      </aside>

      {/* LOGO SUPERIOR */}
      <div className="nebula-logo">
        <span>✦ NEBULA</span>
        <p>nosso universo</p>
      </div>

      {/* FRASE FLUTUANTE */}
      <motion.div
        key={currentPhrase}
        className="floating-phrase"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        {phrases[currentPhrase]}
      </motion.div>

      <main className="hero-section">
        {/* CORE */}
        <div className="central-core">
          {/* ONDAS DE ENERGIA */}
          <div className="energy-wave wave1"></div>
          <div className="energy-wave wave2"></div>

          {/* ORBITAS */}
          <div className="core-ring ring1"></div>
          <div className="core-ring ring2"></div>
          <div className="core-ring ring3"></div>

          {/* FEIXES DE LUZ */}
          <div className="light-beam beam1"></div>
          <div className="light-beam beam2"></div>
          <div className="light-beam beam3"></div>

          {/* PARTÍCULAS */}
          <div className="energy-particles">
            <div className="particle p1"></div>
            <div className="particle p2"></div>
            <div className="particle p3"></div>
            <div className="particle p4"></div>
            <div className="particle p5"></div>
          </div>

          {/* NÚCLEO */}
          <div className="core-center"></div>
        </div>
      </main>

      {/* MINI MAP */}
      <div className="mini-map">
        <div className="map-ring ring1"></div>
        <div className="map-ring ring2"></div>
        <div className="map-center"></div>
        <div className="map-node node1"></div>
        <div className="map-node node2"></div>
        <div className="map-node node3"></div>
      </div>

      {/* PLANETAS ESTILO CINEMATOGRÁFICO */}
      <div className="planets-wrapper">
        {/* Órbita 1 - Planeta Terrestre */}
        <div className="planet-orbit orbit-1">
          <div className="planet-track"></div>
          <div className="planet planet1 cinematic-planet">
            <div className="planet-aura"></div>
            <div className="planet-core">
              <div className="planet-texture"></div>
              <div className="planet-light"></div>
            </div>
            <Planet
              title="Primeiro encontro"
              date="14.05.2022"
              onClick={() => setSelectedMemory(memories[0])}
            />
          </div>
        </div>

        {/* Órbita 2 - Gás Roxo */}
        <div className="planet-orbit orbit-2">
          <div className="planet-track"></div>
          <div className="planet planet2 cinematic-planet">
            <div className="planet-aura"></div>
            <div className="planet-core">
              <div className="planet-texture"></div>
              <div className="planet-light"></div>
            </div>
            <Planet
              title="Nossa viagem"
              date="15.03.2025"
              onClick={() => setSelectedMemory(memories[1])}
            />
          </div>
        </div>

        {/* Órbita 3 - Gás Laranja */}
        <div className="planet-orbit orbit-3">
          <div className="planet-track"></div>
          <div className="planet planet3 cinematic-planet">
            <div className="planet-aura"></div>
            <div className="planet-core">
              <div className="planet-texture"></div>
              <div className="planet-light"></div>
            </div>
            <Planet
              title="Momentos especiais"
              date="07.07.2025"
              onClick={() => setSelectedMemory(memories[2])}
            />
          </div>
        </div>
      </div>

      {/* MODAL */}
      {selectedMemory && (
        <div
          className="memory-modal"
          onClick={() => setSelectedMemory(null)}
        >
          <motion.div
            className="memory-content"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()} // Evita fechar o modal clicando na imagem/texto
          >
            <img
              src={selectedMemory.image}
              className="memory-image"
              alt={selectedMemory.title}
            />
            <h2>{selectedMemory.title}</h2>
            <span className="memory-date">{selectedMemory.date}</span>
            <p>{selectedMemory.text}</p>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}

export default Home