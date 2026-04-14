import React from 'react'
import Link from 'next/link'
import { Property, PropertyCard } from './PropertyCard'

interface FeaturedListingsProps {
  properties: Property[]
}

export const FeaturedListings: React.FC<FeaturedListingsProps> = ({ properties }) => {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="text-4xl md:text-6xl font-heading font-black text-mosque mb-4">
            Exclusive Houses <span className="text-primary italic">for Sale</span>
          </h2>
          <p className="text-xl text-nordic-muted max-w-lg font-heading italic">
            A hand-picked collection of the most prestigious properties in our portfolio.
          </p>
        </div>
        <Link href="/search" className="group flex items-center gap-3 bg-white/40 backdrop-blur-md px-8 py-4 rounded-full border border-white/20 shadow-lg hover:bg-primary hover:text-mosque transition-all font-heading font-bold">
          View All Listings
          <span className="material-icons group-hover:translate-x-2 transition-transform">arrow_forward</span>
        </Link>
      </div>

      {properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-bg-light rounded-xl border border-dashed border-nordic-muted">
          <p className="text-nordic-muted">No featured properties available.</p>
        </div>
      )}
    </section>
  )
}
