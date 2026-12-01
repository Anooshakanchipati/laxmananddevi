import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function HeroSection() {
  return (
    <motion.section
      className="hero section-pad"
      id="home"
      aria-labelledby="hero-title"
      {...sectionReveal}
    >
      <div className="hero__copy">
        <p className="eyebrow">WITH JOY IN OUR HEARTS</p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__name">{weddingData.couple.groom}</span>
          <span className="hero__ampersand">&amp;</span>
          <span className="hero__name">{weddingData.couple.bride}</span>
        </h1>
        <p className="hero__subtitle">{weddingData.invitationTitle}</p>
        <span className="gold-rule" aria-hidden="true" />
        <p className="hero__date">{weddingData.wedding.date}</p>
        <p className="hero__chapter"><Heart size={14} aria-hidden="true" /> A new chapter begins...</p>
      </div>
      <span className="hero__side-note" aria-hidden="true">THE BEGINNING OF FOREVER</span>
    </motion.section>
  )
}

export default HeroSection
