import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function DinnerSection() {
  return (
    <motion.section
      className="dinner section-pad"
      id="dinner"
      aria-labelledby="dinner-title"
      {...sectionReveal}
    >
      <p className="eyebrow">DINNER</p>
      <h2 id="dinner-title">{weddingData.dinner.date}</h2>
      <strong>{weddingData.dinner.time}</strong>
      <p>{weddingData.dinner.location}</p>
    </motion.section>
  )
}

export default DinnerSection
