'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithGoogle, signInWithGitHub, signInWithEmail } from '@/lib/auth'
import { Button } from './ui/button'
import { Card } from './Card'
import { toast } from 'sonner'

export const LoginForm: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setIsLoading(true)
    setError('')
    try {
      if (provider === 'google') {
        await signInWithGoogle()
      } else {
        await signInWithGitHub()
      }
    } catch (err: any) {
      const msg = err.message || `Failed to sign in with ${provider}`
      if (msg.includes('provider is not enabled')) {
        setError(`The ${provider} login is not enabled in Supabase yet. Please use email or contact admin.`)
      } else {
        setError(msg)
      }
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      await signInWithEmail(formData.email, formData.password)
      toast.success('Welcome back to LuxeEstate')
      router.push('/dashboard')
    } catch (err: any) {
      console.error('Login error:', err)
      const msg = err.message || 'Login failed'
      if (msg.includes('provider is not enabled')) {
        setError('Email login is not enabled in your Supabase project. Go to Authentication > Providers and enable Email.')
      } else {
        setError(msg)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="max-w-md w-full mx-auto bg-white/40 backdrop-blur-xl border-white/20 shadow-2xl p-10 rounded-[2.5rem]">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-mosque text-primary rounded-2xl mb-4 shadow-lg shadow-mosque/20">
          <span className="material-icons">diamond</span>
        </div>
        <h2 className="text-4xl font-heading font-black text-mosque mb-2 tracking-tighter">Welcome <span className="text-primary italic">Back</span></h2>
        <p className="text-nordic-muted font-heading italic">Access your elite property world</p>
      </div>

      <div className="space-y-4 mb-10">
        <Button 
          variant="outline" 
          className="w-full h-14 flex items-center justify-center gap-3 border-mosque/10 bg-white/50 hover:bg-white transition-all rounded-2xl font-heading font-bold text-mosque"
          onClick={() => handleOAuthSignIn('google')}
          disabled={isLoading}
        >
          <img src="/globe.svg" alt="Google" className="w-5 h-5 opacity-80" />
          <span>Continue with Google</span>
        </Button>

        <Button 
          variant="outline" 
          className="w-full h-14 flex items-center justify-center gap-3 border-mosque/10 bg-white/50 hover:bg-white transition-all rounded-2xl font-heading font-bold text-mosque"
          onClick={() => handleOAuthSignIn('github')}
          disabled={isLoading}
        >
          <img src="/window.svg" alt="GitHub" className="w-5 h-5 opacity-80" />
          <span>Continue with GitHub</span>
        </Button>
      </div>

      <div className="relative mb-10">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-mosque/10"></div>
        </div>
        <div className="relative flex justify-center text-[10px] uppercase tracking-[0.3em]">
          <span className="bg-transparent px-4 text-nordic-muted font-black">Or use Email</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-heading font-black text-mosque uppercase tracking-[0.2em] ml-2" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="elena.fisher@agency.com"
            className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-semibold text-mosque shadow-inner"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-[10px] font-heading font-black text-mosque uppercase tracking-[0.2em] ml-2" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-semibold text-mosque shadow-inner"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-red-50 text-red-600 text-xs font-heading italic border border-red-100 flex items-start gap-3 shadow-sm animate-shake">
            <span className="material-icons text-sm mt-0.5">error_outline</span>
            <span>{error}</span>
          </div>
        )}

        <Button 
          type="submit" 
          className="w-full h-16 bg-mosque hover:bg-nordic text-primary font-heading font-black text-xl rounded-full shadow-2xl shadow-mosque/30 transition-all uppercase tracking-widest"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              <span>Processing</span>
            </div>
          ) : (
            'Enter Portfolio'
          )}
        </Button>
      </form>
      
      <p className="mt-10 text-center text-sm font-heading italic text-nordic-muted">
        Don&apos;t have an account?{' '}
        <a href="/auth/signup" className="text-mosque font-bold not-italic hover:underline decoration-primary decoration-2 underline-offset-4">
          Create one now
        </a>
      </p>
    </Card>
  )
}

