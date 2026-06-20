import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 lg:p-24 overflow-hidden relative min-h-screen">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-5xl w-full flex flex-col items-center text-center z-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium tracking-wide">Aura Dashboard V2.0</span>
        </div>

        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
          Eleve a Gestão do seu <br className="hidden lg:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover">
            Salão de Beleza
          </span>
        </h1>
        
        <p className="text-lg lg:text-xl text-foreground/80 max-w-2xl mb-12 animate-slide-up" style={{ animationDelay: "300ms" }}>
          Uma plataforma premium para profissionais exigentes. Agendamentos Inteligentes, Gestão de Estoque e Análise de Faturamento em uma única interface deslumbrante.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <Link href="/login">
            <Button variant="primary" className="text-lg w-full sm:w-auto">
              Acessar Sistema
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="glass" className="text-lg w-full sm:w-auto">
              Testar Agora
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-24 w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-up" style={{ animationDelay: "600ms" }}>
        <GlassCard>
          <h3 className="text-2xl font-bold mb-3">Agendamentos</h3>
          <p className="text-foreground/70 mb-6">
            Visualização inteligente de slots disponíveis, considerando a agenda do salão e do profissional.
          </p>
          <div className="text-primary font-medium hover:underline cursor-pointer">Saiba mais &rarr;</div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-2xl font-bold mb-3">Estoque Inteligente</h3>
          <p className="text-foreground/70 mb-6">
            Controle de produtos utilizados nos serviços com baixa automática e alertas de reposição.
          </p>
          <div className="text-primary font-medium hover:underline cursor-pointer">Saiba mais &rarr;</div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-2xl font-bold mb-3">Múltiplos Perfis</h3>
          <p className="text-foreground/70 mb-6">
            Acessos separados para Donos, Profissionais e Clientes com permissões estritas.
          </p>
          <div className="text-primary font-medium hover:underline cursor-pointer">Saiba mais &rarr;</div>
        </GlassCard>
      </div>
    </main>
  );
}
