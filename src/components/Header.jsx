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
    <header className="flex items-baseline justify-between mb-16 md:mb-10">
      <div className='flex flex-col'>
        <p className="font-garamond text-[2rem] font-medium text-heading mb-1">
        Manasa Akula
      </p>
       <p className="font-garamond font-bold italic text-heading text-[1.2rem] mb-4">
            {meta.title}
        </p>
      </div>
      <nav className="flex flex-wrap gap-x-6 gap-y-1 mt-1 md:mt-0">
        {NAV.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="font-garamond text-[1.05rem] text-accent hover:text-normal transition-colors"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
