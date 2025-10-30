import React, { useState } from 'react'

const initialForm = {
  name: '',
  date: '',
  time: '',
  guests: 1,
  occasion: 'Casual',
}

export default function BookingForm({ onConfirm }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const validate = (values) => {
    const e = {}
    if (!values.name.trim()) e.name = 'Name is required'
    if (!values.date) e.date = 'Date is required'
    if (!values.time) e.time = 'Time is required'
    if (!values.guests || values.guests < 1) e.guests = 'At least 1 guest'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: name === 'guests' ? Number(value) : value }))
    // live validation for field
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    if (Object.keys(v).length === 0) {
      onConfirm(form)
    }
  }

  return (
    <section className="booking-section">
      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            aria-label="Name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={errors.name ? 'true' : 'false'}
          />
          {errors.name && <p className="error" role="alert">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            aria-label="Date"
            value={form.date}
            onChange={handleChange}
            aria-invalid={errors.date ? 'true' : 'false'}
          />
          {errors.date && <p className="error" role="alert">{errors.date}</p>}
        </div>

        <div className="field">
          <label htmlFor="time">Time</label>
          <input
            id="time"
            name="time"
            type="time"
            aria-label="Time"
            value={form.time}
            onChange={handleChange}
            aria-invalid={errors.time ? 'true' : 'false'}
          />
          {errors.time && <p className="error" role="alert">{errors.time}</p>}
        </div>

        <div className="field">
          <label htmlFor="guests">Number of Guests</label>
          <input
            id="guests"
            name="guests"
            type="number"
            min="1"
            aria-label="Number of Guests"
            value={form.guests}
            onChange={handleChange}
            aria-invalid={errors.guests ? 'true' : 'false'}
          />
          {errors.guests && <p className="error" role="alert">{errors.guests}</p>}
        </div>

        <div className="field">
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            aria-label="Occasion"
            value={form.occasion}
            onChange={handleChange}
          >
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Casual</option>
          </select>
        </div>

        <div className="actions">
          <button type="submit" className="btn-primary">Confirm Booking</button>
        </div>
      </form>
    </section>
  )
}
