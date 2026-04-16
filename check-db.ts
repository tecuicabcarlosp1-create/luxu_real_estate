import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
import { createClient } from '@supabase/supabase-js'

console.log('ENV KEYS:', Object.keys(process.env).filter(k => k.startsWith('NEXT_PUBLIC')))

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function check() {
  console.log('Checking connection to:', supabaseUrl)
  const { data, error, count } = await supabase
    .from('properties')
    .select('*', { count: 'exact' })
  
  if (error) {
    console.error('ERROR:', error)
  } else {
    console.log('SUCCESS: Found', data.length, 'properties')
    console.log('COUNT:', count)
    if (data.length > 0) {
      console.log('FIRST PROPERTY TITLE:', data[0].title)
    }
  }
}

check()
