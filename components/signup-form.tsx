"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Loader2 } from "lucide-react"

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simular envio
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <section id="cadastro" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Comece sua jornada
              <br />
              <span className="text-primary">financeira hoje</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">
              Cadastre-se gratuitamente e tenha acesso a todas as ferramentas que você precisa para transformar sua vida financeira.
            </p>

            {/* Benefits list */}
            <ul className="mt-8 space-y-4">
              {[
                "Acesso completo por 14 dias grátis",
                "Sem necessidade de cartão de crédito",
                "Cancele a qualquer momento",
                "Suporte 24/7 via chat",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form card */}
          <Card className="bg-card border-border shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl">Criar conta gratuita</CardTitle>
              <CardDescription>
                Preencha os dados abaixo para começar
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Cadastro realizado!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Verifique seu e-mail para ativar sua conta.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                        Nome
                      </label>
                      <Input
                        id="firstName"
                        placeholder="Seu nome"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                        Sobrenome
                      </label>
                      <Input
                        id="lastName"
                        placeholder="Seu sobrenome"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      E-mail
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-medium text-foreground">
                      Senha
                    </label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Mínimo 8 caracteres"
                      required
                      minLength={8}
                      disabled={isLoading}
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Criando conta...
                      </>
                    ) : (
                      "Criar conta gratuita"
                    )}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    Ao criar sua conta, você concorda com nossos{" "}
                    <a href="#" className="underline hover:text-foreground">
                      Termos de Uso
                    </a>{" "}
                    e{" "}
                    <a href="#" className="underline hover:text-foreground">
                      Política de Privacidade
                    </a>
                    .
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
