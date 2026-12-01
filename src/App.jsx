import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import weddingData from './data/weddingData'
import OpeningReveal from './components/OpeningReveal'
import BlessingSection from './components/BlessingSection'
import SaveTheDate from './components/SaveTheDate'
import HeroSection from './components/HeroSection'
import EventsTimeline from './components/EventsTimeline'
import MuhurtamSection from './components/MuhurtamSection'
import Countdown from './components/Countdown'
import VenueSection from './components/VenueSection'
import MessageSection from './components/MessageSection'
import InvitationActions from './components/InvitationActions'
import FinalSection from './components/FinalSection'
import FloatingNavigation from './components/FloatingNavigation'
import CoupleSection from './components/CoupleSection'
import ReceptionSection from './components/ReceptionSection'
import DinnerSection from './components/DinnerSection'
import MusicPlayer from './components/MusicPlayer'

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false)

  useEffect(() => {
    const title = `${weddingData.couple.groom} & ${weddingData.couple.bride} | Wedding Invitation`
    document.title = title
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <MusicPlayer visible={invitationOpened} />
      <OpeningReveal onOpen={() => setInvitationOpened(true)} />
      <AnimatePresence>
        {invitationOpened && (
          <motion.main
            className="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <FloatingNavigation />
            <SaveTheDate />
            <BlessingSection />
            <HeroSection />
            <MessageSection />
            <CoupleSection />
            <EventsTimeline />
            <MuhurtamSection />
            <Countdown />
            <VenueSection />
            <ReceptionSection />
            <DinnerSection />
            <InvitationActions />
            <FinalSection />
          </motion.main>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}

export default App
