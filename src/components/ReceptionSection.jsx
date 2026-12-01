import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function ReceptionSection() {
  return (
    <motion.section
      className="reception section-pad"
      id="reception"
      aria-labelledby="reception-title"
      {...sectionReveal}
    >
      <div className="reception__date" aria-hidden="true">13</div>
      <div className="reception__content">
        <p className="eyebrow">RECEPTION</p>
        <h2 id="reception-title">{weddingData.wedding.shortDate}</h2>
        <strong>{weddingData.reception.time}</strong>
        <p>{weddingData.reception.location}</p>
        <p className="reception__venue">
          {weddingData.venue.name}<br />
          {weddingData.venue.address}
        </p>
      </div>
    </motion.section>
  )
}

export default ReceptionSection
