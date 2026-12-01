import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function SaveTheDate() {
  return (
    <motion.section
      className="save-date section-pad"
      id="save-date"
      aria-labelledby="save-date-title"
      {...sectionReveal}
    >
      <p className="eyebrow">SAVE THE DATE</p>
      <h2 id="save-date-title">{weddingData.wedding.shortDate}</h2>
      <p className="save-date__names">
        {weddingData.couple.groom}
        <span>&amp;</span>
        {weddingData.couple.bride}
      </p>
    </motion.section>
  )
}

export default SaveTheDate
