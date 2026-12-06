import { http, HttpResponse } from 'msw'
import type { FigurineList } from '@/features/catalog'
import type { ContactResponse } from '@/features/contact'
import { apiUrl } from '@/shared/api'
import { figurines } from './data/figurines'

export const handlers = [
  http.get(apiUrl('/figurines'), () => HttpResponse.json<FigurineList>({ items: figurines })),
  http.post(apiUrl('/contact'), () =>
    HttpResponse.json<ContactResponse>({ id: crypto.randomUUID() }, { status: 201 }),
  ),
]
