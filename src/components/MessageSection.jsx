import { motion } from 'framer-motion'
import { sectionReveal } from './motion'
import weddingData from '../data/weddingData'

function MessageSection() {
  return (
    <motion.section
      className="message section-pad"
      aria-labelledby="message-title"
      {...sectionReveal}
    >
      <span className="message__mark" aria-hidden="true">“</span>
      <p className="eyebrow">A SPECIAL INVITATION</p>
      <h2 id="message-title">With Gracious Presence</h2>
      <p className="message__copy">{weddingData.wedding.invitationMessage}</p>
      <p className="message__signoff"><span>{weddingData.couple.groom} &amp; {weddingData.couple.bride}</span></p>
    </motion.section>
  )
}

export default MessageSection
