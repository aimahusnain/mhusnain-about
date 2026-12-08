import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

const toneClasses = {
  dark: 'bg-background text-foreground',
  light: 'bg-primary text-primary-foreground',
} as const

type ArrowButtonProps = {
  href: string
  children: ReactNode
  tone?: keyof typeof toneClasses
  className?: string
}

export function ArrowButton({ href, children, tone = 'dark', className }: ArrowButtonProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-stretch font-display text-lg uppercase tracking-wide ${toneClasses[tone]} ${className ?? ''}`}
    >
      <span className="flex items-center px-5 py-3">{children}</span>
      <span aria-hidden="true" className="flex items-center border-l border-current/20 px-4">
        <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}
