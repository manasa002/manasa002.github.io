import { meta } from '../data/resume'

export default function Hero() {
  return (
    <section id="about" className="mb-12">
      {/* Photo + intro row */}
      <div className="flex flex-col-reverse md:flex-row md:items-start gap-8">
        <div className="flex-1">
          <h1 className="font-garamond text-[2rem] font-medium text-heading mb-1">
            {meta.name}
          </h1>
          <p className="font-garamond italic text-muted text-[1.05rem] mb-6">
            {meta.title}
          </p>

          {meta.intro.map((para, i) => (
            <p key={i} className="font-garamond text-body mb-4 leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {/* Avatar placeholder — replace src with your actual photo */}
        <div className="md:ml-10 flex-shrink-0 text-right">
          <div className="inline-flex items-center justify-center w-[160px] h-[160px] rounded-full bg-border text-muted font-garamond text-sm select-none">
            photo
          </div>
        </div>
      </div>

      <hr className="mt-10" />
    </section>
  )
}
