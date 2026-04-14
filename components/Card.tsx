import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  noPadding = false,
}) => {
  const baseStyles = 'bg-white/40 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-primary/20'
  const paddingStyles = noPadding ? '' : 'p-8'
  const combinedStyles = `${baseStyles} ${paddingStyles} ${className} font-heading`

  return (
    <div className={combinedStyles}>
      {children}
    </div>
  )
}
