import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

interface Lead {
  nome: string;
  email: string;
  whatsapp: string;
  momento: string;
  bloqueio: string;
  energia: string;
  corpo: string;
  silencio: string;
  compromisso: string;
  vip: string;
  lgpd: boolean;
}

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutUrl: string;
}

type InterludeType = {
  title: string;
  message: string;
  emoji?: string;
};

const getInterlude = (step: number, lead: Lead): InterludeType | null => {
  if (step === 1 && lead.momento) {
    const interludes: Record<string, InterludeType> = {
      perdido: {
        title: "Isso é mais comum do que você imagina",
        message: "A maioria das pessoas vive assim — e nem percebe. O fato de você reconhecer já é um passo. Os 7 dias vão te dar direção.",
        emoji: "🧭"
      },
      estagnado: {
        title: "Estagnação é sinal de que algo precisa mudar",
        message: "Quando a gente trava, geralmente é porque o corpo e a mente perderam sincronia. Esse desafio existe pra reconectar os dois.",
        emoji: "🔄"
      },
      ansioso: {
        title: "Ansiedade não é fraqueza — é sinal",
        message: "Seu sistema nervoso tá pedindo pra desacelerar. Aqui você vai aprender a ouvir isso e fazer algo prático com esse sinal.",
        emoji: "🌊"
      },
      cansado: {
        title: "Cansaço crônico não é normal",
        message: "E não se resolve com café. Vamos trabalhar sono, energia e recuperação de verdade. Dia 6 é dedicado só a isso.",
        emoji: "🔋"
      },
      buscando: {
        title: "Buscar algo maior é o primeiro sinal de mudança",
        message: "Você já sabe que precisa de mais do que rotina. Aqui a gente constrói isso — com corpo, mente e presença.",
        emoji: "✨"
      }
    };
    return interludes[lead.momento] || null;
  }
  
  if (step === 2 && lead.bloqueio) {
    const interludes: Record<string, InterludeType> = {
      iniciar: {
        title: "Começar é o mais difícil",
        message: "Mas também é o único passo que realmente importa. Tudo aqui foi desenhado pra te dar estrutura desde o primeiro dia.",
        emoji: "🚀"
      },
      manter: {
        title: "Consistência é um músculo",
        message: "E a maioria das pessoas tenta exercitar ele sozinha. Aqui você vai ter o grupo, os horários e o compromisso externo.",
        emoji: "🎯"
      },
      tempo: {
        title: "Tempo é a desculpa mais comum",
        message: "Mas 20 minutos por dia, bem direcionados, fazem mais do que 2 horas perdidas. Aqui é eficiência com intenção.",
        emoji: "⏱️"
      },
      disciplina: {
        title: "Disciplina não é dom — é sistema",
        message: "Quem parece disciplinado criou estrutura. E estrutura é exatamente o que você vai construir nos próximos 7 dias.",
        emoji: "🏗️"
      },
      mente: {
        title: "A mente sabota antes do corpo cansar",
        message: "Por isso a gente trabalha os dois juntos. Meditação, movimento, silêncio — tudo integrado pra acalmar o ruído interno.",
        emoji: "🧠"
      }
    };
    return interludes[lead.bloqueio] || null;
  }

  if (step === 4 && lead.corpo) {
    const interludes: Record<string, InterludeType> = {
      nao: {
        title: "Seu corpo tá pedindo movimento",
        message: "E você não precisa de academia ou equipamento. Calistenia é o corpo usando o próprio peso — simples, direto e acessível.",
        emoji: "🌱"
      },
      pouco: {
        title: "Treinar às vezes é melhor que não treinar",
        message: "Mas falta constância. Aqui o movimento faz parte do ritual, não é algo separado. Você vai sentir a diferença.",
        emoji: "📈"
      },
      regular: {
        title: "Você já tem base física",
        message: "Agora é hora de adicionar intenção. Movimento consciente, respiração, recuperação. Vai potencializar tudo que você já faz.",
        emoji: "💪"
      },
      intenso: {
        title: "Treino intenso precisa de equilíbrio",
        message: "E muitas vezes falta a parte mental e a recuperação. Aqui você vai aprender a integrar força com presença e descanso real.",
        emoji: "⚡"
      }
    };
    return interludes[lead.corpo] || null;
  }

  if (step === 5 && lead.silencio) {
    const interludes: Record<string, InterludeType> = {
      nunca: {
        title: "Silêncio é estranho no começo",
        message: "Porque a gente aprendeu a fugir dele. Mas é justamente ali que a transformação acontece. Vou te guiar nesse processo.",
        emoji: "🤫"
      },
      tentei: {
        title: "Tentar sozinho é difícil",
        message: "Meditação sem estrutura vira mais uma tarefa. Aqui as práticas são guiadas, curtas e integradas ao dia. Funciona diferente.",
        emoji: "🧘"
      },
      pratico: {
        title: "Você já sabe o poder do silêncio",
        message: "Agora imagina combinar isso com movimento, leitura e uma comunidade fazendo o mesmo. A experiência se amplifica.",
        emoji: "🌌"
      }
    };
    return interludes[lead.silencio] || null;
  }

  return null;
};

