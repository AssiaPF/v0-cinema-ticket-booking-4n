'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, Download, Calendar, Clock, MapPin, Ticket } from 'lucide-react'

const SAMPLE_BOOKINGS = [
  {
    id: 'CB-123456',
    movie: 'The Cosmic Adventure',
    date: 'February 15, 2024',
    time: '7:15 PM',
    seats: ['A5', 'A6'],
    cinema: 'Central Cinema Hall',
    image: '/images/movie-1.jpg',
    status: 'confirmed',
    price: 24.99,
  },
  {
    id: 'CB-654321',
    movie: 'Heart of the City',
    date: 'February 10, 2024',
    time: '4:45 PM',
    seats: ['C2', 'C3', 'C4'],
    cinema: 'Downtown Movie Theater',
    image: '/images/movie-2.jpg',
    status: 'completed',
    price: 24.99,
  },
  {
    id: 'CB-789012',
    movie: 'Midnight Mystery',
    date: 'February 20, 2024',
    time: '9:30 PM',
    seats: ['B8'],
    cinema: 'Uptown Cineplex',
    image: '/images/movie-3.jpg',
    status: 'confirmed',
    price: 12.99,
  },
]

export default function BookingsPage() {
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
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">My Bookings</h1>
            <p className="mt-2 text-muted-foreground">View and manage your cinema ticket bookings</p>
          </div>

          {SAMPLE_BOOKINGS.length > 0 ? (
            <div className="space-y-4">
              {SAMPLE_BOOKINGS.map((booking) => (
                <Card key={booking.id} className="overflow-hidden border border-border hover:border-primary/50 transition-all">
                  <div className="flex flex-col gap-4 p-6 sm:flex-row">
                    {/* Movie Image */}
                    <div className="sm:w-24 sm:h-32 sm:flex-shrink-0">
                      <div className="relative h-40 w-full overflow-hidden rounded-lg border border-border sm:h-32 sm:w-24">
                        <Image
                          src={booking.image || "/placeholder.svg"}
                          alt={booking.movie}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Booking Info */}
                    <div className="flex-1">
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{booking.movie}</h3>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <Badge variant="outline" className={booking.status === 'completed' ? 'bg-muted' : 'bg-secondary text-secondary-foreground'}>
                              {booking.status === 'completed' ? 'Watched' : 'Upcoming'}
                            </Badge>
                          </div>
                        </div>
                        <p className="whitespace-nowrap text-right font-bold text-primary text-lg">${booking.price}</p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {booking.date}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {booking.time}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {booking.cinema}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Ticket className="h-4 w-4" />
                          Seats: {booking.seats.join(', ')}
                        </div>
                      </div>

                      {/* Booking ID */}
                      <div className="mt-4 rounded-lg bg-muted p-2">
                        <p className="text-xs text-muted-foreground">Booking ID</p>
                        <p className="font-mono font-semibold text-foreground">{booking.id}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 sm:w-32 sm:flex-shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full flex items-center justify-center gap-2 bg-transparent"
                      >
                        <Download className="h-4 w-4" />
                        <span className="hidden sm:inline">Download</span>
                      </Button>
                      {booking.status === 'confirmed' && (
                        <Button
                          size="sm"
                          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          Modify
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Ticket className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Bookings Yet</h3>
              <p className="text-muted-foreground mb-6">You haven't booked any movie tickets yet.</p>
              <Link href="/">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Browse Movies
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </section>
    </div>
  )
}
