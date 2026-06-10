import Button from './Button'

export default function Modal({ title, message, onConfirm, onCancel, loading }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm mx-4 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">{title}</h2>
        <p className="text-sm text-gray-600 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={onCancel} disabled={loading}>취소</Button>
          <Button variant="danger" onClick={onConfirm} disabled={loading}>
            {loading ? '처리 중...' : '확인'}
          </Button>
        </div>
      </div>
    </div>
  )
}
