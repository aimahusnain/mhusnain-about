import { contactItems } from '@/lib/portfolio-data'

export function ContactPanel() {
  return (
    <ul className="flex w-full flex-col divide-y divide-border border border-border bg-card font-mono text-xs">
      {contactItems.map(({ label, href, external, icon: Icon }) => (
        <li key={label} className="flex min-w-0 items-center gap-3 px-4 py-3">
          <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
          {href ? (
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="truncate underline-offset-4 hover:text-primary hover:underline focus-visible:text-primary"
            >
              {label}
            </a>
          ) : (
            <span className="truncate">{label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
