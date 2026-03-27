import { PiggyBank, LineChart, Target, Bell, CreditCard, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: PiggyBank,
    title: "Economize Mais",
    description: "Defina metas de economia e acompanhe seu progresso automaticamente. Alcance seus objetivos financeiros mais rápido.",
  },
  {
    icon: LineChart,
    title: "Análise Inteligente",
    description: "Visualize seus gastos com gráficos intuitivos e receba insights personalizados sobre seus hábitos financeiros.",
  },
  {
    icon: Target,
    title: "Metas Personalizadas",
    description: "Crie metas para viagens, emergências ou investimentos. O app te ajuda a planejar e atingir cada objetivo.",
  },
  {
    icon: Bell,
    title: "Alertas Inteligentes",
    description: "Receba notificações sobre gastos incomuns, contas a vencer e oportunidades de economia.",
  },
  {
    icon: CreditCard,
    title: "Todas as Contas",
    description: "Conecte suas contas bancárias e cartões em um só lugar. Tenha visão completa das suas finanças.",
  },
  {
    icon: Shield,
    title: "100% Seguro",
    description: "Seus dados são protegidos com criptografia de nível bancário. Sua privacidade é nossa prioridade.",
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="py-20 lg:py-32 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Tudo que você precisa para
            <br />
            <span className="text-primary">dominar suas finanças</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Recursos poderosos e fáceis de usar para você ter controle total do seu dinheiro.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group relative bg-card border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
