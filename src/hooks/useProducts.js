import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setProducts(data ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  return { products, loading, error, reload: load }
}

export async function fetchProduct(id) {
  const { data, error } = await supabase.from('products').select('*').eq('id', id).single()
  return { data, error }
}

export async function createProduct(form) {
  const { data, error } = await supabase.from('products').insert(form).select().single()
  return { data, error }
}

export async function updateProduct(id, form) {
  const { data, error } = await supabase
    .from('products')
    .update({ ...form, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

export async function deleteProduct(id) {
  const { error } = await supabase.from('products').delete().eq('id', id)
  return { error }
}
