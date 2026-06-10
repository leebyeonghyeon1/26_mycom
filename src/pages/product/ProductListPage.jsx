import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import Spinner from '../../components/common/Spinner'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { useProducts, deleteProduct } from '../../hooks/useProducts'
import { useAuth } from '../../hooks/useAuth'

export default function ProductListPage() {
  const { isAdmin } = useAuth()
  const { products, loading, error, reload } = useProducts()
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    setDeleting(true)
    const { error } = await deleteProduct(deleteTarget)
    if (!error) { reload(); setDeleteTarget(null) }
    setDeleting(false)
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">제품소개</h1>
        {isAdmin && <Button onClick={() => navigate('/products/write')}>제품 추가</Button>}
      </div>

      {loading ? <Spinner /> : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-gray-400">등록된 제품이 없습니다.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <Link to={`/products/${p.id}`}>
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  {p.image_url
                    ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">📦</div>
                  }
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 truncate">{p.name}</h3>
                  {p.description && <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>}
                </div>
              </Link>
              {isAdmin && (
                <div className="px-4 pb-4 flex gap-2">
                  <Button variant="secondary" className="flex-1 text-xs py-1" onClick={() => navigate(`/products/${p.id}/edit`)}>수정</Button>
                  <Button variant="danger" className="flex-1 text-xs py-1" onClick={() => setDeleteTarget(p.id)}>삭제</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {deleteTarget && (
        <Modal
          title="제품 삭제"
          message="삭제된 제품은 복구할 수 없습니다. 삭제하시겠습니까?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </Layout>
  )
}
