const stats = [
  { value: "18", label: "Хожсон тоглолт" },
  { value: "4", label: "Хожигдсон тоглолт" },
  { value: "1-р", label: "Лигийн байр" },
  { value: "12", label: "Дараалсан ялалт" },
]

export function StatsBar() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 px-4 py-8 text-center md:py-12">
            <span className="font-heading text-5xl font-bold text-primary md:text-6xl">
              {stat.value}
            </span>
            <span className="font-heading text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
