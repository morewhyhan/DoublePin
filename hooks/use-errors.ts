/**
 * 错误管理 Hooks
 * 遵循开发规范：使用 RPC
 */

import { client } from '@/lib/api-client'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export function useErrorStats() {
  return useQuery({
    queryKey: ['errors', 'stats'],
    queryFn: async () => {
      const res = await (client as any).api.errors.stats.$get()
      return (await res.json()).data
    },
  })
}

export function useWeaknessAnalysis() {
  return useQuery({
    queryKey: ['errors', 'weakness'],
    queryFn: async () => {
      const res = await (client as any).api.errors.weakness.$get()
      return (await res.json()).data
    },
  })
}

export function useRecordError() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: any) => {
      const res = await (client as any).api.errors.record.$post({
        json: data,
      })
      return (await res.json()).data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['errors'] })
    },
  })
}

export function useClearErrors() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      const res = await (client as any).api.errors.clear.$delete()
      return (await res.json()).data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['errors'] })
      toast.success('错误历史已清除')
    },
    onError: (error: Error) => {
      toast.error('清除失败：' + error.message)
    },
  })
}
