import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'
import { Container } from '@/shared/ui/Container'
import styles from './PageContent.module.scss'

export const PageContent = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => (
  <Container className={clsx(styles.page, className)} {...props} />
)
