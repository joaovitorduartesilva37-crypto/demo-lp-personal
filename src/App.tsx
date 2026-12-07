// Número fictício da demo. Em cliente real, trocar aqui (formato 55 + DDD + número).
const WHATSAPP = '5553900000000'
const MSG_PADRAO = 'Oi, Rafael! Vi seu site e quero saber da consultoria online.'

const zap = (msg = MSG_PADRAO) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

const LOG = [
  { semana: 'Semana 1', carga: '20 kg', nota: 'Carga inicial' },
  { semana: 'Semana 2', carga: '22 kg', nota: '8 reps limpas, sobe 2 kg' },
  { semana: 'Semana 3', carga: '25 kg', nota: 'Ajuste: pegada mais fechada' },
  { semana: 'Semana 4', carga: '27,5 kg', nota: 'Próxima meta: 30 kg' },
]

const PASSOS = [
  {
    titulo: 'Conversa de 15 minutos',
    texto: 'Pelo WhatsApp, você conta objetivo, rotina, lesões e o equipamento que tem.',
  },
  {
    titulo: 'Ficha pronta em até 48h',
    texto: 'Treino dividido por dia, com séries, cargas sugeridas e um vídeo curto de cada exercício.',
  },
  {
    titulo: 'Check-in toda segunda',
    texto: 'Você manda as cargas da semana e o Rafael ajusta o que precisa subir, trocar ou descansar.',
  },
]

const DEPOIMENTOS = [
  {
    texto: 'Fiquei um ano preso nos mesmos 20 kg no supino. Em três meses de check-in cheguei a 32 kg.',
    nome: 'Carla M., 34 anos',
    detalhe: 'treina às 6h antes do trabalho',
  },
  {
    texto: 'Viajo muito a trabalho. O Rafael adapta a ficha pra academia do hotel e eu não perco a semana.',
    nome: 'Diego S., 41 anos',
    detalhe: 'representante comercial',
  },
  {
    texto: 'Nunca tinha feito musculação. Os vídeos me tiraram a vergonha de pedir ajuda na academia.',
    nome: 'Juliana R., 27 anos',
    detalhe: 'começou do zero',
  },
]

const PLANOS = [
  { nome: 'Mensal', preco: 'R$ 149', total: 'cobrado todo mês', destaque: 'Para testar o método', rec: false },
  { nome: 'Trimestral', preco: 'R$ 129', total: 'R$ 387 à vista', destaque: 'Tempo para ver a carga subir', rec: true },
  { nome: 'Semestral', preco: 'R$ 109', total: 'R$ 654 à vista', destaque: 'Menor valor por mês', rec: false },
]

const INCLUI = [
  'Ficha personalizada',
  'Vídeo de execução de cada exercício',
  'Check-in semanal pelo WhatsApp',
  'Ajuste sempre que a rotina mudar',
]

const FAQ = [
  ['Preciso ter experiência com musculação?', 'Não. Para iniciantes, a ficha começa com cargas leves e um vídeo explicando cada movimento.'],
  ['Funciona para treino em casa?', 'Funciona. O treino é montado com o equipamento que você tem: halteres, elásticos ou só o peso do corpo.'],
  ['Como recebo o treino?', 'Em PDF e por link no celular, com vídeo de cada exercício. Dá pra abrir no meio da série.'],
  ['Tenho uma lesão. Posso fazer?', 'Conte na primeira conversa. O Rafael adapta os exercícios e, se for o caso, pede liberação do seu médico ou fisioterapeuta antes de começar.'],
  ['Posso cancelar?', 'O plano mensal pode ser cancelado a qualquer momento antes da próxima cobrança. Trimestral e semestral valem pelo período contratado.'],
  ['Inclui dieta?', 'Não. O Rafael cuida do treino e indica um nutricionista se você quiser.'],
]

function IconeZap({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  )
}

