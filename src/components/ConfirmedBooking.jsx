import React from 'react'

export default function ConfirmedBooking({ booking, onBack }) {
  if (!booking) return null

  return (
    <section className="confirmed" aria-live="polite">
      <h2>Booking Confirmed</h2>
      <p>Thank you, {booking.name} — your table is reserved.</p>
      <ul>
        <li>
          <strong>Date:</strong> {booking.date}
        </li>
        <li>
          <strong>Time:</strong> {booking.time}
        </li>
        <li>
          <strong>Guests:</strong> {booking.guests}
        </li>
        <li>
          <strong>Occasion:</strong> {booking.occasion}
        </li>
      </ul>
      <button className="btn-secondary" onClick={onBack}>Make another booking</button>
    </section>
  )
}
