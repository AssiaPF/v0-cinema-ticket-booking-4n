# CinemaBook - Cinema Ticket Booking Website

A modern, fully-functional cinema ticket booking application built with Next.js and React. This frontend is designed to work seamlessly with a Python backend (Flask, Django, or FastAPI).

## Features

- **Browse Movies**: View all currently showing movies with details
- **Select Showtimes**: Choose your preferred date and showtime
- **Seat Selection**: Interactive seat selection interface with real-time availability
- **Booking Confirmation**: Instant confirmation with booking ID
- **Booking History**: View all your past and upcoming bookings
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Premium UI**: Dark theme with red/gold accent colors (cinema aesthetic)

## Project Structure

```
├── app/
│   ├── page.tsx                    # Home page with movie listings
│   ├── movie/[id]/page.tsx        # Movie details & showtime selection
│   ├── seats/page.tsx              # Seat selection interface
│   ├── booking/confirm/page.tsx   # Booking confirmation page
│   ├── bookings/page.tsx           # My bookings/booking history
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles & design tokens
│
├── components/
│   ├── navbar.tsx                  # Navigation bar
│   ├── movie-card.tsx              # Movie card component
│   ├── seat-selector.tsx           # Seat selection component
│   └── ui/                         # shadcn/ui components
│
├── lib/
│   ├── api-client.ts               # Backend API integration
│   └── utils.ts                    # Utility functions
│
└── public/
    └── images/                     # Movie poster images
```

## Quick Start

### 1. Installation

```bash
# Clone or download the project
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`

### 2. Connect to Your Python Backend

Update the `NEXT_PUBLIC_API_URL` environment variable to point to your backend:

```bash
# Create a .env.local file in the project root
NEXT_PUBLIC_API_URL=http://localhost:5000

# Or set it via Vercel environment variables if deploying
```

For **Flask** (port 5000):
```bash
export NEXT_PUBLIC_API_URL=http://localhost:5000
```

For **Django** (port 8000):
```bash
export NEXT_PUBLIC_API_URL=http://localhost:8000
```

For **FastAPI** (port 8000):
```bash
export NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Backend API Integration

The frontend communicates with your Python backend through the `lib/api-client.ts` module. Here are the required API endpoints:

### Movies Endpoints

```
GET /api/movies
Returns: { movies: Movie[] }

GET /api/movies/{id}
Returns: { movie: Movie }
```

**Movie Object:**
```json
{
  "id": "1",
  "title": "The Cosmic Adventure",
  "genre": "Sci-Fi",
  "rating": "PG-13",
  "duration": "2h 45m",
  "image": "url",
  "description": "...",
  "director": "Christopher Nolan",
  "cast": ["Actor 1", "Actor 2"]
}
```

### Showtimes Endpoints

```
GET /api/movies/{id}/showtimes?date=2024-02-15
Returns: { showtimes: Showtime[] }
```

**Showtime Object:**
```json
{
  "id": "1",
  "movieId": "1",
  "date": "2024-02-15",
  "time": "7:15 PM",
  "format": "IMAX",
  "price": 15,
  "availableSeats": 45
}
```

### Seats Endpoints

```
GET /api/showtimes/{id}/seats
Returns: { seats: Seat[] }

POST /api/showtimes/{id}/check-seats
Body: { seats: ["A1", "A2"] }
Returns: { available: true, unavailableSeats: [] }
```

**Seat Object:**
```json
{
  "id": "1",
  "seatNumber": "A1",
  "showtimeId": "1",
  "status": "available" // or "booked" or "reserved"
}
```

### Bookings Endpoints

```
POST /api/bookings
Body: {
  "movieId": "1",
  "showtimeId": "1",
  "seats": ["A5", "A6"],
  "email": "user@example.com",
  "phone": "+1234567890"
}
Returns: { booking: Booking }

GET /api/users/{userId}/bookings
Returns: { bookings: Booking[] }

DELETE /api/bookings/{bookingId}
Returns: { message: "Booking cancelled" }
```

**Booking Object:**
```json
{
  "id": "CB-123456",
  "movieId": "1",
  "userId": "user123",
  "showtimeId": "1",
  "seats": ["A5", "A6"],
  "status": "confirmed",
  "totalPrice": 30.99,
  "createdAt": "2024-02-15T19:30:00Z"
}
```

## Python Backend Examples

### Flask Backend Template

```python
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

@app.route('/api/movies', methods=['GET'])
def get_movies():
    movies = [
        {
            "id": "1",
            "title": "The Cosmic Adventure",
            "genre": "Sci-Fi",
            "rating": "PG-13",
            "duration": "2h 45m",
            "image": "url",
            "description": "...",
            "director": "Christopher Nolan",
            "cast": ["Tom Hardy", "Anne Hathaway"]
        }
    ]
    return jsonify({"movies": movies})