function BotaoZap({ children, msg, className = '' }: { children: React.ReactNode; msg?: string; className?: string }) {
  return (
    <a
      href={zap(msg)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 font-semibold transition-colors ${className}`}
    >
      <IconeZap />
      {children}
    </a>
  )
}

function Aviso({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-block rounded-full border border-marca/30 bg-marca/10 px-3 py-0.5 text-sm font-medium text-marca">{children}</p>
  )
}

function FichaHero() {
  return (
    <figure
      className="vidro rounded-3xl p-5 sm:p-7"
      aria-label="Exemplo de ficha com a carga do supino subindo em quatro semanas"
    >
      <figcaption className="flex items-baseline justify-between border-b border-white/20 pb-3">
        <span className="font-display text-2xl font-bold">Supino reto</span>
        <span className="text-sm text-cinza">4 séries de 8</span>
      </figcaption>
      <ol>
        {LOG.map((l, i) => (
          <li
            key={l.semana}
            className="log-row grid grid-cols-[auto_1fr_auto] items-center gap-x-4 border-b border-linha py-3 last:border-0"
            style={{ animationDelay: `${300 + i * 350}ms` }}
          >
            <span className="w-20 text-sm text-cinza">{l.semana}</span>
            <span className="text-sm">{l.nota}</span>
            <span
              className={`font-display text-3xl font-bold tabular-nums ${i === LOG.length - 1 ? 'text-anilha-clara' : ''}`}
            >
              {l.carga}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center gap-2 text-sm text-cinza">
        <span className="inline-block size-3 rounded-full bg-marca" aria-hidden="true" />
        Revisado pelo Rafael toda segunda
      </p>
    </figure>
  )
}

export default function App() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <span className="font-display text-2xl font-bold tracking-tight">Rafael Lima</span>
        <span className="text-sm text-cinza">CREF 000000-G/RS (exemplo)</span>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pt-6 pb-16 md:grid-cols-[1.15fr_1fr] md:items-center md:pt-12 md:pb-24">
          <div>
            <h1 className="font-display text-5xl leading-[0.95] font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Seu treino de musculação revisado toda semana, de onde você estiver
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cinza">
              Consultoria online com o Rafael Lima: ficha montada para a sua academia e seus horários, vídeo de cada
              exercício e check-in semanal pelo WhatsApp para ajustar a carga.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <BotaoZap className="bg-anilha text-white hover:bg-anilha-escura">Chamar o Rafael no WhatsApp</BotaoZap>
              <p className="text-sm text-cinza">
                Primeira conversa sem custo.
                <br className="hidden sm:block" /> Resposta em até 1 dia útil.
              </p>
            </div>
          </div>
          <FichaHero />
        </section>

        {/* Para quem é */}
        <section className="mx-auto max-w-6xl px-5">
          <div className="vidro rounded-3xl px-6 py-12 md:px-12 md:py-16">
            <h2 className="max-w-2xl font-display text-4xl leading-none font-bold sm:text-5xl">
              Pra quem treina, mas sente que parou no lugar
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                'Você vai à academia 3 a 5 vezes por semana e a carga não sobe faz meses.',
                'Você treina em casa ou na academia do prédio e precisa de um treino que use o equipamento que existe lá.',
                'Você tem 50 minutos livres e quer chegar sabendo exatamente o que fazer.',
              ].map((t) => (
                <li key={t} className="border-t-4 border-marca pt-4 text-lg leading-relaxed">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-cinza">
              O foco aqui é treino. Plano alimentar fica com nutricionista, e o Rafael indica um se você precisar.
            </p>
          </div>
        </section>

        {/* Como funciona */}
        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="max-w-2xl font-display text-4xl leading-none font-bold sm:text-5xl">
            Do primeiro "oi" ao treino na mão em 48 horas
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="flex gap-5 md:flex-col md:gap-4">
                <span
                  className="flex size-14 shrink-0 items-center justify-center rounded-full border-[6px] border-anilha bg-anilha/10 font-display text-2xl font-bold text-anilha-clara"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold">{p.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-cinza">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Depoimentos */}
        <section>
          <div className="mx-auto max-w-6xl px-5 pb-16 md:pb-24">
            <h2 className="font-display text-4xl leading-none font-bold sm:text-5xl">Quem já treina com o Rafael</h2>
            <div className="mt-4">
              <Aviso>Depoimentos ilustrativos (demo)</Aviso>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {DEPOIMENTOS.map((d) => (
                <figure key={d.nome} className="vidro rounded-3xl p-6">
                  <blockquote className="text-lg leading-relaxed">“{d.texto}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{d.nome}</span>
                    <span className="block text-cinza">{d.detalhe}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="max-w-2xl font-display text-4xl leading-none font-bold sm:text-5xl">
            Escolha por quanto tempo quer acompanhamento
          </h2>
          <div className="mt-4">
            <Aviso>Valores de exemplo (demo)</Aviso>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3 md:items-stretch">
            {PLANOS.map((p) => (
              <article
                key={p.nome}
                className={`flex flex-col rounded-3xl p-6 ${
                  p.rec
                    ? 'border border-anilha-clara/40 bg-gradient-to-br from-anilha-escura to-anilha-funda text-white shadow-2xl shadow-anilha/30 md:-my-3 md:py-9'
                    : 'vidro'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-3xl font-bold">{p.nome}</h3>
                  {p.rec && (
                    <span className="rounded-full bg-marca px-3 py-0.5 text-sm font-semibold text-noite">
                      Recomendado
                    </span>
                  )}
                </div>
                <p className={`mt-1 ${p.rec ? 'text-white/80' : 'text-cinza'}`}>{p.destaque}</p>
                <p className="mt-6">
                  <span className="font-display text-5xl font-bold">{p.preco}</span>
                  <span className={p.rec ? 'text-white/80' : 'text-cinza'}>/mês</span>
                </p>
                <p className={`text-sm ${p.rec ? 'text-white/80' : 'text-cinza'}`}>{p.total}</p>
                <BotaoZap
                  msg={`Oi, Rafael! Vi seu site e quero o plano ${p.nome} da consultoria online.`}
                  className={`mt-8 ${
                    p.rec
                      ? 'bg-white text-anilha-escura hover:bg-giz'
                      : 'border border-white/15 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Quero o plano {p.nome}
                </BotaoZap>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <h3 className="font-semibold">Todos os planos incluem</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {INCLUI.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="inline-block size-2.5 rounded-full bg-anilha" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="mx-auto max-w-3xl px-5 pb-16 md:pb-24">
            <h2 className="font-display text-4xl leading-none font-bold sm:text-5xl">Perguntas frequentes</h2>
            <div className="vidro mt-8 rounded-3xl px-6">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group border-b border-linha last:border-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold">
                    {q}
                    <span
                      className="font-display text-3xl leading-none text-anilha-clara transition-transform group-open:rotate-45 motion-reduce:transition-none"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 leading-relaxed text-cinza">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="mx-auto max-w-6xl px-5">
          <div className="rounded-3xl border border-anilha-clara/40 bg-gradient-to-br from-anilha-escura to-anilha-funda px-6 py-14 text-white shadow-2xl shadow-anilha/30 md:px-12 md:py-20">
            <h2 className="font-display text-5xl leading-none font-bold sm:text-6xl">Conta sua rotina pro Rafael</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Em 15 minutos de conversa você descobre se a consultoria serve pra você. Se não servir, ele te diz.
            </p>
            <BotaoZap className="mt-8 bg-white text-anilha-escura hover:bg-giz">Chamar o Rafael no WhatsApp</BotaoZap>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pt-8 pb-28 text-sm text-cinza">
        Rafael Lima, Personal Trainer, CREF 000000-G/RS (exemplo). Página demonstrativa de portfólio: o personal, os
        depoimentos e os preços são fictícios.
      </footer>

      {/* Botão fixo do WhatsApp */}
      <a
        href={zap()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com o Rafael no WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-zap px-5 py-3.5 font-semibold text-white shadow-lg shadow-black/50 hover:brightness-95"
      >
        <IconeZap className="size-6" />
        <span>WhatsApp</span>
      </a>
    </>
  )
}
