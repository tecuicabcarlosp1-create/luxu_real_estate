import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from './Button'

interface HeroProps {
  title: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  backgroundImage?: string
}

export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  ctaText,
  ctaHref = '/search',
  backgroundImage = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
}) => {
  return (
    <div className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Luxury Home Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-bg-dark/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-8xl font-heading font-black text-white mb-8 drop-shadow-2xl leading-[1.1] tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-3xl font-heading italic text-white/90 mb-12 drop-shadow-md max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        {ctaText && (
          <Link href={ctaHref}>
            <Button 
              size="lg" 
              className="shadow-card"
            >
              {ctaText}
            </Button>
          </Link>
        )}
      </div>
    </div>
  )
}
