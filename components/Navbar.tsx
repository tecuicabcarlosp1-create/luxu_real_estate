'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from './Button'
import { useAuth } from '@/lib/auth'

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-bg-light">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-mosque rounded-lg flex items-center justify-center">
            <span className="material-icons text-primary text-2xl">diamond</span>
          </div>
          <span className="text-2xl font-heading font-black text-mosque tracking-tighter">
            LuxeEstate
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <Link href="/search?status=For Sale" className="px-5 py-2 rounded-full font-heading font-semibold text-mosque hover:bg-white/40 transition-all">Buy</Link>
          <Link href="/search?status=For Rent" className="px-5 py-2 rounded-full font-heading font-semibold text-mosque hover:bg-white/40 transition-all">Rent</Link>
          <Link href="/dashboard/properties" className="px-5 py-2 rounded-full font-heading font-semibold text-mosque hover:bg-white/40 transition-all">Sell</Link>
          <Link href="/about" className="px-5 py-2 rounded-full font-heading font-semibold text-mosque hover:bg-white/40 transition-all">About</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-6">
              <Link href="/dashboard" className="text-nordic-dark font-bold hover:text-mosque transition-colors flex items-center gap-2">
                <span className="material-icons">account_circle</span>
                {user.name}
              </Link>
              <button 
                onClick={logout}
                className="text-nordic-muted hover:text-red-500 transition-colors text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="hidden sm:block text-nordic-dark font-bold hover:text-mosque transition-colors">Log In</Link>
              <Link href="/auth/signup">
                <Button variant="primary" className="hidden sm:flex">Sign Up</Button>
              </Link>
            </>
          )}
          <button className="md:hidden p-2 text-nordic-dark">
            <span className="material-icons">menu</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
