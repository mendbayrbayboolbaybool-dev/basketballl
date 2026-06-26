import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      <img
        src="/hero-action.png"
        alt="Тэнгэр Чоно багийн тоглогч сагсанд бөмбөг шидэж байгаа нь"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-4 pb-16 pt-32 md:px-8 md:pb-24">
        <p className="mb-4 font-heading text-sm font-medium uppercase tracking-[0.3em] text-primary">
          2025 — 2026 оны улирал
        </p>
        <h1 className="max-w-4xl text-balance font-heading text-6xl font-bold uppercase leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
          Талбай дээр
          <br />
          <span className="text-primary">бид нэгдмэл</span>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Тэнгэр Чоно — улсын аварга цолын төлөө тэмцэж буй залуу, эрч хүчтэй
          сагсан бөмбөгийн клуб. Бидний аяллыг дагаж, түүхийн нэг хэсэг бол.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button size="lg" className="font-heading uppercase tracking-wider">
            <Play className="size-4 fill-current" />
            Шилдэг агшнууд
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-foreground/30 bg-transparent font-heading uppercase tracking-wider"
          >
            Багтай танилцах
          </Button>
        </div>
      </div>
    </section>
  )
}
