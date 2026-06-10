import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, posts: 0, products: 0, pending: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('posts').select('id', { count: 'exact', head: true }),
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('inquiries').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    ]).then(([u, p, pr, i]) => {
      setStats({ users: u.count ?? 0, posts: p.count ?? 0, products: pr.count ?? 0, pending: i.count ?? 0 })
      setLoading(false)
    })
  }, [])

  const cards = [
    { label: '전체 회원', value: stats.users, href: '/admin/users', color: 'bg-blue-50 text-blue-700' },
    { label: '게시글', value: stats.posts, href: '/board', color: 'bg-purple-50 text-purple-700' },
    { label: '제품', value: stats.products, href: '/products', color: 'bg-green-50 text-green-700' },
    { label: '미답변 문의', value: stats.pending, href: '/admin/inquiries', color: 'bg-orange-50 text-orange-700' },
  ]

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">관리자 대시보드</h1>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-28 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cards.map(c => (
            <Link key={c.label} to={c.href}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <p className="text-sm text-gray-500 mb-2">{c.label}</p>
              <p className={`text-3xl font-bold rounded-lg px-2 py-1 inline-block ${c.color}`}>{c.value}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <Link to="/admin/users" className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-900">회원 관리</p>
            <p className="text-sm text-gray-500 mt-1">회원 목록 조회 및 역할 변경</p>
          </div>
          <span className="text-gray-400">→</span>
        </Link>
        <Link to="/admin/inquiries" className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-900">문의 관리</p>
            <p className="text-sm text-gray-500 mt-1">문의 목록 조회 및 답변 상태 변경</p>
          </div>
          <span className="text-gray-400">→</span>
        </Link>
      </div>
    </Layout>
  )
}
