import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-jazz-blue/10 rounded-full blur-3xl hidden md:block" />
      <div className="absolute bottom-0 left-0 w-48 md:w-80 h-48 md:h-80 bg-jazz-sage/20 rounded-full blur-3xl hidden md:block" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
              Por Que Jazz + Calistenia?
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-3 mb-4 md:mb-6">
              O Que Eles Têm em Comum
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              O jazzista não toca notas aleatórias — ele improvisa sobre anos de estudo, 
              teoria e prática. O calistênico não faz movimentos soltos — ele dominou a 
              progressão, o controle, a gravidade. Os dois vivem no mesmo lugar: 
              <span className="text-foreground font-medium"> o estado de flow</span>.
            </p>
          </motion.div>

          {/* Philosophy comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-16"
          >
            <div className="card-jazz p-5 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl md:text-4xl">🎷</span>
                <h3 className="font-display text-xl md:text-2xl font-bold">Jazz</h3>
              </div>
              <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Improviso que nasce de <strong className="text-foreground">domínio técnico</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Escuta ativa e <strong className="text-foreground">presença total</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Cada performance é <strong className="text-foreground">única e irrepetível</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Liberdade dentro da <strong className="text-foreground">estrutura</strong></span>
                </li>
              </ul>
            </div>
            
            <div className="card-jazz p-5 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl md:text-4xl">💪</span>
                <h3 className="font-display text-xl md:text-2xl font-bold">Calistenia</h3>
              </div>
              <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Movimento que nasce de <strong className="text-foreground">progressão paciente</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Controle do corpo e <strong className="text-foreground">domínio da gravidade</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Cada repetição exige <strong className="text-foreground">intenção e foco</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Força sem depender de <strong className="text-foreground">equipamento externo</strong></span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* The contrast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-secondary/50 rounded-2xl p-6 md:p-10 mb-10 md:mb-16"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold text-center mb-6 md:mb-8">
              Dois Caminhos. Escolha o Seu.
            </h3>
            <div className="grid md:grid-cols-2 gap-6 md:gap-10">
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider mb-3">O caminho comum</p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Academia fechada. Ar condicionado. Fone de ouvido com techno. 
                  Máquinas guiando seu movimento. Olhando o celular entre séries. 
                  Corpo presente, mente em outro lugar.
                </p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-primary uppercase tracking-wider mb-3 font-semibold">O caminho Jazz Calisthenics</p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  Parque aberto. Sol na pele. Jazz nos ouvidos. 
                  Seu corpo é a máquina — você controla cada movimento. 
                  Mente e músculo no mesmo ritmo. Estado de flow.
                </p>
              </div>
            </div>
          </motion.div>

          {/* What you get */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-6 md:mb-10"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold mb-3">
              O Que Você Vai Viver em 7 Dias
            </h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Não é um curso. É uma imersão ao vivo. Todo dia, junto comigo e com outras pessoas 
              passando pelo mesmo processo.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                icon: "🏋️",
                title: "Treinos ao Ar Livre",
                desc: "Calistenia funcional — domar seu corpo, a gravidade, o espaço. Sem equipamento, só você.",
              },
              {
                icon: "🎷",
                title: "Trilha Sonora Jazz",
                desc: "Cada dia tem um álbum. A música certa no momento certo muda tudo.",
              },
              {
                icon: "📖",
                title: "Leitura Diária",
                desc: "Textos curtos e densos. O tipo de conteúdo que gruda e muda como você pensa.",
              },
              {
                icon: "🧘",
                title: "Meditação Guiada",
                desc: "Respiração, presença, silêncio. Desligar o ruído pra ouvir o que importa.",
              },
              {
                icon: "🌅",
                title: "Rituais de Rotina",
                desc: "Manhã e noite estruturadas. Criar ordem interna sem rigidez externa.",
              },
              {
                icon: "🔥",
                title: "Comunidade Viva",
                desc: "Gente real passando pelo mesmo. Quem participa junto, transforma junto.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card-jazz text-center p-4 md:p-6"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-secondary flex items-center justify-center text-2xl md:text-3xl mx-auto mb-3 md:mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-base md:text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
