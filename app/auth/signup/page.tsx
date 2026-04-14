import React from 'react'
import { SignupForm } from '@/components/SignupForm'

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Editorial background elements */}
      <div className="absolute inset-0 bg-[var(--bg-mesh)] opacity-40 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-mosque/5 to-transparent pointer-events-none"></div>
      
      <div className="w-full py-20 px-4 relative z-10 flex flex-col items-center">
        <SignupForm />
        
        <div className="mt-16 text-center max-w-xs mx-auto space-y-4">
          <p className="text-nordic-muted text-xs font-heading italic">
            Experience the next level of elite real estate service. 
            All members receive complimentary global market insights.
          </p>
          <div className="flex justify-center gap-4 opacity-20">
             <span className="material-icons text-mosque">auto_awesome</span>
             <span className="material-icons text-mosque">apartment</span>
             <span className="material-icons text-mosque">verified_user</span>
          </div>
        </div>
      </div>
    </div>
  )
}
