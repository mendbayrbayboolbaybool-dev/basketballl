import { MapPin } from "lucide-react"

const games = [
  {
    date: "10-р сар 04",
    day: "Бямба",
    opponent: "Хархорин Барс",
    location: "Гэрийн талбай",
    home: true,
  },
  {
    date: "10-р сар 11",
    day: "Бямба",
    opponent: "Дархан Бүргэд",
    location: "Дархан Арена",
    home: false,
  },
  {
    date: "10-р сар 18",
    day: "Бямба",
    opponent: "Эрдэнэт Уулчид",
    location: "Гэрийн талбай",
    home: true,
  },
  {
    date: "10-р сар 25",
    day: "Бямба",
    opponent: "Сэлэнгэ Догшид",
    location: "Сүхбаатар Спорт ордон",
    home: false,
  },
]

export function Schedule() {
  return (
    <section id="schedule" className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-heading text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Удахгүй болох
          </p>
          <h2 className="text-balance font-heading text-5xl font-bold uppercase leading-none tracking-tight md:text-6xl">
            Тоглолтын хуваарь
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-border border-y border-border">
          {games.map((game) => (
            <div
              key={game.opponent}
              className="grid grid-cols-1 items-center gap-4 py-6 sm:grid-cols-[140px_1fr_auto]"
            >
              <div>
                <p className="font-heading text-2xl font-bold uppercase leading-none">{game.date}</p>
                <p className="font-heading text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {game.day}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex shrink-0 items-center rounded-sm px-2 py-1 font-heading text-[10px] font-bold uppercase tracking-widest ${
                    game.home
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {game.home ? "Гэр" : "Зочин"}
                </span>
                <div>
                  <p className="font-heading text-xl font-bold uppercase leading-tight">
                    Тэнгэр Чоно <span className="text-muted-foreground">vs</span> {game.opponent}
                  </p>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {game.location}
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="justify-self-start font-heading text-sm font-medium uppercase tracking-widest text-primary transition-colors hover:text-foreground sm:justify-self-end"
              >
                Тасалбар →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
