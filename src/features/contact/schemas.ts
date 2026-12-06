import { z } from 'zod'

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, 'Вкажіть ім’я (щонайменше 2 символи)'),
  email: z.email('Вкажіть коректний email'),
  message: z.string().trim().min(10, 'Напишіть повідомлення (щонайменше 10 символів)'),
})

export const contactResponseSchema = z.object({
  id: z.string(),
})

export type ContactMessage = z.infer<typeof contactMessageSchema>
export type ContactResponse = z.infer<typeof contactResponseSchema>
