import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

const CITIES = ['Seattle', 'Miami', 'Chicago', 'Palo Alto', 'Beverly Hills', 'Vancouver', 'Portland', 'Bend', 'Austin']
const TYPES = ['House', 'Apartment', 'Villa', 'Penthouse']
const AMENITIES = ['Smart Home System', 'Swimming Pool', 'Central Heating & Cooling', 'EV Charging', 'Private Gym', 'Wine Cellar', 'Ocean View', 'Gourmet Kitchen', 'Spa Bathroom', 'Home Theater']

const VALID_IMAGE_IDS = [
  '1600585154340-be6199f7d009',
  '1600596542815-ffad4c1539a9',
  '1600607687940-4e524cb35a3a',
  '1600566753376-12c8ab7fb75b',
  '1600585154542-6331f93910b6',
  '1600047500192-f040d720f402'
];

const generateSlug = (title: string) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

const generateRandomImages = (count: number) => {
  const images = []
  for (let i = 0; i < count; i++) {
    const id = VALID_IMAGE_IDS[Math.floor(Math.random() * VALID_IMAGE_IDS.length)];
    images.push(`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`)
  }
  return images
}

async function seed() {
  console.log('Attempting to seed properties with ANON_KEY...')
  
  const properties = []
  
  for (let i = 0; i < 12; i++) {
    const city = CITIES[i % CITIES.length]
    const type = TYPES[i % TYPES.length]
    const id = i + 1
    const title = `Luxe ${type} ${id} in ${city}`
    const price = 500000 + Math.floor(Math.random() * 2000000)
    
    const properties_row = {
      title,
      description: `Luxury ${type} in ${city}.`,
      price,
      address: `${Math.floor(Math.random() * 900) + 100} ${city} Blvd, ${city}, USA`,
      beds: 3,
      baths: 2,
      sqft: 2000,
      images: generateRandomImages(3),
      amenities: ['Pool', 'Gym'],
      geolocation: { lat: 37.7749, lng: -122.4194 },
      type,
      status: 'For Sale',
      is_featured: true,
      slug: generateSlug(title + '-' + Math.random().toString(36).substring(7))
    }
    properties.push(properties_row)
  }

  const { data, error } = await supabase.from('properties').insert(properties)
  
  if (error) {
    console.error('Error seeding properties (expected if RLS is strict):', error)
    console.log('\n--- IMPORTANT ---')
    console.log('The ANON_KEY does not have permission to INSERT into the "properties" table.')
    console.log('Please go to the Supabase Dashboard SQL Editor and run the content of "supabase/seed.sql".')
  } else {
    console.log('Successfully seeded properties!')
  }
}

seed()
