import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/goals.css';

const METAS_INICIAIS = [
  {
    id: "59IFQzSO331OqVCB2UaY",
    title: "Viajar para um Chalé",
    description: "Ir para um chalé aconchegante no meio da natureza, com direito a lareira e frio.",
    status: "active",
    icon: "🏡",
    progress: 0,
    logs: [
      { id: 1, date: "15/05/2026", text: "Alugamos o chalé dos nossos sonhos! 🌲" },
      { id: 2, date: "18/05/2026", text: "Viagem realizada! Foi perfeito e inesquecível. ❤️" }
    ]
  },
  {
    id: "Kx0KXtRuM8czZVRSrUNI",
    title: "Ter um Filho",
    description: "Nosso maior sonho para o futuro. Daqui a uns aninhos, iniciar a nossa família.",
    status: "active",
    icon: "👶",
    progress: 0,
    logs: [
      { id: 1, date: "10/04/2026", text: "Escolhemos os nossos nomes favoritos!" }
    ]
  },
  {
    id: "M-101",
    title: "Comprar Nosso Apartamento",
    description: "Conquistar o nosso cantinho, decorar do nosso jeito e ter o nosso lar doce lar.",
    status: "active",
    icon: "🔑",
    progress: 0,
    logs: [
      { id: 1, date: "12/05/2026", text: "Separamos a primeira pasta de inspirações no Pinterest." },
      { id: 2, date: "19/05/2026", text: "Juntamos R$ 10k e compramos os primeiros móveis planejados! 🛋️" }
    ]
  },
  {
    id: "M-102",
    title: "O Grande Dia: Nosso Casamento",
    description: "Celebrar o nosso amor com as pessoas que mais amamos e oficializar a nossa união.",
    status: "pending",
    icon: "💍",
    progress: 0,
    logs: []
  },
  {
    id: "M-103",
    title: "Eurotrip: Viagem pela Europa",
    description: "Explorar o velho continente juntos, carimbar o passaporte e conhecer lugares históricos.",
    status: "pending",
    icon: "✈️",
    progress: 0,
    logs: [
      { id: 1, date: "02/05/2026", text: "Pesquisamos os valores dos passaportes." }
    ]
  },
  {
    id: "M-104",
    title: "Cofrinho Espacial (Juntar Dinheiro)",
    description: "Manter a nossa meta de economia em dia para realizar todos os nossos sonhos da lista.",
    status: "active",
    icon: "💰",
    progress: 0,
    logs: []
  },
  {
    id: "M-105",
    title: "Conquistar Nosso Carro",
    description: "Escolher um carro confortável para nos acompanhar nas nossas viagens e no dia a dia.",
    status: "pending",
    icon: "🚗",
    progress: 0,
    logs: []
  },
  {
    id: "M-106",
    title: "Pé na Estrada: Ir para Tatuí",
    description: "Fazer aquela viagem especial para Tatuí para curtir o momento e relaxar.",
    status: "active",
    icon: "🗺️",
    progress: 0,
    logs: []
  },
  {
    id: "M-107",
    title: "Noite de Cinema Especial",
    description: "Montar uma cabana de lençóis na sala com muitas guloseimas e maratona de filmes.",
    status: "active",
    icon: "🍿",
    progress: 0,
    logs: [
      { id: 1, date: "14/05/2026", text: "Fizemos a melhor cabana da sala com todos os doces possíveis! 🎬" }
    ]
  },
  {
    id: "M-108",
    title: "Glow Up nos Nossos Dates",
    description: "Separar sempre um momento na semana para sairmos para jantar ou fazer algo inédito juntos.",
    status: "active",
    icon: "❤️",
    progress: 0,
    logs: []
  }
];

