'use client'

import { Navbar } from '@/components/navbar'
import { MovieCard } from '@/components/movie-card'

const FEATURED_MOVIES = [
  {
    id: '1',
    title: 'The Cosmic Adventure',
    genre: 'Sci-Fi',
    rating: 'PG-13',
    image: '/images/movie-1.jpg',
    duration: '2h 45m',
  },
  {
    id: '2',
    title: 'Heart of the City',
    genre: 'Drama',
    rating: 'R',
    image: '/images/movie-2.jpg',
    duration: '2h 15m',
  },
  {
    id: '3',
    title: 'Midnight Mystery',
    genre: 'Thriller',
    rating: 'PG-13',
    image: '/images/movie-3.jpg',
    duration: '1h 50m',
  },
  {
    id: '4',
    title: 'Laughter & Joy',
    genre: 'Comedy',
    rating: 'PG',
    image: '/images/movie-4.jpg',
    duration: '1h 55m',
  },
  {
    id: '5',
    title: 'Ancient Legends',
    genre: 'Action',
    rating: 'PG-13',
    image: '/images/movie-5.jpg',
    duration: '2h 30m',
  },
  {
    id: '6',
    title: 'Forever Together',
    genre: 'Romance',
    rating: 'PG-13',
    image: '/images/movie-6.jpg',
    duration: '2h 10m',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl text-balance">
              Your Ultimate Cinema Experience
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Browse the latest movies, select your favorite show, and book seats in seconds
            </p>
          </div>
        </div>
      </section>

      {/* Movies Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Now Showing</h2>
            <p className="mt-2 text-muted-foreground">Click on any movie to select your showtime and reserve seats</p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_MOVIES.map((movie) => (
              <MovieCard key={movie.id} {...movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="font-semibold text-foreground">CinemaBook</h3>
              <p className="mt-2 text-sm text-muted-foreground">Your favorite movie booking platform</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Quick Links</h4>
              <ul className="mt-2 space-y-1">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Support</h4>
              <ul className="mt-2 space-y-1">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">FAQ</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Help</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Legal</h4>
              <ul className="mt-2 space-y-1">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center">
            <p className="text-sm text-muted-foreground">&copy; 2024 CinemaBook. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
