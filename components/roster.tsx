const players = [
  {
    name: "Батбаяр Энхтүвшин",
    number: "07",
    position: "Хамгаалагч",
    image: "/player-1.png",
    points: "21.4",
  },
  {
    name: "Ганбаатар Тэмүүлэн",
    number: "11",
    position: "Тоглолт зохиогч",
    image: "/player-2.png",
    points: "16.8",
  },
  {
    name: "Дорждамба Хүлэг",
    number: "23",
    position: "Төв",
    image: "/player-3.png",
    points: "18.2",
  },
]

export function Roster() {
  return (
    <section id="roster" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-heading text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Бидний баг
          </p>
          <h2 className="text-balance font-heading text-5xl font-bold uppercase leading-none tracking-tight md:text-6xl">
            Тоглогчид
          </h2>
        </div>
        <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
          Талбай дээр зүрх сэтгэлээ зориулдаг манай гол тоглогчидтой танилц.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {players.map((player) => (
          <article
            key={player.number}
            className="group relative overflow-hidden rounded-md border border-border bg-card"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={player.image || "/placeholder.svg"}
                alt={player.name}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              <span className="absolute right-4 top-4 font-heading text-6xl font-bold leading-none text-primary/90">
                {player.number}
              </span>
            </div>
            <div className="flex items-end justify-between gap-2 p-5">
              <div>
                <p className="font-heading text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {player.position}
                </p>
                <h3 className="font-heading text-2xl font-bold uppercase leading-tight">
                  {player.name}
                </h3>
              </div>
              <div className="text-right">
                <p className="font-heading text-3xl font-bold text-primary">{player.points}</p>
                <p className="font-heading text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                  Дундаж оноо
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
