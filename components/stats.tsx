const stats = [
  { value: "100K+", label: "Usuários ativos" },
  { value: "R$2B+", label: "Gerenciados no app" },
  { value: "4.9", label: "Avaliação na App Store" },
  { value: "30%", label: "Economia média mensal" },
]

export function Stats() {
  return (
    <section className="py-16 lg:py-20 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-primary-foreground/80 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
