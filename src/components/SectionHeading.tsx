type SectionHeadingProps = {
  id: string
  kicker: string
  title: string
}

// Título de seção: kicker em mono ("# sobre") acima do título em sans
function SectionHeading({ id, kicker, title }: SectionHeadingProps) {
  return (
    <div>
      <p aria-hidden="true" className="font-mono text-sm text-accent">
        # {kicker}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}

export default SectionHeading
