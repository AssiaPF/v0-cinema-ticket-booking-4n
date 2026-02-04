/**
 * Cinema Booking API Client
 * 
 * This client provides a clean interface to communicate with your Python backend.
 * 
 * Configuration:
 * Set your backend URL in the BACKEND_URL constant below.
 * For Flask: http://localhost:5000
 * For Django: http://localhost:8000
 * For FastAPI: http://localhost:8000
 * 
 * Update this URL in production to point to your deployed backend.
 */

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

interface Movie {
  id: string
  title: string
  genre: string
  rating: string
  duration: string
  image: string
  description?: string
  director?: string
  cast?: string[]
}

interface Showtime {
  id: string
  movieId: string
  date: string
  time: string
  format: string
  price: number
  availableSeats: number
}

interface Booking {
  id: string
  movieId: string
  userId: string
  showtimeId: string
  seats: string[]
  status: 'pending' | 'confirmed' | 'cancelled'
  totalPrice: number
  createdAt: string
}

interface Seat {
  id: string
  seatNumber: string
  showtimeId: string
  status: 'available' | 'booked' | 'reserved'
}

/**
 * Fetch all movies
 */
export async function fetchMovies(): Promise<ApiResponse<Movie[]>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/movies`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to fetch movies: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data: data.movies || data,
    }
  } catch (error) {
    console.error('Error fetching movies:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Fetch a single movie by ID
 */
export async function fetchMovieById(movieId: string): Promise<ApiResponse<Movie>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/movies/${movieId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to fetch movie: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data: data.movie || data,
    }
  } catch (error) {
    console.error('Error fetching movie:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Fetch showtimes for a movie
 */
export async function fetchShowtimes(movieId: string, date: string): Promise<ApiResponse<Showtime[]>> {
  try {
    const response = await fetch(
      `${BACKEND_URL}/api/movies/${movieId}/showtimes?date=${date}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to fetch showtimes: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data: data.showtimes || data,
    }
  } catch (error) {
    console.error('Error fetching showtimes:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Fetch available seats for a showtime
 */
export async function fetchSeats(showtimeId: string): Promise<ApiResponse<Seat[]>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/showtimes/${showtimeId}/seats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to fetch seats: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data: data.seats || data,
    }
  } catch (error) {
    console.error('Error fetching seats:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Create a booking
 */
export async function createBooking(bookingData: {
  movieId: string
  showtimeId: string
  seats: string[]
  userId?: string
  email: string
  phone: string
}): Promise<ApiResponse<Booking>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    })
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      return {
        success: false,
        error: errorData.error || `Failed to create booking: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data: data.booking || data,
    }
  } catch (error) {
    console.error('Error creating booking:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Fetch bookings for a user
 */
export async function fetchUserBookings(userId: string): Promise<ApiResponse<Booking[]>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/users/${userId}/bookings`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to fetch bookings: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data: data.bookings || data,
    }
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Cancel a booking
 */
export async function cancelBooking(bookingId: string): Promise<ApiResponse<{ message: string }>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/bookings/${bookingId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to cancel booking: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data,
    }
  } catch (error) {
    console.error('Error cancelling booking:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Check seat availability
 */
export async function checkSeatAvailability(showtimeId: string, seats: string[]): Promise<ApiResponse<{ available: boolean; unavailableSeats: string[] }>> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/showtimes/${showtimeId}/check-seats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ seats }),
    })
    
    if (!response.ok) {
      return {
        success: false,
        error: `Failed to check seat availability: ${response.status}`,
      }
    }
    
    const data = await response.json()
    return {
      success: true,
      data,
    }
  } catch (error) {
    console.error('Error checking seat availability:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
