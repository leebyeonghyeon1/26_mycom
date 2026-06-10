import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import Spinner from '../../components/common/Spinner'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { fetchPost, deletePost } from '../../hooks/usePosts'
import { useAuth } from '../../hooks/useAuth'

const fmt = (d) => new Date(d).toLocaleString('ko-KR')

export default function BoardDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAdmin } = useAuth()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchPost(id).then(({ data, error }) => {
      if (error) setError('게시글을 찾을 수 없습니다.')
      else setPost(data)
      setLoading(false)
    })
  }, [id])

  const handleDelete = async () => {
    setDeleting(true)
    const { error } = await deletePost(id)
    if (error) { setError(error.message); setDeleting(false) }
    else navigate('/board')
  }

  const canEdit = user && post && user.id === post.user_id
  const canDelete = canEdit || isAdmin

  return (
    <Layout>
      {loading ? <Spinner /> : error ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">{error}</p>
          <Link to="/board"><Button variant="secondary">목록으로</Button></Link>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h1>
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">
              <span>{post.profiles?.nickname ?? '알 수 없음'}</span>
              <span>·</span>
              <span>{fmt(post.created_at)}</span>
            </div>
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap min-h-[120px]">
              {post.content || <span className="text-gray-400">내용 없음</span>}
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <Link to="/board"><Button variant="secondary">목록</Button></Link>
            <div className="flex gap-2">
              {canEdit && (
                <Link to={`/board/${id}/edit`}><Button variant="secondary">수정</Button></Link>
              )}
              {canDelete && (
                <Button variant="danger" onClick={() => setShowModal(true)}>삭제</Button>
              )}
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <Modal
          title="게시글 삭제"
          message="삭제된 게시글은 복구할 수 없습니다. 삭제하시겠습니까?"
          onConfirm={handleDelete}
          onCancel={() => setShowModal(false)}
          loading={deleting}
        />
      )}
    </Layout>
  )
}
