'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'

interface MovieCardProps {
  id: string
  title: string
  genre: string
  rating: string
  image: string
  duration: string
}

export function MovieCard({ id, title, genre, rating, image, duration }: MovieCardProps) {
  return (
    <Link href={`/movie/${id}`}>
      <div className="overflow-hidden rounded-lg border border-border bg-card transition-transform hover:scale-105">
        <div className="relative h-64 w-full overflow-hidden bg-muted">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-foreground line-clamp-2">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{genre}</p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-secondary text-secondary-foreground">
                {rating}
              </Badge>
              <Badge variant="outline">{duration}</Badge>
            </div>
          </div>
          <button className="mt-4 w-full rounded-md bg-primary py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </Link>
  )
}
