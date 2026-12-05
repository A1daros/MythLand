import { useQuery } from '@tanstack/react-query'
import { getFigurines } from '../api'

export const catalogKeys = {
  all: ['catalog'] as const,
  figurines: () => [...catalogKeys.all, 'figurines'] as const,
}

export const useFigurines = () =>
  useQuery({
    queryKey: catalogKeys.figurines(),
    queryFn: getFigurines,
  })
