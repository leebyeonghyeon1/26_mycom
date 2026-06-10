import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const PAGE_SIZE = 10

export function usePosts(page = 1) {
  const [posts, setPosts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const from = (page - 1) * PAGE_SIZE
    const to = from + PAGE_SIZE - 1

    setLoading(true)
    supabase
      .from('posts')
      .select('id, title, created_at, profiles(nickname)', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to)
      .then(({ data, count, error }) => {
        if (error) setError(error.message)
        else { setPosts(data ?? []); setTotal(count ?? 0) }
        setLoading(false)
      })
  }, [page])

  return { posts, total, pageSize: PAGE_SIZE, loading, error }
}

export async function fetchPost(id) {
  const { data, error } = await supabase
    .from('posts')
    .select('*, profiles(nickname)')
    .eq('id', id)
    .single()
  return { data, error }
}

export async function createPost({ title, content, userId }) {
  const { data, error } = await supabase
    .from('posts')
    .insert({ title, content, user_id: userId })
    .select()
    .single()
  return { data, error }
}

export async function updatePost(id, { title, content }) {
  const { data, error } = await supabase
    .from('posts')
    .update({ title, content, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

export async function deletePost(id) {
  const { error } = await supabase.from('posts').delete().eq('id', id)
  return { error }
}
