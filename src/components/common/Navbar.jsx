import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-blue-700">Company</Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/board" className={linkClass}>게시판</NavLink>
          <NavLink to="/products" className={linkClass}>제품소개</NavLink>
          <NavLink to="/inquiry" className={linkClass}>문의하기</NavLink>
          {isAdmin && <NavLink to="/admin" className={linkClass}>관리자</NavLink>}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <button onClick={handleLogout} className="text-sm text-gray-600 hover:text-red-500 transition-colors">
              로그아웃
            </button>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">로그인</Link>
              <Link to="/signup" className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors">회원가입</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setOpen(o => !o)}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-5 py-4 flex flex-col gap-4">
          <NavLink to="/board" className={linkClass} onClick={() => setOpen(false)}>게시판</NavLink>
          <NavLink to="/products" className={linkClass} onClick={() => setOpen(false)}>제품소개</NavLink>
          <NavLink to="/inquiry" className={linkClass} onClick={() => setOpen(false)}>문의하기</NavLink>
          {isAdmin && <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>관리자</NavLink>}
          <div className="border-t border-gray-100 pt-4">
            {user ? (
              <button onClick={() => { handleLogout(); setOpen(false) }} className="text-sm text-red-500">로그아웃</button>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="text-sm text-gray-600" onClick={() => setOpen(false)}>로그인</Link>
                <Link to="/signup" className="text-sm text-blue-600 font-medium" onClick={() => setOpen(false)}>회원가입</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
