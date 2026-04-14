'use client'

import React, { useState, useEffect } from 'react'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { propertySchema, PropertyFormValues } from '@/lib/validations/property'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { createProperty, updateProperty } from '@/app/dashboard/properties/actions'
import { AmenitiesSelector } from './AmenitiesSelector'

interface PropertyFormProps {
  mode: 'create' | 'edit'
  initialData?: any
}

export const PropertyForm: React.FC<PropertyFormProps> = ({ mode, initialData }) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors }
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: initialData || {
      title: '',
      description: '',
      price: 0,
      address: '',
      type: 'Villa',
      status: 'For Sale',
      images: [''],
      amenities: [],
      is_featured: false,
      is_exclusive: false,
      is_new_arrival: false,
      slug: ''
    }
  })

  const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
    control,
    name: 'images' as any
  })

  const title = watch('title')

  // Auto-generate slug from title
  useEffect(() => {
    if (mode === 'create' && title) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
      setValue('slug', generatedSlug, { shouldValidate: true })
    }
  }, [title, mode, setValue])

  const onSubmit = async (data: PropertyFormValues) => {
    setIsLoading(true)
    try {
      let result
      if (mode === 'create') {
        result = await createProperty(data)
      } else {
        result = await updateProperty(initialData.id, data)
      }

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(`Property ${mode === 'create' ? 'created' : 'updated'} successfully!`)
        router.push('/dashboard')
      }
    } catch (err) {
      toast.error('An unexpected error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12 pb-24">
      {/* Section 1: Basic Information */}
      <section className="bg-white/40 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-500">
        <div className="px-8 py-6 border-b border-mosque/5 flex items-center gap-4 bg-gradient-to-r from-primary/5 to-transparent">
          <div className="w-10 h-10 rounded-2xl bg-mosque text-primary flex items-center justify-center shadow-lg shadow-mosque/20">
            <span className="material-icons">info</span>
          </div>
          <h2 className="text-2xl font-heading font-black text-mosque italic">Basic <span className="not-italic">Information</span></h2>
        </div>
        
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                Property Title <span className="text-primary">*</span>
              </label>
              <input 
                {...register('title')}
                placeholder="e.g. Oceanfront Mediterranean Villa"
                className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-semibold text-mosque shadow-inner"
              />
              {errors.title && <p className="text-xs text-red-500 font-heading italic ml-2">{errors.title.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Slug (URL Name)</label>
              <input 
                {...register('slug')}
                className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-mosque/5 text-nordic-muted focus:border-primary outline-none transition-all font-mono text-sm"
              />
              {errors.slug && <p className="text-xs text-red-500 font-heading italic ml-2">{errors.slug.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Description</label>
            <textarea 
              {...register('description')}
              rows={6}
              placeholder="Describe the property's unique features, history, and appeal..."
              className="w-full p-6 rounded-3xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-medium text-mosque leading-relaxed resize-none shadow-inner"
            />
            {errors.description && <p className="text-xs text-red-500 font-heading italic ml-2">{errors.description.message}</p>}
          </div>
        </div>
      </section>

      {/* Section 2: Pricing & Location */}
      <section className="bg-white/40 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-500">
        <div className="px-8 py-6 border-b border-mosque/5 flex items-center gap-4 bg-gradient-to-r from-primary/5 to-transparent">
          <div className="w-10 h-10 rounded-2xl bg-mosque text-primary flex items-center justify-center shadow-lg shadow-mosque/20">
            <span className="material-icons">payments</span>
          </div>
          <h2 className="text-2xl font-heading font-black text-mosque italic">Price & <span className="not-italic">Location</span></h2>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Price ($)</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-heading font-black text-xl">$</span>
              <input 
                type="number"
                {...register('price', { valueAsNumber: true })}
                className="w-full h-14 pl-12 pr-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-black text-mosque text-xl shadow-inner"
              />
            </div>
            {errors.price && <p className="text-xs text-red-500 font-heading italic ml-2">{errors.price.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Full Address</label>
            <input 
              {...register('address')}
              placeholder="e.g. 123 Luxury Way, Beverly Hills, CA"
              className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-semibold text-mosque shadow-inner"
            />
            {errors.address && <p className="text-xs text-red-500 font-heading italic ml-2">{errors.address.message}</p>}
          </div>
        </div>
      </section>

      {/* Section 3: Technical Details */}
      <section className="bg-white/40 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-500">
        <div className="px-8 py-6 border-b border-mosque/5 flex items-center gap-4 bg-gradient-to-r from-primary/5 to-transparent">
          <div className="w-10 h-10 rounded-2xl bg-mosque text-primary flex items-center justify-center shadow-lg shadow-mosque/20">
            <span className="material-icons">architecture</span>
          </div>
          <h2 className="text-2xl font-heading font-black text-mosque italic">Technical <span className="not-italic">Details</span></h2>
        </div>

        <div className="p-8 space-y-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Beds</label>
              <input type="number" {...register('beds', { valueAsNumber: true })} className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-black text-mosque shadow-inner" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Baths</label>
              <input type="number" step="0.5" {...register('baths', { valueAsNumber: true })} className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-black text-mosque shadow-inner" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">SqFt</label>
              <input type="number" {...register('sqft', { valueAsNumber: true })} className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-black text-mosque shadow-inner" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] ml-1">Type</label>
              <select {...register('type')} className="w-full h-14 px-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-heading font-bold text-mosque cursor-pointer shadow-inner appearance-none">
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Mansion">Mansion</option>
                <option value="Estate">Estate</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
              </select>
            </div>
          </div>

          <div className="pt-10 border-t border-mosque/5">
            <Controller
              control={control}
              name="amenities"
              render={({ field }) => (
                <AmenitiesSelector 
                  selected={field.value} 
                  onChange={field.onChange} 
                />
              )}
            />
          </div>
        </div>
      </section>

      {/* Section 4: Gallery */}
      <section className="bg-white/40 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-500">
        <div className="px-8 py-6 border-b border-mosque/5 flex justify-between items-center bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-mosque text-primary flex items-center justify-center shadow-lg shadow-mosque/20">
              <span className="material-icons">photo_library</span>
            </div>
            <h2 className="text-2xl font-heading font-black text-mosque italic">Media <span className="not-italic">Gallery</span></h2>
          </div>
          <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            onClick={() => appendImage('')}
            className="rounded-full bg-primary/10 text-mosque hover:bg-primary font-heading font-bold"
          >
            Add Image URL
          </Button>
        </div>
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {imageFields.map((field, index) => (
              <div key={field.id} className="flex gap-4 group">
                <div className="relative flex-grow">
                   <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-heading font-black text-xs uppercase opacity-40">URL</span>
                   <input 
                    {...register(`images.${index}` as any)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full h-14 pl-16 pr-6 rounded-2xl border border-mosque/10 bg-white/50 focus:bg-white focus:border-primary outline-none transition-all font-mono text-sm shadow-inner"
                  />
                </div>
                <button 
                  type="button" 
                  className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center shadow-soft"
                  onClick={() => removeImage(index)}
                >
                  <span className="material-icons">delete_outline</span>
                </button>
              </div>
            ))}
          </div>
          {errors.images && <p className="text-xs text-red-500 font-heading italic ml-2">{errors.images.message}</p>}
        </div>
      </section>

      {/* Section 5: Publication Settings */}
      <section className="bg-white/40 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-500">
        <div className="px-8 py-6 border-b border-mosque/5 flex items-center gap-4 bg-gradient-to-r from-primary/5 to-transparent">
          <div className="w-10 h-10 rounded-2xl bg-mosque text-primary flex items-center justify-center shadow-lg shadow-mosque/20">
            <span className="material-icons">visibility</span>
          </div>
          <h2 className="text-2xl font-heading font-black text-mosque italic">Publication <span className="not-italic">Settings</span></h2>
        </div>
        
        <div className="p-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <label className="flex items-center gap-4 p-6 rounded-3xl border border-mosque/5 bg-white/50 cursor-pointer group hover:bg-primary/5 hover:border-primary transition-all shadow-sm">
              <input type="checkbox" {...register('is_featured')} className="w-6 h-6 rounded-lg border-mosque/20 text-mosque focus:ring-primary" />
              <div className="flex flex-col">
                <span className="font-heading font-black text-mosque uppercase tracking-widest text-xs">Featured</span>
                <span className="text-[10px] text-nordic-muted font-heading italic">Main portfolio highlight</span>
              </div>
            </label>
            <label className="flex items-center gap-4 p-6 rounded-3xl border border-mosque/5 bg-white/50 cursor-pointer group hover:bg-primary/5 hover:border-primary transition-all shadow-sm">
              <input type="checkbox" {...register('is_exclusive')} className="w-6 h-6 rounded-lg border-mosque/20 text-mosque focus:ring-primary" />
              <div className="flex flex-col">
                <span className="font-heading font-black text-mosque uppercase tracking-widest text-xs">Exclusive</span>
                <span className="text-[10px] text-nordic-muted font-heading italic">LuxeEstate Signature</span>
              </div>
            </label>
            <label className="flex items-center gap-4 p-6 rounded-3xl border border-mosque/5 bg-white/50 cursor-pointer group hover:bg-primary/5 hover:border-primary transition-all shadow-sm">
              <input type="checkbox" {...register('is_new_arrival')} className="w-6 h-6 rounded-lg border-mosque/20 text-mosque focus:ring-primary" />
              <div className="flex flex-col">
                <span className="font-heading font-black text-mosque uppercase tracking-widest text-xs">New Arrival</span>
                <span className="text-[10px] text-nordic-muted font-heading italic">Fresh market listing</span>
              </div>
            </label>
          </div>

          <div className="pt-10 border-t border-mosque/5">
            <label className="block text-xs font-heading font-black text-mosque uppercase tracking-[0.2em] mb-6 ml-1">Current Status</label>
            <div className="flex flex-wrap gap-4">
              {['For Sale', 'For Rent', 'Sold', 'Off Market'].map((status) => (
                <label key={status} className="flex items-center gap-3 px-6 py-3 rounded-full border border-mosque/10 cursor-pointer hover:bg-white transition-all has-[:checked]:bg-mosque has-[:checked]:text-primary has-[:checked]:border-mosque group">
                  <input type="radio" value={status} {...register('status')} className="hidden" />
                  <span className="text-sm font-heading font-bold uppercase tracking-widest transition-all">{status}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-12">
        <Button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-20 bg-mosque text-primary font-heading font-black text-2xl rounded-full shadow-2xl shadow-mosque/30 hover:shadow-primary/20 transition-all active:scale-95 group relative overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-4 uppercase tracking-widest">
            {isLoading ? (
              <>
                <span className="animate-spin material-icons">refresh</span>
                Processing...
              </>
            ) : (
              <>
                <span className="material-icons">auto_awesome</span>
                {mode === 'create' ? 'List' : 'Update'} Masterpiece
              </>
            )}
          </span>
        </Button>
      </div>
    </form>
  )
}
