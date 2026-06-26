const socials = [
  { label: "IG", title: "Instagram", href: "#" },
  { label: "FB", title: "Facebook", href: "#" },
  { label: "YT", title: "YouTube", href: "#" },
  { label: "X", title: "X", href: "#" },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-sm bg-primary font-heading text-lg font-bold text-primary-foreground">
                ТЧ
              </span>
              <span className="font-heading text-xl font-bold uppercase tracking-wide">
                Тэнгэр Чоно
              </span>
            </a>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Улаанбаатар хотыг төлөөлсөн сагсан бөмбөгийн клуб. Бахархал,
              эв нэгдэл, ялалтын төлөө.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.title}
                  className="flex size-10 items-center justify-center rounded-sm border border-border font-heading text-sm font-bold text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-primary">
                Клуб
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li><a href="#roster" className="hover:text-foreground">Тоглогчид</a></li>
                <li><a href="#schedule" className="hover:text-foreground">Хуваарь</a></li>
                <li><a href="#news" className="hover:text-foreground">Мэдээ</a></li>
                <li><a href="#home" className="hover:text-foreground">Түүх</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-primary">
                Дэмжлэг
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Тасалбар</a></li>
                <li><a href="#" className="hover:text-foreground">Дэлгүүр</a></li>
                <li><a href="#" className="hover:text-foreground">Ивээн тэтгэгч</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-primary">
                Холбоо барих
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>Улаанбаатар, Монгол</li>
                <li>info@tengerchono.mn</li>
                <li>+976 7700 0000</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Тэнгэр Чоно сагсан бөмбөгийн клуб. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p className="font-heading uppercase tracking-widest">#БидНэгдмэл</p>
        </div>
      </div>
    </footer>
  )
}
