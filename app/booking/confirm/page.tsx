'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { AlertCircle, CheckCircle2, Copy } from 'lucide-react'

export default function BookingConfirmPage() {
  const router = useRouter()
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])
  const [bookingId, setBookingId] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // Retrieve from sessionStorage
    const seats = sessionStorage.getItem('selectedSeats')
    if (seats) {
      setSelectedSeats(JSON.parse(seats))
      // Generate a booking ID
      setBookingId(`CB-${Date.now().toString().slice(-6)}`)
    } else {
      // Redirect if no seats selected
      router.push('/seats')
    }
  }, [router])

  const seatPrice = 12
  const subtotal = selectedSeats.length * seatPrice
  const convenienceFee = selectedSeats.length > 0 ? 2.99 : 0
  const total = subtotal + convenienceFee

  const copyBookingId = () => {
    navigator.clipboard.writeText(bookingId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          {/* Success Message */}
          <div className="mb-8 rounded-lg border border-green-500/20 bg-green-500/10 p-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h1 className="text-2xl font-bold text-green-600">Booking Confirmed!</h1>
                <p className="mt-1 text-green-600">Your movie tickets have been successfully booked.</p>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <Card className="p-6 mb-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Booking Details</h2>

            <div className="space-y-4">
              {/* Booking ID */}
              <div className="flex items-center justify-between rounded-lg border border-border p-4 bg-card">
                <div>
                  <p className="text-sm text-muted-foreground">Booking ID</p>
                  <p className="text-lg font-mono font-bold text-foreground">{bookingId}</p>
                </div>
                <button
                  onClick={copyBookingId}
                  className="rounded-lg border border-border p-2 hover:bg-muted transition-colors"
                >
                  <Copy className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>

              {copied && (
                <div className="text-sm text-green-600 text-center">Copied to clipboard!</div>
              )}

              {/* Movie Info */}
              <div className="grid gap-4 sm:grid-cols-2 border-t border-border pt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Movie</p>
                  <p className="font-semibold text-foreground">The Cosmic Adventure</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Format</p>
                  <p className="font-semibold text-foreground">IMAX</p>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold text-foreground">February 15, 2024</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-semibold text-foreground">7:15 PM</p>
                </div>
              </div>

              {/* Seats */}
              <div>
                <p className="text-sm text-muted-foreground">Seats</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedSeats.sort().map((seat) => (
                    <span key={seat} className="rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground">
                      {seat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Price Breakdown */}
          <Card className="p-6 mb-6">
            <h3 className="font-bold text-foreground mb-4">Price Breakdown</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ticket Price ({selectedSeats.length} × ${seatPrice})</span>
                <span className="font-semibold text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Convenience Fee</span>
                <span className="font-semibold text-foreground">${convenienceFee.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-bold text-foreground">Total Amount Paid</span>
                <span className="text-xl font-bold text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </Card>

          {/* Important Info */}
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4 mb-8">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-700">
                <p className="font-semibold">Please arrive 15 minutes before your showtime.</p>
                <p className="mt-1">You can show this booking ID at the counter or present your email confirmation.</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => router.push('/bookings')}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold"
            >
              View All Bookings
            </Button>
            <Link href="/">
              <Button
                variant="outline"
                className="w-full py-6 text-lg font-semibold bg-transparent"
              >
                Browse More Movies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