function Goals() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [goals, setGoals] = useState([]);
  const [filtroAtual, setFiltroAtual] = useState('todas');
  const [expandedGoalId, setExpandedGoalId] = useState(null); 
  const cursorRef = useRef(null);

  const CHAVE_COPILOTA = "amor123"; 

  useEffect(() => {
    // FIX 1: Linha de removeItem temporária removida para desviciar o localStorage!
    const dadosLocais = localStorage.getItem('universo_metas_casal');
    if (dadosLocais) {
      setGoals(JSON.parse(dadosLocais));
    } else {
      setGoals(METAS_INICIAIS);
      localStorage.setItem('universo_metas_casal', JSON.stringify(METAS_INICIAIS));
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.pageX}px`;
        cursorRef.current.style.top = `${e.pageY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleBotaoNovaMissao = () => {
    const senha = prompt("Insira a Chave de Acesso da Copilota para liberar o painel:");
    if (senha === CHAVE_COPILOTA) {
      setIsModalOpen(true);
    } else if (senha !== null) {
      alert("Acesso negado! Apenas a Copilota oficial pode lançar missões nesse universo. 🌌");
    }
  };

  const addGoal = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newGoal = {
      id: `M-${Math.floor(100 + Math.random() * 900)}`,
      title: formData.get('title'),
      description: formData.get('description'),
      status: "pending", 
      icon: "✨",
      progress: 0,
      logs: []
    };

    const listaAtualizada = [...goals, newGoal];
    setGoals(listaAtualizada);
    localStorage.setItem('universo_metas_casal', JSON.stringify(listaAtualizada));

    setIsModalOpen(false);
    e.target.reset();
  };

  const increaseProgress = (goalId, e) => {
    e.stopPropagation(); 
    const listaAtualizada = goals.map(goal => {
      if (goal.id === goalId) {
        let novoProgresso = (Number(goal.progress) || 0) + 10;
        if (novoProgresso > 100) novoProgresso = 100;

        let novoStatus = "active";
        if (novoProgresso === 100) novoStatus = "completed";
        if (novoProgresso === 0) novoStatus = "pending";

        return { ...goal, progress: novoProgresso, status: novoStatus };
      }
      return goal;
    });

    setGoals(listaAtualizada);
    localStorage.setItem('universo_metas_casal', JSON.stringify(listaAtualizada));
  };

  // ADICIONAR NOVA ATUALIZAÇÃO NO DIÁRIO DE BORDO (+ EVOLUÇÃO AUTOMÁTICA)
  const handleAddLog = (goalId, e) => {
    e.stopPropagation();
    const textoLog = prompt("O que vocês conquistaram ou fizeram para essa missão hoje?");
    if (!textoLog) return;

    const hoje = new Date();
    const dataFormatada = `${String(hoje.getDate()).padStart(2, '0')}/${String(hoje.getMonth() + 1).padStart(2, '0')}/${hoje.getFullYear()}`;

    const listaAtualizada = goals.map(goal => {
      if (goal.id === goalId) {
        const novosLogs = goal.logs ? [...goal.logs] : [];
        novosLogs.push({
          id: Date.now(),
          date: dataFormatada,
          text: textoLog
        });

        // FIX 2: Adiciona +10% de progresso automaticamente ao escrever no Diário!
        let novoProgresso = (Number(goal.progress) || 0) + 10;
        if (novoProgresso > 100) novoProgresso = 100;

        let novoStatus = "active";
        if (novoProgresso === 100) novoStatus = "completed";

        return { ...goal, logs: novosLogs, progress: novoProgresso, status: novoStatus };
      }
      return goal;
    });

    setGoals(listaAtualizada);
    localStorage.setItem('universo_metas_casal', JSON.stringify(listaAtualizada));
  };

  // FIX 2.1: DELETAR REGISTRO DO DIÁRIO DE BORDO
  const handleDeleteLog = (goalId, logId, e) => {
    e.stopPropagation();
    if (!window.confirm("Deseja apagar esse registro do diário de bordo?")) return;

    const listaAtualizada = goals.map(goal => {
      if (goal.id === goalId) {
        const novosLogs = goal.logs.filter(log => log.id !== logId);
        return { ...goal, logs: novosLogs };
      }
      return goal;
    });

    setGoals(listaAtualizada);
    localStorage.setItem('universo_metas_casal', JSON.stringify(listaAtualizada));
  };

  const toggleExpandCard = (id) => {
    setExpandedGoalId(expandedGoalId === id ? null : id);
  };

  const totalMetas = goals.length;
  const concluidas = goals.filter(g => g.status === 'completed').length;
  const emProgresso = goals.filter(g => g.status === 'active' || g.status === 'pending').length;

  const goalsFiltradas = goals.filter(goal => {
    if (filtroAtual === 'completed') return goal.status === 'completed';
    if (filtroAtual === 'progresso') return goal.status === 'active' || goal.status === 'pending';
    return true;
  });

  return (
    <div className="goals-page"> 
      <div className="cursor-glow" ref={cursorRef}></div>
      <div className="stars-overlay"></div>
      <div className="nebula nebula1"></div>
      <div className="nebula nebula2"></div>
      <div className="grid-overlay"></div>

      <div className="planet planet-left"></div>
      <div className="planet planet-right"></div>

      <div className="goals-header">
        <div className="header-motion-wrapper">
          <span className="small-tag">✦ UNIVERSO COMPARTILHADO</span>
          <h1>Missões Espaciais</h1>
          <p style={{ opacity: 0.7, marginTop: '18px', fontSize: '18px' }}>
            Nossos sonhos transformados em constelações.
          </p>
        </div>
        <button className="launch-mission-btn" onClick={handleBotaoNovaMissao}>
          Lançar Nova Missão 🚀
        </button>
      </div>

      <div className="stats-grid">
        <div className={`stat-box clickable-box ${filtroAtual === 'todas' ? 'active-filter' : ''}`} onClick={() => setFiltroAtual('todas')}>
          <h2>{totalMetas}</h2>
          <span>MISSÕES TOTAIS</span>
        </div>
        <div className={`stat-box clickable-box ${filtroAtual === 'completed' ? 'active-filter' : ''}`} onClick={() => setFiltroAtual('completed')}>
          <h2>{concluidas}</h2>
          <span>CONCLUÍDAS</span>
        </div>
        <div className={`stat-box clickable-box ${filtroAtual === 'progresso' ? 'active-filter' : ''}`} onClick={() => setFiltroAtual('progresso')}>
          <h2>{emProgresso}</h2>
          <span>EM PROGRESSO</span>
        </div>
      </div>

      <div className="goals-container-block">
        <div className="goals-vertical-stack">
          {goalsFiltradas.length > 0 ? (
            goalsFiltradas.map((goal) => {
              const statusAtual = goal.status || 'pending';
              const isExpanded = expandedGoalId === goal.id;
              
              let labelStatus = "Pendente";
              if (statusAtual === "active") labelStatus = "Ativo";
              if (statusAtual === "completed") labelStatus = "Concluído";

              return (
                <div 
                  key={goal.id} 
                  className={`goal-card-isolated ${isExpanded ? 'card-expanded' : ''}`}
                  onClick={() => toggleExpandCard(goal.id)}
                >
                  <div className={`goal-card-inner ${statusAtual}`}>
                    <div className="card-particles"></div>

                    <div className="goal-status-wrapper-fixed">
                      <div className="goal-status-icon">{goal.icon || "✨"}</div>
                      {statusAtual === 'active' && <div className="active-pulse"></div>}
                    </div>

                    <div className="goal-content">
                      <div className="goal-top">
                        <span className={`status-badge ${statusAtual}`}>{labelStatus}</span>
                        <span className="goal-id">#{goal.id} <span className="expand-indicator">{isExpanded ? "▲ Fechar" : "▼ Ver Diário"}</span></span>
                      </div>

                      <h2>{goal.title || "Missão Sem Nome"}</h2>
                      <p>{goal.description || "Nenhum detalhe informado para este objetivo."}</p>

                      <div className="progress-section">
                        <div className="progress-info">
                          <span>Progresso da missão</span>
                          <span>{goal.progress || 0}%</span>
                        </div>
                        <div className="mini-progress-track">
                          <div className={`mini-progress-fill ${statusAtual}`} style={{ width: `${goal.progress || 0}%`, transition: 'width 0.4s ease-out' }}></div>
                        </div>
                      </div>

                      {/* AREA EXPANSÍVEL: DIÁRIO DE BORDO */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div 
                            className="mission-journal-section"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()} 
                          >
                            <div className="journal-separator"></div>
                            <h3>📖 Diário de Bordo da Missão</h3>
                            
                            <div className="journal-logs-list">
                              {goal.logs && goal.logs.length > 0 ? (
                                goal.logs.map((log) => (
                                  <div key={log.id} className="journal-log-item">
                                    <div className="log-header-stack">
                                      <span className="log-date">{log.date}</span>
                                      {/* BOTÃO REMOVER LOG */}
                                      <button 
                                        className="delete-log-btn" 
                                        onClick={(e) => handleDeleteLog(goal.id, log.id, e)}
                                        title="Apagar registro"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                    <p className="log-text">{log.text}</p>
                                  </div>
                                ))
                              ) : (
                                <p className="empty-logs">Nenhum registro feito nesta missão ainda. Comece a mapear os passos de vocês!</p>
                              )}
                            </div>

                            <button className="add-log-btn" onClick={(e) => handleAddLog(goal.id, e)}>
                              + Registrar Nova Conquista 📝
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {statusAtual !== 'completed' && (
                        <button className="progress-btn" onClick={(e) => increaseProgress(goal.id, e)}>
                          Evoluir Missão 🚀
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', opacity: 0.5 }}>
              Nenhuma missão encontrada neste quadrante da galáxia. 🌌
            </div>
          )}
        </div>
      </div>
      
      <AnimatePresence mode="wait">
        {isModalOpen && (
          <motion.div key="modal-overlay-wrapper" className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.form key="modal-form-content" className="goal-modal" onSubmit={addGoal} initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }}>
              <div className="modal-glow"></div>
              <h2>Mapear Nova Meta</h2>
              <p>Acesso liberado, Copilota! Adicione uma nova missão ao nosso diário cósmico.</p>
              <div className="input-group">
                <input name="title" placeholder="Nome da missão..." required />
                <textarea name="description" placeholder="Detalhes da exploração..." required />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setIsModalOpen(false)}>Abortar</button>
                <button type="submit" className="confirm-btn">Confirmar Lançamento</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Goals;