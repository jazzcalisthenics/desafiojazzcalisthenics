import { motion } from "framer-motion";
import { Check } from "lucide-react";

const forWhoItems = [
  "Quem sente que vive no piloto automático e precisa de um reset real",
  "Quem quer estrutura que junte corpo, mente e hábitos — sem frescura",
  "Quem tá cansado de conteúdo gravado que acumula e nunca vira ação",
  "Quem precisa de compromisso externo pra finalmente sair da inércia",
  "Quem quer treinar diferente — ao ar livre, com presença, ouvindo algo que eleva",
];

export function ForWhoSection() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* For who */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
              Isso É Pra Você Se
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mt-2 md:mt-3 mb-4 md:mb-8">
              Pra Quem É
            </h2>
            <ul className="space-y-3 md:space-y-4">
              {forWhoItems.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-primary-foreground" />
                  </div>
                  <span className="text-sm md:text-base lg:text-lg text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Procrastination psychology */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs md:text-sm font-semibold text-jazz-bronze uppercase tracking-wider">
              Pergunta Honesta
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mt-2 md:mt-3 mb-4 md:mb-8">
              Você Conhece Esse Padrão?
            </h2>
            
            <div className="space-y-4 md:space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="p-4 md:p-5 bg-card rounded-xl border border-border"
              >
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  "Vou começar segunda." Chega segunda, surge outra coisa. 
                  Remarca pra próxima semana. Depois pro mês que vem. 
                  Depois pro ano novo. E o tempo passa.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="p-4 md:p-5 bg-card rounded-xl border border-border"
              >
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  "Preciso pesquisar mais." Compra o curso, baixa o PDF, 
                  salva o vídeo pra depois. E o "depois" nunca chega. 
                  Acumula conteúdo, não transforma nada.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="p-4 md:p-5 bg-card rounded-xl border border-border"
              >
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  "Quando tiver tempo." Mas tempo não aparece — se cria. 
                  E enquanto espera o momento perfeito, 
                  a vida continua no piloto automático.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 md:mt-8 p-4 md:p-6 bg-primary/10 rounded-xl border border-primary/20"
            >
              <p className="text-sm md:text-base text-foreground font-medium mb-2">
                Esse desafio existe pra quebrar esse ciclo.
              </p>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-3">
                É ao vivo. Se você não aparecer, você perde. Não tem "ver depois". 
                Isso não é punição — é estrutura. É o compromisso que você 
                precisa pra finalmente sair do lugar.
              </p>
              <p className="text-xs md:text-sm text-foreground">
                O desafio é pra todo mundo. Responde o quiz e entra. 
                Quem quer suporte extra e bônus, tem a opção VIP.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 md:mt-20 lg:mt-24 text-center"
        >
          <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
            Como Funciona
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mt-2 md:mt-3 mb-6 md:mb-12">
            3 Passos Simples
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            {[
              { step: 1, title: "Responda o Quiz", desc: "Me conta um pouco sobre você e o momento que você tá" },
              { step: 2, title: "Entre no Grupo", desc: "Acesse a comunidade e receba todas as instruções" },
              { step: 3, title: "Participe ao Vivo", desc: "7 dias de imersão — corpo, mente, música, silêncio" },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {index < 2 && (
                  <div className="hidden sm:block absolute top-6 md:top-8 left-[60%] w-[80%] h-px bg-border" />
                )}
                <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-bronze flex items-center justify-center font-display text-xl md:text-2xl font-bold text-primary-foreground mx-auto mb-3 md:mb-5">
                  {item.step}
                </div>
                <h3 className="font-display text-base md:text-xl font-bold mb-1 md:mb-2">{item.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
