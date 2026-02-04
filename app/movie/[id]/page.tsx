'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft } from 'lucide-react'
import { use } from 'react'

const MOVIE_DETAILS: Record<string, any> = {
  '1': {
    title: 'The Cosmic Adventure',
    genre: 'Sci-Fi',
    rating: 'PG-13',
    duration: '2h 45m',
    image: '/images/movie-1.jpg',
    description: 'Join an epic journey through the cosmos as humanity discovers they are not alone. A stunning visual experience that will change your perspective on the universe.',
    director: 'Christopher Nolan',
    cast: ['Tom Hardy', 'Anne Hathaway', 'Michael Caine'],
  },
  '2': {
    title: 'Heart of the City',
    genre: 'Drama',
    rating: 'R',
    duration: '2h 15m',
    image: '/images/movie-2.jpg',
    description: 'A powerful story of ambition, love, and redemption set against the backdrop of a bustling metropolis.',
    director: 'Martin Scorsese',
    cast: ['Leonardo DiCaprio', 'Ellen Page', 'Joseph Gordon-Levitt'],
  },
  '3': {
    title: 'Midnight Mystery',
    genre: 'Thriller',
    rating: 'PG-13',
    duration: '1h 50m',
    image: '/images/movie-3.jpg',
    description: 'When a detective discovers a series of puzzling crimes, they must unravel a conspiracy that could change everything.',
    director: 'David Fincher',
    cast: ['Jake Gyllenhaal', 'Rene Russo', 'Brian Cranston'],
  },
  '4': {
    title: 'Laughter & Joy',
    genre: 'Comedy',
    rating: 'PG',
    duration: '1h 55m',
    image: '/images/movie-4.jpg',
    description: 'A hilarious comedy about friendship, adventure, and finding yourself in the most unexpected places.',
    director: 'Phil Lord',
    cast: ['Will Ferrell', 'Mark Wahlberg', 'Denzel Washington'],
  },
  '5': {
    title: 'Ancient Legends',
    genre: 'Action',
    rating: 'PG-13',
    duration: '2h 30m',
    image: '/images/movie-5.jpg',
    description: 'Experience the grandeur of ancient civilizations and legendary heroes in this epic action-adventure.',
    director: 'Joe Russo',
    cast: ['Chris Hemsworth', 'Charlize Theron', 'Idris Elba'],
  },
  '6': {
    title: 'Forever Together',
    genre: 'Romance',
    rating: 'PG-13',
    duration: '2h 10m',
    image: '/images/movie-6.jpg',
    description: 'A timeless love story that transcends time and space, reminding us what truly matters in life.',
    director: 'Joe Wright',
    cast: ['Saoirse Ronan', 'Timothée Chalamet', 'Florence Pugh'],
  },
}

const SHOWTIMES = [
  { id: '1', time: '10:00 AM', format: '2D', price: 8 },
  { id: '2', time: '1:30 PM', format: '3D', price: 12 },
  { id: '3', time: '4:45 PM', format: '2D', price: 8 },
  { id: '4', time: '7:15 PM', format: 'IMAX', price: 15 },
  { id: '5', time: '10:00 PM', format: '2D', price: 8 },
]

export default function MovieDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const [selectedShowtime, setSelectedShowtime] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>('2024-02-15')
  
  const { id } = use(params)
  const movie = MOVIE_DETAILS[id] || MOVIE_DETAILS['1']

  const handleProceed = () => {
    if (selectedShowtime) {
      // This will be connected to your backend
      console.log('Proceeding to seat selection with showtime:', selectedShowtime)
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

      {/* Movie Details */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Movie Image */}
            <div className="lg:col-span-1">
              <div className="relative h-96 w-full overflow-hidden rounded-lg border border-border">
                <Image
                  src={movie.image || "/placeholder.svg"}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Movie Info */}
            <div className="lg:col-span-2">
              <h1 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">{movie.title}</h1>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline" className="bg-secondary text-secondary-foreground">
                  {movie.rating}
                </Badge>
                <Badge variant="outline">{movie.genre}</Badge>
                <Badge variant="outline">{movie.duration}</Badge>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground">Description</h3>
                  <p className="mt-2 text-muted-foreground">{movie.description}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-foreground">Director</h4>
                    <p className="mt-1 text-muted-foreground">{movie.director}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Cast</h4>
                    <p className="mt-1 text-muted-foreground">{movie.cast.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showtime Selection */}
      <section className="border-t border-border bg-card py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground">Select Date & Time</h2>

          {/* Date Selection */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-foreground">Date</label>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
              {['2024-02-14', '2024-02-15', '2024-02-16', '2024-02-17', '2024-02-18'].map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`whitespace-nowrap rounded-md border px-4 py-2 transition-colors ${
                    selectedDate === date
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-foreground hover:border-primary'
                  }`}
                >
                  {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </button>
              ))}
            </div>
          </div>

          {/* Showtime Selection */}
          <div className="mt-8">
            <label className="block text-sm font-medium text-foreground">Showtime</label>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {SHOWTIMES.map((showtime) => (
                <button
                  key={showtime.id}
                  onClick={() => setSelectedShowtime(showtime.id)}
                  className={`rounded-lg border-2 p-4 text-center transition-all ${
                    selectedShowtime === showtime.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-foreground hover:border-primary'
                  }`}
                >
                  <div className="font-semibold">{showtime.time}</div>
                  <div className="text-xs mt-1 opacity-75">{showtime.format}</div>
                  <div className="text-xs mt-1 opacity-75">${showtime.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Proceed Button */}
          <div className="mt-8">
            <Button
              onClick={handleProceed}
              disabled={!selectedShowtime}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {selectedShowtime ? 'Select Seats' : 'Choose a Showtime'}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
