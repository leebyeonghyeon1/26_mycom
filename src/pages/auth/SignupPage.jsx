import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', confirm: '', nickname: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!EMAIL_RE.test(form.email)) next.email = '유효한 이메일을 입력해주세요.'
    if (form.password.length < 8) next.password = '비밀번호는 최소 8자 이상이어야 합니다.'
    if (form.password !== form.confirm) next.confirm = '비밀번호가 일치하지 않습니다.'
    if (!form.nickname.trim()) next.nickname = '닉네임을 입력해주세요.'
    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { nickname: form.nickname.trim() } },
    })

    if (error) {
      setServerError(error.message)
      setLoading(false)
      return
    }

    navigate('/login')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">회원가입</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="이메일"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@example.com"
            error={errors.email}
            required
          />
          <Input
            label="닉네임"
            type="text"
            name="nickname"
            value={form.nickname}
            onChange={handleChange}
            placeholder="닉네임"
            error={errors.nickname}
            required
          />
          <Input
            label="비밀번호"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="8자 이상"
            error={errors.password}
            required
          />
          <Input
            label="비밀번호 확인"
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            placeholder="비밀번호 재입력"
            error={errors.confirm}
            required
          />

          {serverError && (
            <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-md">{serverError}</p>
          )}

          <Button type="submit" disabled={loading} className="w-full mt-2">
            {loading ? '가입 중...' : '회원가입'}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          이미 계정이 있으신가요?{' '}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            로그인
          </Link>
        </p>
      </div>
    </div>
  )
}
