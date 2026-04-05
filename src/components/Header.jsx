import { meta } from '../data/resume'
const NAV = [
  { label: 'About',       href: '#about' },
  { label: 'Experience',  href: '#experience' },
  { label: 'Skills',      href: '#skills' },
  { label: 'Education',   href: '#education' },
  { label: 'Contact',     href: '#contact' },
]

export default function Header() {
  return (
    <header className="flex flex-wrap items-baseline justify-between mb-16 md:mb-20">
      <a
        href="about"
        className="font-garamond text-[2rem] font-medium text-heading mb-1"
      >
        Manasa Akula
      </a>
       {/* <p className="font-garamond italic text-muted text-[1.05rem] mb-6">
            {meta.title}
        </p> */}

      <nav className="flex flex-wrap gap-x-6 gap-y-1 mt-1 md:mt-0">
        {NAV.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="font-garamond text-[0.95rem] text-accent hover:text-normal transition-colors"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
