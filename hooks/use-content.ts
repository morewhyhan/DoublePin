/**
 * 内容管理 Hooks
 * 使用 React Query 进行数据获取和缓存
 * 遵循开发规范：使用 RPC 和类型推导
 */

import { client } from '@/lib/api-client'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ShuangpinScheme } from '@/lib/practice/types'

// ========== 文章相关 ==========

export function useArticles() {
  return useQuery({
    queryKey: ['articles'],
    queryFn: async () => {
      const res = await (client as any).api.content.articles.$get()
      return (await res.json()).data
    },
    staleTime: 1000 * 60 * 5,
  })
}

export function useArticle(id: string) {
  return useQuery({
    queryKey: ['articles', id],
    queryFn: async () => {
      const res = await (client as any).api.content.articles[':id'].$get({
        param: { id },
      })
      return (await res.json()).data
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  })
}

// ========== 双拼方案相关 ==========

export function useShuangpinSchemes() {
  return useQuery({
    queryKey: ['schemes'],
    queryFn: async () => {
      const res = await (client as any).api.content.schemes.$get()
      return (await res.json()).data
    },
    staleTime: 1000 * 60 * 30,
  })
}

export function useShuangpinScheme(id: string) {
  return useQuery({
    queryKey: ['schemes', id],
    queryFn: async () => {
      const res = await (client as any).api.content.schemes[':id'].$get({
        param: { id },
      })
      return (await res.json()).data
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 30,
  })
}

export function useDefaultScheme() {
  return useQuery({
    queryKey: ['schemes', 'default'],
    queryFn: async () => {
      const res = await (client as any).api.content.schemes.default.$get()
      return (await res.json()).data
    },
    staleTime: 1000 * 60 * 30,
  })
}

// ========== 当前方案管理 ==========

const CURRENT_SCHEME_KEY = 'shuangpin_current_scheme'

export function getCurrentSchemeId(): string {
  if (typeof window === 'undefined') return 'xiaohe'
  try {
    return localStorage.getItem(CURRENT_SCHEME_KEY) || 'xiaohe'
  } catch {
    return 'xiaohe'
  }
}

export function setCurrentSchemeId(id: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(CURRENT_SCHEME_KEY, id)
  } catch (e) {
    console.error('Failed to save current scheme:', e)
  }
}

export function useCurrentScheme() {
  const queryClient = useQueryClient()
  const { data: schemes } = useShuangpinSchemes()

  const setCurrentId = useMutation({
    mutationFn: async (id: string) => {
      setCurrentSchemeId(id)
      return id
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-scheme'] })
    },
  })

  const currentId = getCurrentSchemeId()
  const currentScheme = schemes?.find((s: ShuangpinScheme) => s.schemeId === currentId)

  return {
    currentId,
    currentScheme,
    setCurrentId: setCurrentId.mutate,
    schemes,
  }
}
