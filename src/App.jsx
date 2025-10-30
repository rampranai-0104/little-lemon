import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import BookingForm from './components/BookingForm'
import ConfirmedBooking from './components/ConfirmedBooking'

function App() {
  const [confirmed, setConfirmed] = useState(null)

  const handleConfirm = (bookingData) => {
    setConfirmed(bookingData)
  }

  const handleReset = () => setConfirmed(null)

  return (
    <div className="app-root">
      <Header />
      <main>
        {!confirmed ? (
          <BookingForm onConfirm={handleConfirm} />
        ) : (
          <ConfirmedBooking booking={confirmed} onBack={handleReset} />
        )}
      </main>
    </div>
  )
}

export default App
