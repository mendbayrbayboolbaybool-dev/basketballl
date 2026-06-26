import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { StatsBar } from "@/components/stats-bar"
import { Roster } from "@/components/roster"
import { Schedule } from "@/components/schedule"
import { News } from "@/components/news"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Hero />
      <StatsBar />
      <Roster />
      <Schedule />
      <News />
      <SiteFooter />
    </main>
  )
}
