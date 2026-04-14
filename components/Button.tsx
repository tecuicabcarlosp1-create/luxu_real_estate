import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-semibold transition-all duration-300 rounded-full focus:outline-none hover:scale-105 active:scale-95'
  
  const variants = {
    primary: 'bg-mosque text-primary border-2 border-primary hover:bg-primary hover:text-mosque shadow-lg',
    outline: 'border-2 border-mosque text-mosque hover:bg-mosque hover:text-primary',
    ghost: 'bg-transparent text-mosque hover:bg-white/20 backdrop-blur-sm',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  }

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  )
}
