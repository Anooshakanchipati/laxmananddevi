import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function CoupleSection() {
  return (
    <motion.section className="couple section-pad" id="couple" aria-labelledby="couple-title" {...sectionReveal}>
      <div className="section-heading">
        <p className="eyebrow">THE COUPLE</p>
        <h2 id="couple-title">Two families. One celebration.</h2>
      </div>
      <div className="couple__names">
        <article>
          <p className="eyebrow">GROOM</p>
          <h3>{weddingData.couple.groom}</h3>
        </article>
        <article>
          <p className="eyebrow">BRIDE</p>
          <h3>{weddingData.couple.bride}</h3>
        </article>
      </div>
    </motion.section>
  )
}

export default CoupleSection
