import { motion } from "framer-motion";

interface CtaBannerProps {
  onStartQuiz: () => void;
}

export function CtaBanner({ onStartQuiz }: CtaBannerProps) {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-secondary/50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-50 hidden md:block">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-jazz-blue/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 bg-jazz-bronze/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-foreground uppercase tracking-wider">
              Ao Vivo — Sem Replay
            </span>
          </div>
          
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Você É a Prova Social
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground mb-4 md:mb-6">
            Não tem depoimento de quem fez ano passado. Quem participa agora, 
            ao vivo, é a transformação acontecendo em tempo real. 
            Se você não aparecer, você perde. Simples assim.
          </p>
          <p className="text-sm md:text-base text-foreground mb-6 md:mb-8">
            O desafio é pra todo mundo. Responde o quiz e entra.
          </p>
          
          <motion.button
            onClick={onStartQuiz}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-jazz text-base md:text-lg w-full sm:w-auto"
          >
            Responder o Quiz e Entrar
          </motion.button>
          
          <p className="mt-4 text-xs text-muted-foreground">
            Leva menos de 2 minutos
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 md:mt-10 p-5 rounded-xl bg-primary/10 border border-primary/20 max-w-lg mx-auto"
          >
            <p className="text-sm md:text-base text-foreground font-medium mb-2">
              Quer suporte direto e bônus exclusivos?
            </p>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              O <span className="text-primary font-semibold">VIP</span> é pra quem quer acompanhamento 
              mais próximo, materiais extras e acesso diferenciado. Preço de banana 
              perto do valor que você leva. Opcional — mas quem entra, não se arrepende.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
