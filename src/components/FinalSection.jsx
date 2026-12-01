

import { motion } from 'framer-motion'
import { sectionReveal } from './motion'
import weddingData from '../data/weddingData'

function FinalSection() {
  return (
    <motion.footer
      className="final section-pad"
      aria-labelledby="final-title"
      {...sectionReveal}
    >
      <span className="final__ornament" aria-hidden="true">✦</span>
      <p className="final__lead">Yours,</p>
      {weddingData.hosts.map((host) => <p className="final__love" key={host}>{host}</p>)}
      <h2 id="final-title">With best compliments from:</h2>
      <p className="final__love">{weddingData.closing.compliments}</p>
      <span className="final__save">{weddingData.wedding.date}</span>
      <span className="final__ornament final__ornament--bottom" aria-hidden="true">✦</span>
    </motion.footer>
  )
}

export default FinalSection
