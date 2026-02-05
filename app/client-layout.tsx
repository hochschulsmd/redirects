'use client'

import { Page, Layout } from '@vercel/examples-ui'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
      <Page>{children}</Page>
  )
}