@app.route('/api/movies/<movie_id>/showtimes', methods=['GET'])
def get_showtimes(movie_id):
    date = request.args.get('date')
    showtimes = [
        {
            "id": "1",
            "movieId": movie_id,
            "date": date,
            "time": "7:15 PM",
            "format": "IMAX",
            "price": 15,
            "availableSeats": 45
        }
    ]
    return jsonify({"showtimes": showtimes})

@app.route('/api/showtimes/<showtime_id>/seats', methods=['GET'])
def get_seats(showtime_id):
    seats = []
    rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
    booked_seats = ['A1', 'A2', 'B5']
    
    for row in rows:
        for col in range(1, 11):
            seat_number = f"{row}{col}"
            seats.append({
                "id": f"{showtime_id}_{seat_number}",
                "seatNumber": seat_number,
                "showtimeId": showtime_id,
                "status": "booked" if seat_number in booked_seats else "available"
            })
    return jsonify({"seats": seats})

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.json
    booking = {
        "id": f"CB-{int(time.time())}",
        "movieId": data["movieId"],
        "showtimeId": data["showtimeId"],
        "seats": data["seats"],
        "status": "confirmed",
        "totalPrice": len(data["seats"]) * 12.99,
        "createdAt": datetime.now().isoformat()
    }
    return jsonify({"booking": booking}), 201

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

### Django Backend Template

```python
# In your Django settings.py
INSTALLED_APPS = [
    # ...
    'rest_framework',
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('api/movies/', views.MovieListView.as_view()),
    path('api/movies/<int:id>/', views.MovieDetailView.as_view()),
    path('api/movies/<int:id>/showtimes/', views.ShowtimeListView.as_view()),
    path('api/showtimes/<int:id>/seats/', views.SeatListView.as_view()),
    path('api/bookings/', views.BookingCreateView.as_view()),
]
```

### FastAPI Backend Template

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/movies")
async def get_movies():
    return {"movies": [...]}

@app.get("/api/movies/{movie_id}/showtimes")
async def get_showtimes(movie_id: str, date: str):
    return {"showtimes": [...]}

@app.post("/api/bookings")
async def create_booking(booking_data: dict):
    return {"booking": {...}}
```

## Environment Variables

Create a `.env.local` file in the project root:

```bash
# Backend API URL (required)
NEXT_PUBLIC_API_URL=http://localhost:5000

# Optional: Add your own backend endpoints
NEXT_PUBLIC_STRIPE_KEY=your_stripe_key_here
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Set environment variables in Vercel:
   - `NEXT_PUBLIC_API_URL`: Your production backend URL
5. Deploy!

```bash
# Or deploy via CLI
npm install -g vercel
vercel
```

### Deploy Backend

Update `NEXT_PUBLIC_API_URL` to your backend's production URL after deployment.

## Component Customization

### Theme Colors

Edit the CSS variables in `/app/globals.css`:

```css
:root {
  --background: 15 15% 8%;          /* Dark background */
  --primary: 0 78% 55%;             /* Red/Crimson */
  --secondary: 38 92% 50%;          /* Gold/Yellow */
  /* ... more colors ... */
}
```

### Movie List

Edit `/app/page.tsx` to fetch from your backend instead of using mock data:

```typescript
// Replace FEATURED_MOVIES array with API call
const { data: movies } = await fetchMovies()
```

## Troubleshooting

### "CORS Error" when connecting to backend
- Ensure your Python backend has CORS enabled
- Flask: Install `flask-cors` and add `CORS(app)`
- Django: Install `django-cors-headers` and configure
- FastAPI: Add CORSMiddleware to your app

### Images not loading
- Ensure image paths in the database match the format expected
- Images should be accessible URLs or uploaded to a file storage service

### Booking not saving
- Check backend API endpoints are implemented correctly
- Verify request/response JSON structure matches the documentation
- Check browser console for error messages

## Features to Implement in Your Backend

1. **User Authentication** - Sign up, login, password reset
2. **Payment Processing** - Stripe/Razorpay integration
3. **Email Notifications** - Booking confirmations, reminders
4. **Cancellation/Refunds** - Handle cancellations
5. **Reviews & Ratings** - Movie reviews from users
6. **Search & Filter** - Filter movies by genre, rating, etc.
7. **Admin Dashboard** - Manage movies, showtimes, seats

## API Client Usage Examples

```typescript
import { fetchMovies, createBooking } from '@/lib/api-client'

// Fetch all movies
const { data: movies } = await fetchMovies()

// Create a booking
const { data: booking } = await createBooking({
  movieId: '1',
  showtimeId: '1',
  seats: ['A5', 'A6'],
  email: 'user@example.com',
  phone: '+1234567890'
})
```

## Support & Contribution

For issues or questions:
1. Check the troubleshooting section
2. Review the backend integration examples
3. Open an issue on GitHub

## License

MIT License - Feel free to use this project for commercial or personal use.
