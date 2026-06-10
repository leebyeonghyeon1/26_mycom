import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../../components/common/Layout'
import Spinner from '../../components/common/Spinner'
import Button from '../../components/common/Button'
import { usePosts } from '../../hooks/usePosts'
import { useAuth } from '../../hooks/useAuth'

const fmt = (d) => new Date(d).toLocaleDateString('ko-KR')

export default function BoardListPage() {
  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const { posts, total, pageSize, loading, error } = usePosts(page)
  const totalPages = Math.ceil(total / pageSize)

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">게시판</h1>
        {user && (
          <Link to="/board/write">
            <Button>글쓰기</Button>
          </Link>
        )}
      </div>

      {loading ? <Spinner /> : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 text-gray-400">등록된 게시글이 없습니다.</div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">제목</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600 w-28 hidden sm:table-cell">작성자</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600 w-28 hidden sm:table-cell">날짜</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {posts.map(post => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link to={`/board/${post.id}`} className="text-gray-900 hover:text-blue-600 font-medium">
                        {post.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{post.profiles?.nickname ?? '-'}</td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{fmt(post.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-md text-sm font-medium transition-colors ${
                    p === page ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </Layout>
  )
}
