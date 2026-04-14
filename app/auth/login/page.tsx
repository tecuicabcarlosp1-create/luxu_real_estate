import React from 'react'
import { LoginForm } from '@/components/LoginForm'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Editorial background elements */}
      <div className="absolute inset-0 bg-[var(--bg-mesh)] opacity-40 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
      
      <div className="w-full py-20 px-4 relative z-10 flex flex-col items-center">
        <LoginForm />
        
        <div className="mt-16 text-center max-w-xs mx-auto space-y-4">
          <p className="text-nordic-muted text-xs font-heading italic">
            Experience the peak of elite living. By entering, you agree to our 
            <a href="#" className="text-mosque font-bold not-italic hover:underline mx-1">Terms</a> 
            and 
            <a href="#" className="text-mosque font-bold not-italic hover:underline ml-1">Privacy</a>.
          </p>
          <div className="flex justify-center gap-4 opacity-20">
             <span className="material-icons text-mosque">diamond</span>
             <span className="material-icons text-mosque">star</span>
             <span className="material-icons text-mosque">shield</span>
          </div>
        </div>
      </div>
    </div>
  )
}
