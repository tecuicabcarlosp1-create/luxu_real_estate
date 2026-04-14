import React from 'react'
import Link from 'next/link'
import { PropertyForm } from '@/components/PropertyForm'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'

export default function NewPropertyPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 border-b border-mosque/10 pb-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm font-heading italic text-nordic-muted">
              <li><Link href="/dashboard/properties" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><span className="material-icons text-xs">chevron_right</span></li>
              <li className="text-mosque font-bold not-italic">New Listing</li>
            </ol>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="text-4xl md:text-7xl font-heading font-black text-mosque mb-4 tracking-tighter">
                Add New <span className="text-primary italic">Property</span>
              </h1>
              <p className="text-xl text-nordic-muted font-heading italic max-w-2xl">
                Fill in the details below to introduce a new masterpiece to the LuxeEstate collection.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/dashboard/properties">
                <Button variant="outline" className="px-8 h-14">Cancel</Button>
              </Link>
            </div>
          </div>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <PropertyForm mode="create" />
          </div>
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <Card className="bg-mosque text-white border-none shadow-primary/20">
                <h3 className="text-2xl font-heading font-bold mb-4 text-primary italic">Listing Guidelines</h3>
                <ul className="space-y-4 text-sm font-heading">
                  <li className="flex gap-3">
                    <span className="material-icons text-primary text-sm">check_circle</span>
                    Use high-resolution professional photography only.
                  </li>
                  <li className="flex gap-3">
                    <span className="material-icons text-primary text-sm">check_circle</span>
                    Describe the emotional appeal of the property.
                  </li>
                  <li className="flex gap-3">
                    <span className="material-icons text-primary text-sm">check_circle</span>
                    Ensure all technical specifications are accurate.
                  </li>
                </ul>
              </Card>
              
              <div className="p-8 rounded-3xl border border-mosque/10 bg-white/40 backdrop-blur-md">
                <h4 className="text-lg font-heading font-black text-mosque mb-2">Need Assistance?</h4>
                <p className="text-sm text-nordic-muted mb-6">Our concierge team is available to help you list your elite properties.</p>
                <button className="text-primary font-heading font-bold flex items-center gap-2 hover:underline">
                  Contact Support <span className="material-icons text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
