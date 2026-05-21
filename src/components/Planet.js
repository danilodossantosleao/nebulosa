import { motion } from 'framer-motion'

function Planet({

  className,
  title,
  date,
  onClick

}) {

  return (

    <motion.div

      className={`planet ${className}`}

      whileHover={{

        scale: 1.08,

        y: -8

      }}

      transition={{
        duration: 0.4
      }}

      onClick={onClick}
    >

      {/* AURA */}

      <div className="planet-aura"></div>

      {/* ÓRBITAS */}

      <div className="planet-orbit orbit1"></div>

      <div className="planet-orbit orbit2"></div>

      {/* PLANETA */}

      <div className="planet-core">

        <div className="planet-texture"></div>

        <div className="planet-light"></div>

      </div>

      {/* CARD */}

      <div className="planet-card">

        <h3>{title}</h3>

        <span>{date}</span>

      </div>

    </motion.div>
  )
}

export default Planet