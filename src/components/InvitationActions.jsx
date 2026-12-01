import { useState } from 'react'
import { CalendarDays, Copy, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function escapeCalendarText(value) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

function formatLocalDateTime(value) {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return null
  const pad = (part) => String(part).padStart(2, '0')

  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
}

function getInvitationUrl() {
  const url = new URL(window.location.href)
  url.hash = ''
  return url.href
}

function InvitationActions() {
  const [status, setStatus] = useState('')
  const [manualCopyLink, setManualCopyLink] = useState('')
  const [shareFailed, setShareFailed] = useState(false)
  const shareSupported = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const downloadCalendar = () => {
    const start = formatLocalDateTime(weddingData.wedding.dateTimeLocal)
    if (!start) {
      setStatus('The calendar event could not be created. Please check the wedding date.')
      return
    }

    const timestamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')
    const description = [
      weddingData.wedding.nakshatram,
      weddingData.wedding.lagnam,
      weddingData.wedding.note,
    ].join(' · ')
    const calendar = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:sumuhurtham-${Date.now()}@wedding-invitation`,
      `DTSTAMP:${timestamp}`,
      `DTSTART:${start}`,
      `SUMMARY:${escapeCalendarText(weddingData.wedding.calendarTitle)}`,
      `LOCATION:${escapeCalendarText(`${weddingData.venue.name}, ${weddingData.venue.address}`)}`,
      `DESCRIPTION:${escapeCalendarText(description)}`,
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'Laxman-Gurumurthy-Susrutha-Devi-Wedding.ics'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatus('Calendar event downloaded.')
  }

  const copyInvitationLink = async () => {
    const url = getInvitationUrl()
    if (!navigator.clipboard?.writeText) {
      setManualCopyLink(url)
      setStatus('Select and copy the invitation link below.')
      return
    }

    try {
      await navigator.clipboard.writeText(url)
      setManualCopyLink('')
      setStatus('Link copied!')
    } catch {
      setManualCopyLink(url)
      setStatus('The link could not be copied. Select and copy it below.')
    }
  }

  const shareInvitation = async () => {
    setShareFailed(false)
    try {
      await navigator.share({
        title: weddingData.wedding.calendarTitle,
        text: 'Laxman Gurumurthy & Susrutha Devi invite you to celebrate their wedding on 13 December 2026.',
        url: getInvitationUrl(),
      })
      setStatus('Invitation shared.')
    } catch (error) {
      if (error?.name === 'AbortError') return
      setShareFailed(true)
      setStatus('Sharing is unavailable. You can copy the invitation link instead.')
    }
  }

  return (
    <motion.section
      className="invitation-actions section-pad"
      aria-labelledby="invitation-actions-title"
      {...sectionReveal}
    >
      <div className="section-heading">
        <p className="eyebrow">KEEP THIS DAY CLOSE</p>
        <h2 id="invitation-actions-title">Save or Share the Invitation</h2>
      </div>
      <div className="invitation-actions__buttons">
        <button className="button button--outline" type="button" onClick={downloadCalendar}>
          <CalendarDays size={16} aria-hidden="true" /> ADD TO CALENDAR
        </button>
        {shareSupported ? (
          <button className="button button--outline" type="button" onClick={shareInvitation}>
            <Share2 size={16} aria-hidden="true" /> SHARE INVITATION
          </button>
        ) : (
          <button className="button button--outline" type="button" onClick={copyInvitationLink}>
            <Copy size={16} aria-hidden="true" /> COPY INVITATION LINK
          </button>
        )}
        {shareFailed && (
          <button className="button button--outline" type="button" onClick={copyInvitationLink}>
            <Copy size={16} aria-hidden="true" /> COPY INVITATION LINK
          </button>
        )}
      </div>
      {status && <p className="invitation-actions__status" role="status" aria-live="polite">{status}</p>}
      {manualCopyLink && (
        <input
          className="invitation-actions__link"
          type="text"
          aria-label="Invitation link to copy"
          readOnly
          value={manualCopyLink}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </motion.section>
  )
}

export default InvitationActions
