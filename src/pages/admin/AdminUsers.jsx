import { useEffect, useState } from 'react'
import Layout from '../../components/common/Layout'
import Spinner from '../../components/common/Spinner'
import Button from '../../components/common/Button'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'

const fmt = (d) => new Date(d).toLocaleDateString('ko-KR')

export default function AdminUsers() {
  const { user: me } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(null)

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setUsers(data ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const toggleRole = async (u) => {
    if (u.id === me?.id) return
    const newRole = u.role === 'admin' ? 'user' : 'admin'
    setUpdating(u.id)
    const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', u.id)
    if (!error) setUsers(prev => prev.map(p => p.id === u.id ? { ...p, role: newRole } : p))
    else setError(error.message)
    setUpdating(null)
  }

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">회원 관리</h1>
      {loading ? <Spinner /> : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600">닉네임</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden md:table-cell">가입일</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">역할</th>
                <th className="px-4 py-3 font-medium text-gray-600 w-24">변경</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    {u.nickname}
                    {u.id === me?.id && <span className="ml-2 text-xs text-blue-500">(나)</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{fmt(u.created_at)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      u.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {u.role === 'admin' ? '관리자' : '일반'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {u.id !== me?.id && (
                      <Button
                        variant="ghost"
                        className="text-xs px-2 py-1"
                        disabled={updating === u.id}
                        onClick={() => toggleRole(u)}
                      >
                        {updating === u.id ? '...' : u.role === 'admin' ? '→ 일반' : '→ 관리자'}
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}
