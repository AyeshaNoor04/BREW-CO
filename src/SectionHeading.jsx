export default function SectionHeading({ title, subtitle, className = '' }) {
  return (
    <div className={className}>
      <h2 className="font-display text-4xl leading-tight font-medium tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 max-w-lg text-soft">{subtitle}</p>}
    </div>
  )
}
