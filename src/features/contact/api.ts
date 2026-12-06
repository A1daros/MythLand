import { apiRequest } from '@/shared/api'
import { contactResponseSchema, type ContactMessage } from './schemas'

export const sendContactMessage = (message: ContactMessage) =>
  apiRequest('/contact', contactResponseSchema, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })
