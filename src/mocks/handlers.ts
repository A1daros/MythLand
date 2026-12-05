import { http, HttpResponse } from 'msw'
import type { FigurineList } from '@/features/catalog'
import { apiUrl } from '@/shared/api'
import { figurines } from './data/figurines'

export const handlers = [
  http.get(apiUrl('/figurines'), () => HttpResponse.json<FigurineList>({ items: figurines })),
]
