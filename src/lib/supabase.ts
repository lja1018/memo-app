import { createClient } from '@supabase/supabase-js'
import { Memo } from '@/types/memo'
import { Database, Tables } from '@/types/database'

// Supabase 설정
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://aghjeigzxocwgnmnmtre.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFnaGplaWd6eG9jd2dubW5tdHJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NzM4MjgsImV4cCI6MjA3MDU0OTgyOH0.8hXBUTV9ISGiWWLbuBjOzmdaGH8BM4ItbXQKL_LLRbs'

// Supabase 클라이언트 생성
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// 데이터베이스 테이블 타입 정의 (생성된 타입 사용)
export type DatabaseMemo = Tables<'memos'>

// 데이터베이스 응답을 클라이언트 메모 타입으로 변환
export const mapDatabaseMemoToMemo = (dbMemo: DatabaseMemo): Memo => ({
  id: dbMemo.id,
  title: dbMemo.title,
  content: dbMemo.content,
  category: dbMemo.category,
  tags: dbMemo.tags || [],
  createdAt: dbMemo.created_at || '',
  updatedAt: dbMemo.updated_at || '',
})

// 클라이언트 메모 타입을 데이터베이스 삽입 형식으로 변환
export const mapMemoToInsert = (memo: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'>) => ({
  title: memo.title,
  content: memo.content,
  category: memo.category,
  tags: memo.tags,
})

// 클라이언트 메모 타입을 데이터베이스 업데이트 형식으로 변환
export const mapMemoToUpdate = (memo: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'>) => ({
  title: memo.title,
  content: memo.content,
  category: memo.category,
  tags: memo.tags,
})