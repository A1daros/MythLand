import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'
import styles from './Container.module.scss'

export const Container = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => (
  <div className={clsx(styles.container, className)} {...props} />
)
