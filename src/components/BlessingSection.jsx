import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function BlessingSection() {
  return (
    <motion.section
      className="blessing section-pad"
      aria-labelledby="blessing-title"
      {...sectionReveal}
    >
      <span className="blessing__flower" aria-hidden="true">❋</span>
      <p className="eyebrow blessing__eyebrow">{weddingData.wedding.blessing}</p>
      <h2 id="blessing-title" className="sr-only">With the blessings of our families</h2>
      <p className="blessing__copy">
        {weddingData.invitationTitle}
      </p>
      <span className="blessing__flower blessing__flower--bottom" aria-hidden="true">❋</span>
    </motion.section>
  )
}

export default BlessingSection
