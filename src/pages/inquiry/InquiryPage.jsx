import { useState } from 'react'
import Layout from '../../components/common/Layout'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import { submitInquiry } from '../../hooks/useInquiries'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function InquiryPage() {
  const [form, setForm] = useState({ name: '', email: '', content: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = '이름을 입력해주세요.'
    if (!EMAIL_RE.test(form.email)) e.email = '유효한 이메일을 입력해주세요.'
    if (!form.content.trim()) e.content = '문의 내용을 입력해주세요.'
    if (form.content.length > 5000) e.content = '문의 내용은 최대 5000자까지 입력 가능합니다.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    const { error } = await submitInquiry(form)
    if (error) { setServerError(error.message) }
    else { setSuccess(true); setForm({ name: '', email: '', content: '' }) }
    setLoading(false)
  }

  const set = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }))
    setErrors(p => ({ ...p, [field]: '' }))
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">문의하기</h1>
        <p className="text-gray-500 text-sm mb-6">궁금한 사항을 남겨주시면 빠르게 답변 드리겠습니다.</p>

        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
            <div className="text-4xl mb-3">✅</div>
            <p className="text-green-700 font-medium text-lg mb-1">문의가 접수되었습니다.</p>
            <p className="text-green-600 text-sm mb-4">빠른 시일 내에 답변 드리겠습니다.</p>
            <Button variant="secondary" onClick={() => setSuccess(false)}>새 문의 작성</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
            <Input label="이름 *" value={form.name} onChange={set('name')} placeholder="홍길동" error={errors.name} />
            <Input label="이메일 *" type="email" value={form.email} onChange={set('email')} placeholder="email@example.com" error={errors.email} />
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">문의 내용 *</label>
              <textarea
                value={form.content}
                onChange={set('content')}
                placeholder="문의하실 내용을 입력해주세요. (최대 5000자)"
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none resize-y focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="flex justify-between">
                {errors.content ? <p className="text-xs text-red-500">{errors.content}</p> : <span />}
                <p className="text-xs text-gray-400">{form.content.length} / 5000</p>
              </div>
            </div>
            {serverError && <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-md">{serverError}</p>}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? '제출 중...' : '문의 제출'}
            </Button>
          </form>
        )}
      </div>
    </Layout>
  )
}
