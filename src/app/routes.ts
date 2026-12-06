import type { RouteObject } from 'react-router'
import { Loader } from '@/shared/ui/Loader'
import { RootLayout } from './RootLayout'
import { RouteError } from './RouteError'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    HydrateFallback: Loader,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('@/modules/home')).HomePage }),
          },
          {
            path: 'figurines',
            lazy: async () => ({ Component: (await import('@/modules/catalog')).CatalogPage }),
          },
          {
            path: 'figurines/:slug',
            lazy: async () => ({ Component: (await import('@/modules/figurine')).FigurinePage }),
          },
          {
            path: 'lore',
            lazy: async () => ({ Component: (await import('@/modules/lore')).LorePage }),
          },
          {
            path: 'lore/:pantheon',
            lazy: async () => ({ Component: (await import('@/modules/pantheon')).PantheonPage }),
          },
          {
            path: 'lore/:pantheon/:slug',
            lazy: async () => ({
              Component: (await import('@/modules/character')).CharacterPage,
            }),
          },
          {
            path: 'favorites',
            lazy: async () => ({ Component: (await import('@/modules/favorites')).FavoritesPage }),
          },
          {
            path: 'cart',
            lazy: async () => ({ Component: (await import('@/modules/cart')).CartPage }),
          },
          {
            path: 'checkout',
            lazy: async () => ({ Component: (await import('@/modules/checkout')).CheckoutPage }),
          },
          {
            path: '*',
            lazy: async () => ({ Component: (await import('@/modules/not-found')).NotFoundPage }),
          },
        ],
      },
    ],
  },
]
