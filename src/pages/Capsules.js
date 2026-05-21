import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/capsules.css';

// As 3 cápsulas estáticas. O que você alterar aqui refletirá imediatamente na tela!
const CAPSULAS_INICIAIS = [
  {
    id: 1,
    unlockDate: '2022-04-25',
    title: 'Nossa primeira cápsula espacial',
    description: 'Uma mensagem esperando o futuro.',
    content: 'Se você está lendo isso, o tempo voou! Lembra quando começamos a planejar o nosso futuro? Então deu tudo certoooo Que nosso amor continue crescendo Danerikamente! ❤️'
  },
  {
    id: 2,
    unlockDate: '2023-10-23',
    title: 'Nossa primeira viagem',
    description: 'Uma lembrança eternizada.',
    content: 'Ainda guardo na memórias nossa primeira aventura juntos. Nunca me esquecerei do seu sorriso olhando para mim. ✨'
  },
  {
    id: 3,
    unlockDate: '2026-05-12',
    title: 'Mensagem para o Meio do Ano',
    description: 'O universo ainda está escrevendo.',
    content: 'Só pra te lembrar que vc é o ser mais lindo desse mundo meu bb'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

function Capsules() {
  const [capsules, setCapsules] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCapsule, setActiveCapsule] = useState(null); // Controla qual cápsula está aberta para visualização
  const cursorRef = useRef(null);

  const CHAVE_COPILOTA = "amor123";

  // Lógica da Opção B: Mescla dados estáticos do código com os dados dinâmicos salvos pelo usuário
  useEffect(() => {
    const dadosLocais = localStorage.getItem('universo_capsulas_casal');
    
    if (dadosLocais) {
      const capsulasSalvas = JSON.parse(dadosLocais);
      
      // Filtra mantendo APENAS as cápsulas extras criadas pelo formulário (que usam o timestamp longo Date.now())
      const capsulasCriadasPeloUsuario = capsulasSalvas.filter(cap => cap.id > 100);
      
      // Une a lista estática atualizada com as dinâmicas do localStorage
      const listaMesclada = [...CAPSULAS_INICIAIS, ...capsulasCriadasPeloUsuario];
      
      setCapsules(listaMesclada);
    } else {
      // Se for a primeira execução do app, inicia com os padrões e cria o registro local
      setCapsules(CAPSULAS_INICIAIS);
      localStorage.setItem('universo_capsulas_casal', JSON.stringify(CAPSULAS_INICIAIS));
    }
  }, []);

  // Efeito do Cursor Glow igual ao de Goals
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

  // Função auxiliar para checar se a data de desbloqueio está no futuro
  const checkIsLocked = (unlockDateStr) => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0); // Zera as horas para comparar apenas os dias
    const dataAlvo = new Date(unlockDateStr + 'T00:00:00'); // Evita problemas de fuso horário
    return dataAlvo > hoje;
  };

  // Formata a data ISO (AAAA-MM-DD) para exibição PT-BR (DD de Mês de AAAA)
  const formatarDataBr = (dataStr) => {
    const meses = [
      "janeiro", "fevereiro", "março", "abril", "maio", "junho",
      "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ];
    const partes = dataStr.split('-');
    const dia = parseInt(partes[2], 10);
    const mes = meses[parseInt(partes[1], 10) - 1];
    const ano = partes[0];
    return `Abra em: ${dia} de ${mes} de ${ano}`;
  };

  const handleCriarCapsulaBtn = () => {
    const senha = prompt("Insira a Chave de Acesso da Copilota para enterrar uma nova cápsula:");
    if (senha === CHAVE_COPILOTA) {
      setIsModalOpen(true);
    } else if (senha !== null) {
      alert("Acesso negado! Apenas a tripulação oficial pode enviar dados ao futuro. 🌌");
    }
  };

  const addCapsule = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newCapsule = {
      id: Date.now(), // Gera um ID longo garantido para passar no filtro (> 100)
      unlockDate: formData.get('unlockDate'), 
      title: formData.get('title'),
      description: formData.get('description'),
      content: formData.get('content')
    };

    const listaAtualizada = [...capsules, newCapsule];
    setCapsules(listaAtualizada);
    localStorage.setItem('universo_capsulas_casal', JSON.stringify(listaAtualizada));

    setIsModalOpen(false);
    e.target.reset();
  };

  return (
    <motion.div 
      className="capsules-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="cursor-glow" ref={cursorRef}></div>
      <div className="stars-overlay"></div>
      <div className="nebula nebula1"></div>
      <div className="nebula nebula2"></div>
      <div className="grid-overlay"></div>

      <div className="capsules-header">
        <span className="small-tag">✦ ARQUIVOS CRiOGÊNICOS</span>
        <motion.h1 variants={cardVariants}>Cápsulas do Tempo</motion.h1>
        <motion.p variants={cardVariants}>Mensagens guardadas para o futuro do nosso universo.</motion.p>
        <button className="launch-mission-btn" onClick={handleCriarCapsulaBtn}>
          Criar Nova Cápsula ⏳
        </button>
      </div>

      <div className="capsules-grid">
        {capsules.map((capsule) => {
          const isLocked = checkIsLocked(capsule.unlockDate);

          return (
            <motion.div
              key={capsule.id}
              variants={cardVariants}
              whileHover={!isLocked ? { scale: 1.03, y: -5 } : { x: [0, -3, 3, -3, 3, 0], transition: { duration: 0.4 } }}
              className={`capsule-card ${isLocked ? 'locked' : 'available'}`}
            >
              <div className="capsule-badge">
                {isLocked ? '🔒 Bloqueada' : '✨ Disponível'}
              </div>
              
              <h2>{isLocked ? formatarDataBr(capsule.unlockDate) : capsule.title}</h2>
              <p>{capsule.description}</p>
              
              {!isLocked ? (
                <motion.button 
                  className="open-button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCapsule(capsule)}
                >
                  Abrir Cápsula 🔓
                </motion.button>
              ) : (
                <span className="lock-countdown-text">
                  Sistema trancado até essa data cósmica.
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* MODAL 1: VISUALIZAR CONTEÚDO DA CÁPSULA ABERTA */}
      <AnimatePresence>
        {activeCapsule && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="goal-modal content-modal" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
              <div className="modal-glow"></div>
              <span className="small-tag">💌 MENSAGEM DO PASSADO</span>
              <h2>{activeCapsule.title}</h2>
              <p className="capsule-date-sub">{formatarDataBr(activeCapsule.unlockDate)}</p>
              
              <div className="capsule-content-box">
                <p>{activeCapsule.content}</p>
              </div>

              <div className="modal-actions" style={{ marginTop: '20px' }}>
                <button type="button" className="confirm-btn" onClick={() => setActiveCapsule(null)}>Fechar Cápsula</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: CRIAR NOVA CÁPSULA (FORMULÁRIO) */}
      <AnimatePresence mode="wait">
        {isModalOpen && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.form className="goal-modal" onSubmit={addCapsule} initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }}>
              <div className="modal-glow"></div>
              <h2>Selar Nova Cápsula</h2>
              <p>Escreva uma carta ou memória e selecione a data do futuro em que ela será descriptografada.</p>
              
              <div className="input-group">
                <label className="modal-label">Data de Abertura:</label>
                <input name="unlockDate" type="date" required />
                
                <input name="title" placeholder="Título da Cápsula (ex: Nosso Aniversário)..." required />
                <input name="description" placeholder="Pequena dica ou resumo para ver por fora..." required />
                <textarea name="content" placeholder="Escreva aqui a mensagem secreta completa..." required />
              </div>
              
              <div className="modal-actions">
                <button type="button" onClick={() => setIsModalOpen(false)}>Abortar</button>
                <button type="submit" className="confirm-btn">Enterrar no Tempo ⏳</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Capsules;