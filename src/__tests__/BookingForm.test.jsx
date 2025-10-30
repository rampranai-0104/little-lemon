import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import BookingForm from '../components/BookingForm'

describe('BookingForm', () => {
  test('renders form fields and submits correctly', () => {
    const onConfirm = vi.fn()
    render(<BookingForm onConfirm={onConfirm} />)

    const name = screen.getByLabelText(/name/i)
    const date = screen.getByLabelText(/date/i)
    const time = screen.getByLabelText(/time/i)
    const guests = screen.getByLabelText(/number of guests/i)
    const button = screen.getByRole('button', { name: /confirm booking/i })

    fireEvent.change(name, { target: { value: 'Alice' } })
    fireEvent.change(date, { target: { value: '2025-12-25' } })
    fireEvent.change(time, { target: { value: '19:30' } })
    fireEvent.change(guests, { target: { value: '4' } })

    fireEvent.click(button)

    expect(onConfirm).toHaveBeenCalledWith({
      name: 'Alice',
      date: '2025-12-25',
      time: '19:30',
      guests: 4,
      occasion: 'Casual',
    })
  })
})
