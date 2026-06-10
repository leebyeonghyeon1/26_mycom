import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import Spinner from '../../components/common/Spinner'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { fetchProduct, deleteProduct } from '../../hooks/useProducts'
import { useAuth } from '../../hooks/useAuth'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchProduct(id).then(({ data, error }) => {
      if (error) setError('제품을 찾을 수 없습니다.')
      else setProduct(data)
      setLoading(false)
    })
  }, [id])

  const handleDelete = async () => {
    setDeleting(true)
    const { error } = await deleteProduct(id)
    if (error) { setError(error.message); setDeleting(false) }
    else navigate('/products')
  }

  return (
    <Layout>
      {loading ? <Spinner /> : error ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">{error}</p>
          <Link to="/products"><Button variant="secondary">목록으로</Button></Link>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} className="w-full max-h-80 object-cover" />
            ) : (
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-6xl">📦</div>
            )}
            <div className="p-6 md:p-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h1>
              {product.description && (
                <p className="text-gray-600 text-base mb-6 pb-6 border-b border-gray-100">{product.description}</p>
              )}
              {product.detail && (
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{product.detail}</div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <Link to="/products"><Button variant="secondary">목록</Button></Link>
            {isAdmin && (
              <div className="flex gap-2">
                <Link to={`/products/${id}/edit`}><Button variant="secondary">수정</Button></Link>
                <Button variant="danger" onClick={() => setShowModal(true)}>삭제</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {showModal && (
        <Modal
          title="제품 삭제"
          message="삭제된 제품은 복구할 수 없습니다. 삭제하시겠습니까?"
          onConfirm={handleDelete}
          onCancel={() => setShowModal(false)}
          loading={deleting}
        />
      )}
    </Layout>
  )
}
