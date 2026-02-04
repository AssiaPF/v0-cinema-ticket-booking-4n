'use client'

import { useState } from 'react'

interface SeatSelectorProps {
  onSeatsSelected: (seats: string[]) => void
  selectedSeats?: string[]
}

export function SeatSelector({ onSeatsSelected, selectedSeats = [] }: SeatSelectorProps) {
  const [selected, setSelected] = useState<string[]>(selectedSeats)

  // Generate seat layout: 10 columns (A-J) and 8 rows (1-8)
  const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  const COLS = Array.from({ length: 10 }, (_, i) => i + 1)
  
  // Simulate some booked seats
  const BOOKED_SEATS = ['A1', 'A2', 'B5', 'C3', 'D4', 'D5', 'D6']

  const toggleSeat = (seatId: string) => {
    if (BOOKED_SEATS.includes(seatId)) return

    const newSelected = selected.includes(seatId)
      ? selected.filter(s => s !== seatId)
      : [...selected, seatId]
    
    setSelected(newSelected)
    onSeatsSelected(newSelected)
  }

  const isSeatBooked = (seatId: string) => BOOKED_SEATS.includes(seatId)
  const isSeatSelected = (seatId: string) => selected.includes(seatId)

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded border border-border bg-background" />
          <span className="text-sm text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-primary" />
          <span className="text-sm text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-muted" />
          <span className="text-sm text-muted-foreground">Booked</span>
        </div>
      </div>

      {/* Screen */}
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-4 text-center">
          <p className="text-sm font-semibold text-muted-foreground">SCREEN</p>
          <div className="mt-1 h-1 w-full rounded-full bg-gradient-to-r from-transparent via-muted to-transparent" />
        </div>

        {/* Seats Grid */}
        <div className="space-y-2">
          {ROWS.map((row) => (
            <div key={row} className="flex items-center justify-center gap-2">
              <span className="w-4 text-center text-xs font-semibold text-muted-foreground">{row}</span>
              <div className="flex gap-2">
                {COLS.map((col) => {
                  const seatId = `${row}${col}`
                  const booked = isSeatBooked(seatId)
                  const selected = isSeatSelected(seatId)

                  return (
                    <button
                      key={seatId}
                      onClick={() => toggleSeat(seatId)}
                      disabled={booked}
                      className={`h-8 w-8 rounded transition-all ${
                        booked
                          ? 'bg-muted cursor-not-allowed'
                          : selected
                            ? 'bg-primary ring-2 ring-offset-1 ring-primary'
                            : 'border border-border bg-background hover:border-primary hover:bg-card'
                      }`}
                      title={seatId}
                    />
                  )
                })}
              </div>
              <span className="w-4 text-center text-xs font-semibold text-muted-foreground">{row}</span>
            </div>
          ))}
        </div>

        {/* Selected Seats Display */}
        {selected.length > 0 && (
          <div className="mt-6 rounded-lg border border-border bg-card p-4">
            <p className="text-sm font-semibold text-foreground">Selected Seats</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selected.sort().map((seat) => (
                <span key={seat} className="rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground">
                  {seat}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
