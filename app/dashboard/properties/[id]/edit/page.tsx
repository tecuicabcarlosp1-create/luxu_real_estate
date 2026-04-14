import React from 'react'
import Link from 'next/link'
import { PropertyForm } from '@/components/PropertyForm'
import { Button } from '@/components/Button'
import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

interface EditPropertyPageProps {
  params: Promise<{ id: string }>
}

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { id } = await params

  // Fetch initial data
  const { data: property, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !property) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 border-b border-mosque/10 pb-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm font-heading italic text-nordic-muted">
              <li><Link href="/dashboard/properties" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><span className="material-icons text-xs">chevron_right</span></li>
              <li className="text-mosque font-bold not-italic">Edit {property.type}</li>
            </ol>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="text-4xl md:text-7xl font-heading font-black text-mosque mb-4 tracking-tighter">
                Refine <span className="text-primary italic">Masterpiece</span>
              </h1>
              <p className="text-xl text-nordic-muted font-heading italic max-w-2xl">
                Updating details for <span className="text-mosque font-bold not-italic underline decoration-primary decoration-4">{property.title}</span>.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/dashboard/properties">
                <Button variant="outline" className="px-8 h-14">Cancel Changes</Button>
              </Link>
            </div>
          </div>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <PropertyForm mode="edit" initialData={property} />
          </div>
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <div className="relative group overflow-hidden rounded-3xl aspect-[4/5] shadow-2xl">
                <img 
                  src={property.images[0]} 
                  alt={property.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mosque/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                   <p className="text-xs font-heading font-black text-primary uppercase tracking-widest mb-1">Current Visual</p>
                   <p className="text-white font-heading font-bold line-clamp-2">{property.title}</p>
                </div>
              </div>
              
              <div className="p-8 rounded-3xl border border-mosque/10 bg-white/40 backdrop-blur-md">
                <h4 className="text-lg font-heading font-black text-mosque mb-2">Technical Status</h4>
                <div className="space-y-3 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-nordic-muted font-heading">Last Updated</span>
                    <span className="text-mosque font-bold">Today</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-nordic-muted font-heading">Visibility</span>
                    <span className="text-primary font-bold">{property.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
