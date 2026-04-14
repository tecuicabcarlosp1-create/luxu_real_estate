import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card } from './Card'

export interface Property {
  id: string
  title: string
  price: number
  address: string
  beds: number
  baths: number
  sqft: number
  images: string[]
  is_featured?: boolean
  is_exclusive?: boolean
  is_new_arrival?: boolean
  type?: string
  status?: string
  slug: string
}

interface PropertyCardProps {
  property: Property
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <Link href={`/property/${property.slug}`} className="block group">
      <Card noPadding className="h-full flex flex-col group-hover:shadow-primary/10 transition-all duration-500">
        <div className="relative h-80 w-full">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            unoptimized={property.images[0].startsWith('https://images.unsplash.com')}
          />
          {property.is_featured && (
            <div className="absolute top-6 left-6 bg-primary text-mosque px-4 py-1.5 text-xs font-black rounded-full z-10 shadow-lg tracking-widest uppercase">
              Featured
            </div>
          )}
          <div className="absolute bottom-6 left-6 bg-white/40 backdrop-blur-md text-mosque px-5 py-2 text-2xl font-heading font-black rounded-full z-10 border border-white/20 shadow-xl">
            ${property.price.toLocaleString()}
          </div>
        </div>
        
        <div className="p-8 flex flex-col flex-grow">
          <h3 className="text-3xl font-heading font-black text-mosque mb-2 line-clamp-1">
            {property.title}
          </h3>
          <p className="text-base font-heading italic text-nordic-muted mb-6 line-clamp-1 flex items-center gap-2">
            <span className="material-icons text-primary">place</span>
            {property.address}
          </p>
          
          <div className="mt-auto pt-6 border-t border-mosque/5 grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center p-3 rounded-2xl bg-mosque/5">
              <span className="material-icons text-primary mb-1">bed</span>
              <span className="text-xs font-heading font-bold text-mosque">{property.beds}</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-2xl bg-mosque/5">
              <span className="material-icons text-primary mb-1">bathtub</span>
              <span className="text-xs font-heading font-bold text-mosque">{property.baths}</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-2xl bg-mosque/5">
              <span className="material-icons text-primary mb-1">straighten</span>
              <span className="text-xs font-heading font-bold text-mosque">{property.sqft.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
