import { skills } from '../data/resume'

export default function Skills() {
  return (
    <section id="skills" className="mb-12">
      <h2 className="font-garamond text-[1.45rem] font-medium text-heading mb-8">
        Skills
      </h2>

      <dl className="space-y-4">
        {skills.map(({ category, items }) => (
          <div key={category} className="flex flex-col sm:flex-row sm:gap-6">
            <dt className="font-garamond text-[0.875rem] text-muted min-w-[130px] mb-1 sm:mb-0 sm:pt-px">
              {category}
            </dt>
            <dd className="font-garamond text-[0.95rem] text-body leading-relaxed">
              {items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>

      <hr className="mt-10" />
    </section>
  )
}
