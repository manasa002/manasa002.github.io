import { meta } from '../data/resume'

export default function Footer() {
  return (
    <footer id="contact" className="text-center py-6 text-subtle font-garamond text-[0.85rem]">
      <p className="mb-1">
        <a
          href={`mailto:${meta.email}`}
          className="text-dimmed hover:text-accent transition-colors"
        >
          {meta.email}
        </a>
        {' · '}
        <a
          href={`https://github.com/${meta.github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-dimmed hover:text-accent transition-colors"
        >
          GitHub
        </a>
        {' · '}
        <a
          href={`https://linkedin.com/in/${meta.linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-dimmed hover:text-accent transition-colors"
        >
          LinkedIn
        </a>
      </p>
      <p className="text-[#bbb]">
        {meta.name} &copy; {new Date().getFullYear()}
      </p>
    </footer>
  )
}
