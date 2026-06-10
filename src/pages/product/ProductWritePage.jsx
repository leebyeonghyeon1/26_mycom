import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Spinner from '../../components/common/Spinner'
import { fetchProduct, createProduct, updateProduct } from '../../hooks/useProducts'

export default function ProductWritePage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', description: '', detail: '', image_url: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(isEdit)

  useEffect(() => {
    if (!isEdit) return
    fetchProduct(id).then(({ data, error }) => {
      if (error || !data) { navigate('/products'); return }
      setForm({ name: data.name, description: data.description ?? '', detail: data.detail ?? '', image_url: data.image_url ?? '' })
      setFetching(false)
    })
  }, [id, isEdit, navigate])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = '제품명을 입력해주세요.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    const payload = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      detail: form.detail.trim() || null,
      image_url: form.image_url.trim() || null,
    }
    const { error } = isEdit ? await updateProduct(id, payload) : await createProduct(payload)
    if (error) { setServerError(error.message); setLoading(false) }
    else navigate('/products')
  }

  const set = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }))
    setErrors(p => ({ ...p, [field]: '' }))
  }

  if (fetching) return <Layout><Spinner /></Layout>

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? '제품 수정' : '제품 추가'}</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
          <Input label="제품명 *" value={form.name} onChange={set('name')} placeholder="제품명" error={errors.name} />
          <Input label="이미지 URL" value={form.image_url} onChange={set('image_url')} placeholder="https://..." />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">간단 설명</label>
            <textarea value={form.description} onChange={set('description')} placeholder="카드에 표시될 짧은 설명" rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none resize-y focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">상세 설명</label>
            <textarea value={form.detail} onChange={set('detail')} placeholder="상세 페이지에 표시될 내용" rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none resize-y focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          {serverError && <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-md">{serverError}</p>}
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="secondary" onClick={() => navigate('/products')}>취소</Button>
            <Button type="submit" disabled={loading}>{loading ? '저장 중...' : isEdit ? '수정 완료' : '추가 완료'}</Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
