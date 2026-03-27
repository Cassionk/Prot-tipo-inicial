import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { Stats } from "@/components/stats"
import { SignupForm } from "@/components/signup-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Benefits />
        <SignupForm />
      </main>
      <Footer />
    </div>
  )
}