export function QuizModal({ isOpen, onClose, checkoutUrl }: QuizModalProps) {
  const [step, setStep] = useState(0);
  const [showInterlude, setShowInterlude] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lead, setLead] = useState<Lead>({
    nome: "",
    email: "",
    whatsapp: "",
    momento: "",
    bloqueio: "",
    energia: "",
    corpo: "",
    silencio: "",
    compromisso: "",
    vip: "",
    lgpd: false,
  });

  useEffect(() => {
    if (!isOpen) {
      setStep(0);
      setShowInterlude(false);
    }
  }, [isOpen]);

  const update = (field: keyof Lead, value: string | boolean) => {
    setLead((s) => ({ ...s, [field]: value }));
  };

  const totalSteps = 8;
  const progress = useMemo(() => Math.round(((step + 1) / totalSteps) * 100), [step]);

  const interlude = getInterlude(step, lead);

  const next = () => {
    if (interlude && !showInterlude) {
      setShowInterlude(true);
    } else {
      setShowInterlude(false);
      setStep((s) => Math.min(s + 1, totalSteps - 1));
    }
  };

  const prev = () => {
    if (showInterlude) {
      setShowInterlude(false);
    } else {
      setStep((s) => Math.max(s - 1, 0));
    }
  };

  const selectAndNext = (field: keyof Lead, value: string) => {
    update(field, value);
    setTimeout(() => {
      const updatedLead = { ...lead, [field]: value };
      const newInterlude = getInterlude(step, updatedLead);
      if (newInterlude) {
        setShowInterlude(true);
      } else {
        setStep((s) => Math.min(s + 1, totalSteps - 1));
      }
    }, 150);
  };

  const continueFromInterlude = () => {
    setShowInterlude(false);
    setStep((s) => Math.min(s + 1, totalSteps - 1));
  };

  const submit = () => {
    if (!lead.nome || !lead.email || !lead.whatsapp || !lead.lgpd) {
      alert("Preencha Nome, Email, WhatsApp e aceite os Termos antes de continuar.");
      return;
    }
    setSubmitting(true);
    const payload = { ...lead, at: new Date().toISOString() };
    try {
      localStorage.setItem("jc_lead", JSON.stringify(payload));
    } catch (e) {
      console.error(e);
    }

    setTimeout(() => {
      setSubmitting(false);
      onClose();
      if (lead.vip === "sim") {
        window.open(checkoutUrl, "_blank");
      } else {
        window.open("https://chat.whatsapp.com/YOUR_INVITE", "_blank");
      }
    }, 900);
  };

  const OptionButton = ({ onClick, children, selected }: { onClick: () => void; children: React.ReactNode; selected?: boolean }) => (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`p-3 md:p-4 rounded-xl border text-left transition-all duration-200 text-sm md:text-base ${
        selected 
          ? "border-primary bg-primary/10 text-foreground" 
          : "border-border bg-card hover:border-primary/50"
      }`}
    >
      {children}
    </motion.button>
  );

  const InterludeScreen = ({ interlude }: { interlude: InterludeType }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center text-center py-8"
    >
      {interlude.emoji && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="text-5xl md:text-6xl mb-6"
        >
          {interlude.emoji}
        </motion.div>
      )}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-xl md:text-2xl font-bold mb-4 text-foreground"
      >
        {interlude.title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-md"
      >
        {interlude.message}
      </motion.p>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        onClick={continueFromInterlude}
        className="mt-8 px-6 py-3 rounded-xl bg-foreground text-background font-semibold hover:opacity-90 transition-opacity"
      >
        Continuar
      </motion.button>
    </motion.div>
  );

  const steps = [
    {
      title: "Vamos nos conhecer",
      content: (
        <div className="space-y-3 md:space-y-4">
          <input
            value={lead.nome}
            onChange={(e) => update("nome", e.target.value)}
            placeholder="Seu nome"
            className="input-jazz text-sm md:text-base"
          />
          <input
            value={lead.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="Seu melhor email"
            type="email"
            className="input-jazz text-sm md:text-base"
          />
          <input
            value={lead.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="WhatsApp (com DDD)"
            className="input-jazz text-sm md:text-base"
          />
          <label className="flex items-start gap-3 text-xs md:text-sm text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={lead.lgpd}
              onChange={(e) => update("lgpd", e.target.checked)}
              className="mt-0.5 md:mt-1 w-4 h-4 rounded border-border"
            />
            <span>
              Concordo com os{" "}
              <a 
                href="https://jazzcalisthenics.com/termos" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="underline text-primary"
              >
                Termos de Uso e Política de Privacidade
              </a>.
            </span>
          </label>
        </div>
      ),
    },
    {
      title: "Como você se sente agora?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "perdido", label: "Perdido — sem saber pra onde ir" },
            { value: "estagnado", label: "Estagnado — travado no mesmo lugar" },
            { value: "ansioso", label: "Ansioso — mente que não para" },
            { value: "cansado", label: "Cansado — sem energia pra nada" },
            { value: "buscando", label: "Buscando — querendo algo maior" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("momento", opt.value)}
              selected={lead.momento === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "O que mais te bloqueia?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "iniciar", label: "Dificuldade em começar" },
            { value: "manter", label: "Não consigo manter consistência" },
            { value: "tempo", label: "Falta de tempo" },
            { value: "disciplina", label: "Falta de disciplina" },
            { value: "mente", label: "A mente me sabota" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("bloqueio", opt.value)}
              selected={lead.bloqueio === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Como está sua energia hoje?",
      content: (
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          {[
            { value: "baixa", label: "Muito baixa" },
            { value: "oscilando", label: "Oscilando" },
            { value: "ok", label: "Razoável" },
            { value: "boa", label: "Boa" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("energia", opt.value)}
              selected={lead.energia === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Você movimenta o corpo?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "nao", label: "Não treino / sedentário" },
            { value: "pouco", label: "Treino às vezes, sem constância" },
            { value: "regular", label: "Treino regularmente" },
            { value: "intenso", label: "Treino intenso / atleta" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("corpo", opt.value)}
              selected={lead.corpo === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Você pratica silêncio ou meditação?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "nunca", label: "Nunca — silêncio me incomoda" },
            { value: "tentei", label: "Já tentei, não consigo manter" },
            { value: "pratico", label: "Sim, pratico regularmente" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("silencio", opt.value)}
              selected={lead.silencio === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Você consegue se comprometer por 7 dias?",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Isso significa participar das lives ao vivo (manhã, tarde e noite) e seguir as práticas diárias.
          </p>
          <div className="grid gap-2 md:gap-3">
            {[
              { value: "sim", label: "Sim — estou pronto pra isso" },
              { value: "quase", label: "Quase — preciso ajustar algumas coisas" },
              { value: "dificil", label: "Vai ser difícil, mas quero tentar" },
            ].map((opt) => (
              <OptionButton
                key={opt.value}
                onClick={() => selectAndNext("compromisso", opt.value)}
                selected={lead.compromisso === opt.value}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Última pergunta",
      content: (
        <div className="space-y-4">
          <div className="p-4 bg-secondary/50 rounded-xl">
            <p className="text-sm md:text-base text-foreground font-medium mb-2">
              Grupo VIP — R$45
            </p>
            <ul className="text-xs md:text-sm text-muted-foreground space-y-1">
              <li>• Acesso às gravações após o desafio</li>
              <li>• Materiais extras e debates exclusivos</li>
              <li>• Desconto em futuros produtos</li>
              <li>• Chance de ganhar a camiseta exclusiva</li>
            </ul>
          </div>
          <div className="grid gap-2 md:gap-3">
            <OptionButton
              onClick={() => update("vip", "sim")}
              selected={lead.vip === "sim"}
            >
              <span className="font-semibold">Quero o VIP</span>
              <span className="block text-xs text-muted-foreground mt-1">R$45 — com bônus exclusivos</span>
            </OptionButton>
            <OptionButton
              onClick={() => update("vip", "nao")}
              selected={lead.vip === "nao"}
            >
              <span>Quero o grupo gratuito</span>
              <span className="block text-xs text-muted-foreground mt-1">Acesso às lives ao vivo apenas</span>
            </OptionButton>
          </div>
        </div>
      ),
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/80 backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="w-full sm:max-w-lg bg-card rounded-t-3xl sm:rounded-3xl shadow-elevated overflow-hidden max-h-[90vh] flex flex-col"
        >
          <div className="p-4 md:p-6 border-b border-border flex-shrink-0">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div>
                <span className="text-xs md:text-sm text-primary font-medium">
                  {showInterlude ? "Um momento..." : `Passo ${step + 1} de ${steps.length}`}
                </span>
                <h3 className="font-display text-lg md:text-xl font-bold">
                  {showInterlude ? "" : steps[step].title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 md:h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-bronze"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span className="text-xs md:text-sm font-medium text-muted-foreground">{progress}%</span>
            </div>
          </div>

          <div className="p-4 md:p-6 flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {showInterlude && interlude ? (
                <InterludeScreen key="interlude" interlude={interlude} />
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="min-h-[200px] md:min-h-[280px]"
                >
                  {steps[step].content}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!showInterlude && (
            <div className="p-4 md:p-6 border-t border-border flex items-center gap-3 flex-shrink-0">
              {step > 0 && (
                <button
                  onClick={prev}
                  className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl border border-border hover:bg-secondary transition-colors text-sm md:text-base"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Voltar</span>
                </button>
              )}
              <div className="flex-1" />
              {step < steps.length - 1 ? (
                <button
                  onClick={next}
                  className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl bg-foreground text-background font-semibold hover:opacity-90 transition-opacity text-sm md:text-base"
                >
                  Próximo
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={submitting || !lead.vip}
                  className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl bg-gradient-bronze text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 text-sm md:text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    "Finalizar"
                  )}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
