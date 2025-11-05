'use client'

import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

export default function TestSupabase() {
  const [status, setStatus] = useState('Connecting...')

  useEffect(() => {
    const testConnection = async () => {
      try {
        const { data, error } = await supabase
          .from('pilots')
          .select('count')
          
        if (error) throw error
        setStatus('✅ Connected to Supabase!')
      } catch (error) {
        setStatus('❌ Connection failed: ' + (error as Error).message)
      }
    }
    
    testConnection()
  }, [])

  return <div className="p-8 text-white">{status}</div>
}

