import { useParams } from 'react-router-dom'

import memories from '../data/memories'

import '../styles/memoryDetail.css'

import { motion } from 'framer-motion'

function MemoryDetail() {

  const { id } = useParams()

  const memory =
    memories.find(

      item =>
        item.id === Number(id)
    )

  return (

    <motion.div

  className="memory-detail"

  initial={{
    opacity: 0,
    scale: 1.03
  }}

  animate={{
    opacity: 1,
    scale: 1
  }}

  transition={{
    duration: 1
  }}
>

      <img
        src={memory.image}
        alt=""
      />

      <div className="memory-detail-content">

        <span>
          {memory.date}
        </span>

        <h1>
          {memory.title}
        </h1>

        <p>
          {memory.text}
        </p>

      </div>

   </motion.div>
  )
}

export default MemoryDetail