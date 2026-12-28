'use client'

import { PageContext } from '@/types/page-contexts'
import { createContext, useState, useContext } from 'react'

type PageContextType = {
  page: PageContext
  setPage: (page: PageContext) => void
}

const Ctx = createContext<PageContextType | null>(null)

export function PageProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState(PageContext.home)
  return <Ctx.Provider value={{ page, setPage }}>{children}</Ctx.Provider>
}

export const usePage = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('usePage must be used within PageProvider')
  return ctx
}