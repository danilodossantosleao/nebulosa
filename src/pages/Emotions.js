import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/emotions.css';

function Emotions() {
  // Estado para os indicadores do sistema emocional
  const [moodData, setMoodData] = useState({
    sintonia: 98,
    energia: 85,
    calma: 90,
    totalCheckins: 214,
    lastUpdate: 'Sistema Estável'
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Carrega os dados salvos localmente
  useEffect(() => {
    const dadosSalvos = localStorage.getItem('universo_emotions_casal');
    if (dadosSalvos) {
      setMoodData(JSON.parse(dadosSalvos));
    }
  }, []);

  // Handler para processar a atualização do Painel
  const handleUpdateMood = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const novaSintonia = parseInt(formData.get('sintonia'), 10);
    const novaEnergia = parseInt(formData.get('energia'), 10);
    const novaCalma = parseInt(formData.get('calma'), 10);

    // Gera uma string de status baseada na média geral
    const media = (novaSintonia + novaEnergia + novaCalma) / 3;
    let statusTerminal = "Harmonia detectada em todos os quadrantes.";
    if (media < 50) statusTerminal = "Alerta: Flutuações magnéticas na órbita.";
    else if (media < 80) statusTerminal = "Modo de cruzeiro ativado. Recarregando núcleos.";

    const novosDados = {
      sintonia: novaSintonia,
      energia: novaEnergia,
      calma: novaCalma,
      totalCheckins: moodData.totalCheckins + 1,
      lastUpdate: statusTerminal
    };

    setMoodData(novosDados);
    localStorage.setItem('universo_emotions_casal', JSON.stringify(novosDados));
    setIsModalOpen(false);
  };

  // Converte a nota de sintonia em porcentagem do path SVG (raio 46 = comprimento ~289)
  const pathLengthValue = moodData.sintonia / 100;

  return (
    <div className="emotions-page">
      <div className="nebula-overlay"></div>
      <div className="grid-overlay"></div>
      
      <div className="emotions-header">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="header-content"
        >
          <span className="system-tag">CORE_SYSTEM // v.2.6</span>
          <h1>Painel Emocional</h1>
          <div className="header-line"></div>
        </motion.div>
      </div>

      <div className="emotions-grid">
        {/* CARD DE SINTONIA INTERATIVO */}
        <motion.div 
          className="emotion-box sintonia-main interactive-core"
          whileHover={{ scale: 1.01, boxShadow: "0 0 30px rgba(168, 85, 247, 0.15)" }}
          onClick={() => setIsModalOpen(true)}
        >
          <div className="corner-decor top-left"></div>
          <div className="corner-decor bottom-right"></div>
          
          <div className="box-header">
            <span className="stat-label">Sincronia de Órbita (Clique para sintonizar)</span>
            <span className="stat-code">ID: 098-SYNC</span>
          </div>
          
          <div className="circle-display">
            <div className="svg-container">
              <div className="outer-ring"></div>
              <div className="inner-ring"></div>
              
              <svg viewBox="0 0 100 100" className="svg-circle">
                <circle className="circle-bg" cx="50" cy="50" r="46" />
                <motion.circle 
                  className="circle-progress" 
                  cx="50" cy="50" r="46"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: pathLengthValue }}
                  transition={{ duration: 1.5, ease: "easyOut" }}
                />
              </svg>
              <div className="circle-content">
                <h2 className="percentage-val">{moodData.sintonia}<span className="unit">%</span></h2>
                <span className="pulse-text" style={{ color: moodData.sintonia > 75 ? '#22c55e' : '#f59e0b' }}>
                  {moodData.sintonia > 75 ? 'OPTIMAL' : 'ADJUSTING'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="card-footer-data">
            <div className="data-bit"><span>LAT:</span> 23.5505° S</div>
            <div className="data-bit"><span>LONG:</span> 46.6333° W</div>
            <div className="status-badge">CONEXÃO_ESTÁVEL</div>
          </div>
        </motion.div>

        {/* SUB-GRID DINÂMICA */}
        <div className="stats-subgrid">
          <div className="emotion-box mini-stat">
            <div className="mini-header">
              <span className="stat-label">Registros de Sincronização</span>
            </div>
            <div className="mini-body">
              <h2>{moodData.totalCheckins}</h2>
              <div className="data-visualizer">
                {[...Array(6)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    className="data-bar"
                    animate={{ height: ["20%", `${moodData.energia}%`, "40%", `${moodData.calma}%`, "30%"] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="emotion-box mini-stat">
            <div className="mini-header">
              <span className="stat-label">Nível de Calma & Estabilidade</span>
            </div>
            <div className="mini-body center">
              <h2 className="infinite-glow">{moodData.calma}<span className="unit-mini">%</span></h2>
              <span className="sub-val">TRANQUIL_MODE</span>
            </div>
          </div>
        </div>

        {/* LOG DE SISTEMA ATUALIZADO PELOS INPUTS */}
        <div className="emotion-box terminal-log">
          <div className="terminal-bar">
            <div className="circles"><span></span><span></span><span></span></div>
            <span className="terminal-title">LIVE_SYSTEM_FEED.exe</span>
          </div>
          <div className="log-content">
            <h2 className="status-highlight">*** Monitoramento Emocional</h2>
            <div className="typing-text">
              <p>&gt; Verificando integridade do núcleo... OK</p>
              <p>&gt; Capacidade Energética Geral: {moodData.energia}%</p>
              <p>&gt; Status da Estação: {moodData.lastUpdate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL INTERATIVO: CHECK-IN DE FLUXO EMOCIONAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-overlay">
            <motion.form 
              className="goal-modal emotion-modal-form" 
              onSubmit={handleUpdateMood}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="modal-glow"></div>
              <h2>Sintonizar Frequência</h2>
              <p style={{ opacity: 0.7, fontSize: '14px' }}>Ajuste os parâmetros de telemetria do casal para recalibrar os servidores centrais.</p>
              
              <div className="input-group-range">
                <div className="range-item">
                  <div className="range-labels">
                    <label>Sintonia / Conexão</label>
                    <span>{moodData.sintonia}%</span>
                  </div>
                  <input type="range" name="sintonia" min="10" max="100" defaultValue={moodData.sintonia} className="cosmic-slider" />
                </div>

                <div className="range-item">
                  <div className="range-labels">
                    <label>Nível de Energia</label>
                    <span>{moodData.energia}%</span>
                  </div>
                  <input type="range" name="energia" min="10" max="100" defaultValue={moodData.energia} className="cosmic-slider" />
                </div>

                <div className="range-item">
                  <div className="range-labels">
                    <label>Calma & Paciência</label>
                    <span>{moodData.calma}%</span>
                  </div>
                  <input type="range" name="calma" min="10" max="100" defaultValue={moodData.calma} className="cosmic-slider" />
                </div>
              </div>
              
              <div className="modal-actions" style={{ marginTop: '30px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className="confirm-btn">Injetar Telemetria ⚡</button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Emotions;