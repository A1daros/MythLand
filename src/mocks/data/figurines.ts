import type { FigurineSummary } from '@/features/catalog'

export const figurines: FigurineSummary[] = [
  {
    id: 'fig-1',
    slug: 'zeus-thunderer',
    name: 'Зевс Громовержець',
    pantheon: 'greek',
    priceFrom: { amount: 1450, oldAmount: 1700 },
    image: { url: '/favicon.svg', alt: 'Зевс із блискавкою в руці' },
  },
  {
    id: 'fig-2',
    slug: 'athena',
    name: 'Афіна',
    pantheon: 'greek',
    priceFrom: { amount: 1300, oldAmount: null },
    image: { url: '/favicon.svg', alt: 'Афіна у шоломі зі списом і щитом' },
  },
  {
    id: 'fig-3',
    slug: 'odin',
    name: 'Одін',
    pantheon: 'norse',
    priceFrom: { amount: 1600, oldAmount: null },
    image: { url: '/favicon.svg', alt: 'Одін зі списом Гунгніром і двома воронами' },
  },
  {
    id: 'fig-4',
    slug: 'anubis',
    name: 'Анубіс',
    pantheon: 'egyptian',
    priceFrom: { amount: 1200, oldAmount: 1400 },
    image: { url: '/favicon.svg', alt: 'Анубіс із головою шакала' },
  },
]
