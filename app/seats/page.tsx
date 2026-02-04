'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { SeatSelector } from '@/components/seat-selector'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ChevronLeft } from 'lucide-react'

export default function SeatSelectionPage() {
  const router = useRouter()
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])
  const seatPrice = 12

  const handleProceedToPayment = () => {
    if (selectedSeats.length > 0) {
      // Store selection in sessionStorage for the confirmation page
      sessionStorage.setItem('selectedSeats', JSON.stringify(selectedSeats))
      sessionStorage.setItem('seatPrice', seatPrice.toString())
      router.push('/booking/confirm')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Back Button */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ChevronLeft className="h-5 w-5" />
            Back to Movies
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Select Your Seats</h1>
          <p className="mt-2 text-muted-foreground">Pick your preferred seats for the best viewing experience</p>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Seat Selector */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                <SeatSelector onSeatsSelected={setSelectedSeats} />
              </Card>
            </div>

            {/* Booking Summary */}
            <div>
              <Card className="sticky top-4 p-6">
                <h2 className="text-lg font-bold text-foreground">Booking Summary</h2>
                
                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Movie</p>
                    <p className="font-semibold text-foreground">The Cosmic Adventure</p>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="font-semibold text-foreground">Feb 15, 2024 • 7:15 PM</p>
                  </div>

                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-muted-foreground">Seats ({selectedSeats.length})</p>
                    {selectedSeats.length > 0 ? (
                      <p className="font-semibold text-foreground">{selectedSeats.sort().join(', ')}</p>
                    ) : (
                      <p className="text-muted-foreground">No seats selected</p>
                    )}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-semibold text-foreground">${selectedSeats.length * seatPrice}</span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="text-muted-foreground">Convenience Fee:</span>
                      <span className="font-semibold text-foreground">${selectedSeats.length > 0 ? 2.99 : 0}</span>
                    </div>
                    <div className="border-t border-border mt-4 pt-4 flex justify-between">
                      <span className="text-lg font-bold text-foreground">Total:</span>
                      <span className="text-lg font-bold text-primary">
                        ${(selectedSeats.length * seatPrice + (selectedSeats.length > 0 ? 2.99 : 0)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={handleProceedToPayment}
                    disabled={selectedSeats.length === 0}
                    className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {selectedSeats.length > 0 ? 'Continue to Payment' : 'Select Seats to Continue'}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
