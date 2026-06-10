import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Spinner from '../../components/common/Spinner'
import { fetchPost, createPost, updatePost } from '../../hooks/usePosts'
import { useAuth } from '../../hooks/useAuth'

export default function BoardWritePage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { user } = useAuth()
  const [form, setForm] = useState({ title: '', content: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(isEdit)

  useEffect(() => {
    if (!isEdit) return
    fetchPost(id).then(({ data, error }) => {
      if (error || !data) { navigate('/board'); return }
      if (data.user_id !== user?.id) { navigate('/board'); return }
      setForm({ title: data.title, content: data.content ?? '' })
      setFetching(false)
    })
  }, [id, isEdit, navigate, user])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = '제목을 입력해주세요.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    const { error } = isEdit
      ? await updatePost(id, form)
      : await createPost({ ...form, userId: user.id })

    if (error) { setServerError(error.message); setLoading(false) }
    else navigate(isEdit ? `/board/${id}` : '/board')
  }

  if (fetching) return <Layout><Spinner /></Layout>

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? '게시글 수정' : '게시글 작성'}</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
          <Input
            label="제목"
            value={form.title}
            onChange={e => { setForm(p => ({ ...p, title: e.target.value })); setErrors(p => ({ ...p, title: '' })) }}
            placeholder="제목을 입력하세요"
            error={errors.title}
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">내용</label>
            <textarea
              value={form.content}
              onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
              placeholder="내용을 입력하세요"
              rows={12}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none resize-y focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          {serverError && <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-md">{serverError}</p>}
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="secondary" onClick={() => navigate(isEdit ? `/board/${id}` : '/board')}>취소</Button>
            <Button type="submit" disabled={loading}>{loading ? '저장 중...' : isEdit ? '수정 완료' : '작성 완료'}</Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
