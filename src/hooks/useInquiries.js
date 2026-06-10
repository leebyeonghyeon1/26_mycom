import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setInquiries(data ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  return { inquiries, loading, error, reload: load }
}

export async function submitInquiry({ name, email, content }) {
  const { error } = await supabase.from('inquiries').insert({ name, email, content })
  return { error }
}

export async function updateInquiryStatus(id, status) {
  const { error } = await supabase.from('inquiries').update({ status }).eq('id', id)
  return { error }
}
