import { Logo } from './logo'
import { AccountActions } from './account-actions'

const links = [
  { href: '#how', label: 'How It Works' },
  { href: '#ideas', label: 'Gift Ideas' },
  { href: '#about', label: 'About' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-border bg-background/90 px-[6vw] backdrop-blur-md">
      <Logo />
      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="text-sm text-secondary-foreground hover:text-primary">
            {link.label}
          </a>
        ))}
      </nav>
      <AccountActions />
    </header>
  )
}
