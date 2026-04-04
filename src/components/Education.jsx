import { education, certifications, achievements } from '../data/resume'

export default function Education() {
  return (
    <section id="education" className="mb-12">
      <h2 className="font-garamond text-[1.45rem] font-medium text-heading mb-8">
        Education
      </h2>

      {education.map((edu) => (
        <div key={edu.degree} className="mb-6">
          <p className="font-garamond font-medium text-heading">{edu.degree}</p>
          <p className="font-garamond text-[0.95rem] text-body">{edu.institution}</p>
          <p className="font-garamond text-[0.875rem] text-muted">{edu.grade}</p>
        </div>
      ))}

      <h3 className="font-garamond text-[1.1rem] font-medium text-heading mt-8 mb-4">
        Certifications
      </h3>

      <ul className="space-y-3">
        {certifications.map((cert) => (
          <li key={cert.name} className="flex flex-col sm:flex-row sm:gap-6">
            <span className="font-garamond text-[0.875rem] text-muted min-w-[150px] mb-0.5 sm:mb-0">
              {cert.period}
            </span>
            <span className="font-garamond text-[0.95rem] text-body">
              {cert.name}{' '}
              <span className="text-muted">— {cert.issuer}</span>
            </span>
          </li>
        ))}
      </ul>

      <h3 className="font-garamond text-[1.1rem] font-medium text-heading mt-8 mb-4">
        Achievements
      </h3>

      <ul className="space-y-1.5 pl-4">
        {achievements.map((a, i) => (
          <li
            key={i}
            className="font-garamond text-[0.95rem] text-body relative before:content-['–'] before:absolute before:-left-4 before:text-muted"
          >
            {a}
          </li>
        ))}
      </ul>

      <hr className="mt-10" />
    </section>
  )
}
