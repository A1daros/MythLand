import { zodResolver } from '@hookform/resolvers/zod'
import { useId } from 'react'
import { useForm } from 'react-hook-form'
import {
  contactMessageSchema,
  useSendContactMessage,
  type ContactMessage,
} from '@/features/contact'
import { Button } from '@/shared/ui/Button'
import styles from './ContactForm.module.scss'

export const ContactForm = () => {
  const id = useId()
  const { mutate, isPending, isSuccess, isError, reset: resetMutation } = useSendContactMessage()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactMessage>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: { name: '', email: '', message: '' },
  })

  const onSubmit = (values: ContactMessage) => {
    mutate(values, { onSuccess: () => reset() })
  }

  const fieldIds = {
    name: `${id}-name`,
    email: `${id}-email`,
    message: `${id}-message`,
  }
  const errorId = (field: keyof ContactMessage) => `${fieldIds[field]}-error`

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => isSuccess && resetMutation()}
    >
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={fieldIds.name} className={styles.label}>
            Ім’я
          </label>
          <input
            id={fieldIds.name}
            type="text"
            autoComplete="name"
            placeholder="Як до вас звертатися"
            className={styles.input}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId('name') : undefined}
            {...register('name')}
          />
          {errors.name && (
            <p id={errorId('name')} className={styles.error}>
              {errors.name.message}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <label htmlFor={fieldIds.email} className={styles.label}>
            Email
          </label>
          <input
            id={fieldIds.email}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={styles.input}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId('email') : undefined}
            {...register('email')}
          />
          {errors.email && (
            <p id={errorId('email')} className={styles.error}>
              {errors.email.message}
            </p>
          )}
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor={fieldIds.message} className={styles.label}>
          Повідомлення
        </label>
        <textarea
          id={fieldIds.message}
          rows={6}
          placeholder="Розкажіть, чим ми можемо допомогти"
          className={styles.input}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId('message') : undefined}
          {...register('message')}
        />
        {errors.message && (
          <p id={errorId('message')} className={styles.error}>
            {errors.message.message}
          </p>
        )}
      </div>
      <div className={styles.footer}>
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? 'Надсилаємо…' : 'Надіслати'}
        </Button>
        <div aria-live="polite">
          {isSuccess && (
            <p className={styles.success}>Дякуємо! Повідомлення надіслано, ми скоро відповімо.</p>
          )}
        </div>
        {isError && (
          <p role="alert" className={styles.error}>
            Не вдалося надіслати повідомлення. Спробуйте ще раз.
          </p>
        )}
      </div>
    </form>
  )
}
