const articles = [
  {
    image: "/news-1.png",
    category: "Тоглолтын тойм",
    date: "9-р сар 28",
    title: "Тэнгэр Чоно шавхгүй тоглоомоор дараалсан 12 дахь ялалтаа авлаа",
  },
  {
    image: "/news-2.png",
    category: "Багийн мэдээ",
    date: "9-р сар 24",
    title: "Дасгалжуулагч шинэ хамгаалалтын тактик нэвтрүүлснээ танилцууллаа",
  },
  {
    image: "/news-3.png",
    category: "Статистик",
    date: "9-р сар 20",
    title: "Энэ улирлын шилдэг 5 шидэлт: бидний хамгийн гайхалтай агшнууд",
  },
]

export function News() {
  return (
    <section id="news" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-heading text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Шинэ мэдээ
          </p>
          <h2 className="text-balance font-heading text-5xl font-bold uppercase leading-none tracking-tight md:text-6xl">
            Клубын мэдээ
          </h2>
        </div>
        <a
          href="#news"
          className="font-heading text-sm font-medium uppercase tracking-widest text-primary transition-colors hover:text-foreground"
        >
          Бүх мэдээ үзэх →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <article key={article.title} className="group flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-primary">
                {article.category}
              </span>
              <span className="text-xs text-muted-foreground">{article.date}</span>
            </div>
            <h3 className="mt-2 text-pretty font-heading text-xl font-semibold uppercase leading-tight transition-colors group-hover:text-primary">
              {article.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  )
}
