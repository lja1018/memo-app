'use client'

import { useEffect } from 'react'
import MDEditor from '@uiw/react-md-editor'
import { Memo, MEMO_CATEGORIES } from '@/types/memo'

interface MemoViewerProps {
  isOpen: boolean
  memo: Memo | null
  onClose: () => void
  onEdit: (memo: Memo) => void
  onDelete: (id: string) => void
}

export default function MemoViewer({
  isOpen,
  memo,
  onClose,
  onEdit,
  onDelete,
}: MemoViewerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !memo) return null

  const formatDateTime = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={e => {
        if (e.currentTarget === e.target) onClose()
      }}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* 헤더 */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-semibold text-gray-900 break-words">{memo.title}</h2>
              <div className="mt-2 flex items-center gap-3 text-sm text-gray-600">
                <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                  {MEMO_CATEGORIES[memo.category as keyof typeof MEMO_CATEGORIES] || memo.category}
                </span>
                <span>수정: {formatDateTime(memo.updatedAt)}</span>
                <span className="text-gray-400">|</span>
                <span>생성: {formatDateTime(memo.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-4 shrink-0">
              <button
                onClick={() => onEdit(memo)}
                className="px-3 py-2 text-gray-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                title="편집"
              >
                편집
              </button>
              <button
                onClick={() => {
                  if (window.confirm('정말로 이 메모를 삭제하시겠습니까?')) {
                    onDelete(memo.id)
                    onClose()
                  }
                }}
                className="px-3 py-2 text-gray-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="삭제"
              >
                삭제
              </button>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="닫기"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* 본문 */}
          <div className="prose prose-gray max-w-none">
            <MDEditor.Markdown
              source={memo.content}
              style={{ 
                whiteSpace: 'pre-wrap',
                backgroundColor: 'transparent',
                fontFamily: 'inherit',
                padding: '0',
              }}
              data-color-mode="light"
            />
          </div>

          {/* 태그 */}
          {memo.tags.length > 0 && (
            <div className="mt-6 flex gap-2 flex-wrap">
              {memo.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-md">#{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

