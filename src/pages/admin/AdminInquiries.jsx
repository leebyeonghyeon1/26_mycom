import { useState } from 'react'
import Layout from '../../components/common/Layout'
import Spinner from '../../components/common/Spinner'
import Button from '../../components/common/Button'
import { useInquiries, updateInquiryStatus } from '../../hooks/useInquiries'

const fmt = (d) => new Date(d).toLocaleDateString('ko-KR')

export default function AdminInquiries() {
  const { inquiries, loading, error, reload } = useInquiries()
  const [updating, setUpdating] = useState(null)
  const [expanded, setExpanded] = useState(null)

  const toggleStatus = async (inq) => {
    const next = inq.status === 'pending' ? 'answered' : 'pending'
    setUpdating(inq.id)
    await updateInquiryStatus(inq.id, next)
    reload()
    setUpdating(null)
  }

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">문의 관리</h1>
      {loading ? <Spinner /> : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : inquiries.length === 0 ? (
        <div className="text-center py-20 text-gray-400">접수된 문의가 없습니다.</div>
      ) : (
        <div className="flex flex-col gap-3">
          {inquiries.map(inq => (
            <div key={inq.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div
                className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-50"
                onClick={() => setExpanded(expanded === inq.id ? null : inq.id)}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    inq.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {inq.status === 'pending' ? '미답변' : '답변완료'}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">{inq.name}</p>
                    <p className="text-xs text-gray-500 truncate">{inq.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-3">
                  <span className="text-xs text-gray-400 hidden sm:block">{fmt(inq.created_at)}</span>
                  <span className="text-gray-400">{expanded === inq.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expanded === inq.id && (
                <div className="px-5 pb-5 border-t border-gray-100">
                  <p className="text-sm text-gray-700 whitespace-pre-wrap mt-4 mb-4">{inq.content}</p>
                  <Button
                    variant={inq.status === 'pending' ? 'primary' : 'secondary'}
                    className="text-xs"
                    disabled={updating === inq.id}
                    onClick={() => toggleStatus(inq)}
                  >
                    {updating === inq.id ? '처리 중...' : inq.status === 'pending' ? '답변 완료로 변경' : '미답변으로 변경'}
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}
