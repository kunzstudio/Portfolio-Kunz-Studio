import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import minhaFolhaLogo from "@/assets/minha-folha-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kunz Studio — Portfólio" },
      { name: "description", content: "Portfólio da Kunz Studio: tecnologia, sites e jogos com IA." },
    ],
  }),
  component: Index,
});

const CV_URL = "https://drive.google.com/file/d/12QXOb4mhQwsNfmQqXxaSN08szfVYfYmE/view?usp=sharing";
const DEMO_URL = "https://kunzstudio.github.io/Minha-Folha/";
const EMAIL = "vibekunzstudio@gmail.com";

const NAV = [
  { id: "inicio", label: "Início" },
  { id: "quem-sou", label: "Quem eu sou?" },
  { id: "formacao", label: "Formação e Estudos" },
  { id: "projeto", label: "Meu primeiro projeto" },
  { id: "networking", label: "Networking e Oportunidades" },
  { id: "contato", label: "Contato" },
];

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const btnPrimary = `${btnBase} bg-primary text-primary-foreground hover:bg-primary/90`;
const btnOutline = `${btnBase} border border-border bg-card text-foreground hover:bg-muted`;

function Logo() {
  return (
    <a href="#inicio" aria-label="Kunz Studio — ir para o início" className="block rounded-sm leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
      <span className="block font-serif text-3xl tracking-wide">KUNZ</span>
      <span className="mt-1 block text-[0.6rem] tracking-[0.6em] text-muted-foreground">STUDIO</span>
    </a>
  );
}

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* armazenamento indisponível */
    }
  };
  return { dark, toggle };
}

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Menu() {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (
    <ul className="flex flex-col gap-1">
      {NAV.map((n) => (
        <li key={n.id}>
          <a
            href={`#${n.id}`}
            onClick={() => setOpen(false)}
            className="block rounded-md px-3 py-2 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            {n.label}
          </a>
        </li>
      ))}
    </ul>
  );
  const themeBtn = (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      className="mt-4 flex w-full items-center justify-between rounded-md border border-border px-3 py-2 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
    >
      <span>Tema</span>
      <span className="text-muted-foreground">{dark ? "Escuro" : "Claro"}</span>
    </button>
  );

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Logo />
          <div className="flex items-center gap-2">
            <a href="#contato" className={`${btnOutline} px-4 py-2`}>
              Contato
            </a>
            <button
              ref={btnRef}
              type="button"
              aria-expanded={open}
              aria-controls="menu-painel"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Icon d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </button>
          </div>
        </div>
        {/* Celular: barra superior */}
        {open && (
          <div id="menu-painel" ref={panelRef} className="border-t border-border bg-background px-5 py-4 md:hidden">
            <nav aria-label="Menu principal">{links}</nav>
            {themeBtn}
          </div>
        )}
      </header>
      {/* Computador: menu lateral */}
      {open && (
        <div className="fixed inset-0 z-50 hidden md:block">
          <button type="button" aria-label="Fechar menu" tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 bg-foreground/20" />
          <aside
            id="menu-painel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute right-0 top-0 flex h-full w-80 flex-col border-l border-border bg-background p-8"
          >
            <div className="mb-10 flex items-center justify-between">
              <Logo />
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => {
                  setOpen(false);
                  btnRef.current?.focus();
                }}
                className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Icon d="M6 6l12 12M18 6L6 18" />
              </button>
            </div>
            <nav aria-label="Menu principal">{links}</nav>
            {themeBtn}
          </aside>
        </div>
      )}
    </>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {eyebrow}
      </p>
      <h2 id={`${id}-t`} className="mt-4 font-serif text-4xl sm:text-5xl">
        {title}
      </h2>
      <div className="mt-8 max-w-[68ch] space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</div>
    </section>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const t = document.createElement("textarea");
      t.value = EMAIL;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <a href={`mailto:${EMAIL}`} className="break-all font-serif text-2xl text-foreground underline-offset-4 hover:underline sm:text-3xl">
        {EMAIL}
      </a>
      <button type="button" onClick={copy} aria-label="Copiar endereço de e-mail" className={`${btnOutline} self-start sm:self-auto`}>
        {copied ? "Copiado!" : "Copiar"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "E-mail copiado" : ""}
      </span>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Pular para o conteúdo
      </a>
      <Menu />
      <main id="conteudo" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <section id="inicio" aria-labelledby="inicio-t" className="scroll-mt-24 py-20 sm:py-32">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Kunz Studio <span aria-hidden="true" className="h-px w-16 bg-border" />
          </p>
          <h1 id="inicio-t" className="mt-6 font-serif text-6xl leading-[1.02] sm:text-8xl">
            Kunz <span className="text-accent">Studio</span>
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">{"\n"}</p>
          <div className="mt-10">
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              <Icon d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
              Baixar currículo
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </section>

        <Section id="quem-sou" eyebrow="Sobre" title="Quem eu sou?">
          <p>
            Sou um Vibe Coder apaixonado por tecnologia, criatividade e inteligência artificial. Gosto de transformar ideias em realidade, explorando o potencial da IA para criar soluções digitais, desenvolver sites personalizados e experimentar novas possibilidades, como a criação de jogos e experiências interativas.
          </p>
        </Section>

        <Section id="formacao" eyebrow="Trajetória" title="Formação e Estudos">
          <p>
            Atualmente, sou estudante do Ensino Médio Técnico em Informática, onde estou construindo minha formação e meus conhecimentos na área de tecnologia.
          </p>
          <p>
            Paralelamente, por iniciativa e interesse próprios, venho me aprofundando no universo da inteligência artificial, especialmente em engenharia de prompts e Vibe Coding, buscando aprimorar minha capacidade de orientar as IAs e extrair o máximo de seu potencial.
          </p>
          <p>
            Já desenvolvi e publiquei alguns projetos utilizando inteligência artificial e continuo experimentando, aprendendo e transformando novas ideias em realidade.
          </p>
          <p>Também pretendo ampliar meus conhecimentos técnicos, estudando HTML, CSS, JavaScript, TypeScript e, futuramente, Python.</p>
        </Section>

        <section id="projeto" aria-labelledby="projeto-t" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Projeto
          </p>
          <h2 id="projeto-t" className="mt-4 font-serif text-4xl sm:text-5xl">
            Meu primeiro projeto
          </h2>
          <article className="mt-10 grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
            <div className="grid min-h-56 place-items-center bg-muted p-8">
              <img
                src={minhaFolhaLogo.url}
                alt="Logotipo do projeto Minha Folha"
                width={169}
                height={57}
                className="h-auto w-full max-w-[260px] rounded-lg"
              />
            </div>
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif text-3xl">Minha Folha</h3>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Protótipo</span>
              </div>
              <div className="mt-6 max-w-[65ch] space-y-4 leading-relaxed text-muted-foreground">
                <p>É difícil manter a rotina organizada quando listas, notas e lembretes ficam espalhados.</p>
                <p>
                  O Minha Folha junta tudo em um só lugar: listas e checklists — como a do supermercado — para marcar o que já foi feito, notas livres, rotinas e hábitos, além de calendário com temporizador e despertador para lembrar na hora certa.
                </p>
                <p>É uma demonstração publicada para testes — ainda não é um projeto completo.</p>
              </div>
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className={`${btnOutline} mt-8`}>
                Ver demonstração
                <Icon d="M5 12h14m-5-5l5 5-5 5" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </div>
          </article>
        </section>

        <Section id="networking" eyebrow="Conexões" title="Networking e Oportunidades">
          <p>Estou sempre em busca de novos conhecimentos, experiências e desafios que contribuam para meu crescimento pessoal e profissional.</p>
          <p>
            Valorizo o networking e busco construir conexões com profissionais, empreendedores e pessoas de diferentes áreas, especialmente dos setores de tecnologia, inovação, marketing e negócios.
          </p>
          <p>
            Acredito que trocar experiências, aprender com pessoas que já alcançaram resultados e conhecer diferentes perspectivas é fundamental para ampliar horizontes e criar novas oportunidades.
          </p>
          <p>
            Também estou em busca de oportunidades no mercado de trabalho que me permitam colocar minhas habilidades em prática, aprender com outras pessoas, colaborar em projetos e construir minha trajetória profissional.
          </p>
        </Section>

        <section id="contato" aria-labelledby="contato-t" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            E-mail
          </p>
          <h2 id="contato-t" className="mt-4 mb-8 font-serif text-4xl sm:text-5xl">
            Contato
          </h2>
          <CopyEmail />
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>Kunz Studio</span>
          <a href="#inicio" className="self-start rounded-md underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:self-auto">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
