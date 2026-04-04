import { experience } from '../data/resume'

export default function Experience() {
  return (
    <section id="experience" className="mb-12">
      <h2 className="font-garamond text-[1.45rem] font-medium text-heading mb-8">
        Experience
      </h2>

      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={job.role + job.company}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-3">
              <h3 className="font-garamond text-[1.1rem] font-medium text-heading">
                {job.role}{' '}
                <span className="text-accent font-normal">@ {job.company}</span>
              </h3>
              <span className="font-garamond text-[0.875rem] text-muted whitespace-nowrap">
                {job.period}
              </span>
            </div>

            <ul className="space-y-1.5 pl-4">
              {job.points.map((pt, i) => (
                <li
                  key={i}
                  className="font-garamond text-[0.95rem] text-body leading-relaxed relative before:content-['–'] before:absolute before:-left-4 before:text-muted"
                >
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <hr className="mt-10" />
    </section>
  )
}
