import { motion } from "framer-motion";
import {
  Hammer, Wrench, Droplets, Factory, Building2, Home as HomeIcon,
  ShieldCheck, CloudRain, CheckCircle2, Clock, Users, Award, Star, ArrowRight,
  MapPin, Phone,
} from "lucide-react";
import { Header } from "@/components/Header";
import { WhatsAppButton, WhatsAppFloat, WA_URL } from "@/components/WhatsApp";
import heroImg from "@/assets/hero-roof.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";
import avatarMarcos from "@/assets/avatar-marcos.jpg";
import avatarPatricia from "@/assets/avatar-patricia.jpg";
import avatarRoberto from "@/assets/avatar-roberto.jpg";
import logo from "@/assets/logo.png";
import { useState } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const services = [
  { icon: Hammer, title: "Construção de Telhados", desc: "Telhados completos com estrutura moderna e resistente." },
  { icon: Wrench, title: "Reforma de Telhados", desc: "Troca de telhas, estrutura e revitalização completa." },
  { icon: Droplets, title: "Conserto de Vazamentos", desc: "Soluções rápidas para infiltrações e goteiras." },
  { icon: Factory, title: "Telhados Industriais", desc: "Estruturas industriais de grande porte." },
  { icon: Building2, title: "Telhados Comerciais", desc: "Coberturas para lojas, galpões e empresas." },
  { icon: HomeIcon, title: "Telhados Residenciais", desc: "Projetos modernos e seguros para residências." },
  { icon: ShieldCheck, title: "Manutenção Preventiva", desc: "Evite infiltrações e problemas estruturais." },
  { icon: CloudRain, title: "Instalação de Calhas", desc: "Calhas e rufos com acabamento profissional." },
];

const benefits = [
  "Equipe especializada",
  "Atendimento rápido",
  "Materiais de qualidade",
  "Garantia nos serviços",
  "Atendimento em toda São Paulo",
];

const differentials = [
  { icon: Clock, title: "Atendimento rápido", desc: "Resposta no mesmo dia e equipe pronta para visitar a obra." },
  { icon: Users, title: "Profissionais qualificados", desc: "Equipe experiente, treinada e com EPI completo." },
  { icon: ShieldCheck, title: "Segurança total", desc: "Procedimentos rigorosos em toda execução." },
  { icon: Award, title: "Melhor custo-benefício", desc: "Orçamento justo, transparente e sem surpresas." },
  { icon: CheckCircle2, title: "Garantia no serviço", desc: "Garantia formal em todo serviço executado." },
  { icon: Building2, title: "Residencial e Industrial", desc: "Atendemos casas, comércios e grandes obras." },
];

const gallery = [
  { src: p1, alt: "Instalação de telhado residencial" },
  { src: p2, alt: "Casa moderna com telhado novo" },
  { src: p3, alt: "Telhado industrial em galpão" },
  { src: p4, alt: "Estrutura de telhado em obra comercial" },
  { src: p5, alt: "Detalhe de telhas cerâmicas" },
  { src: p6, alt: "Instalação de calhas em residência" },
];

const testimonials = [
  { name: "Marcos Almeida", text: "Serviço excelente e muito profissional. Recomendo!", avatar: avatarMarcos, role: "Residencial - Santo Amaro" },
  { name: "Patrícia Souza", text: "Resolveram meu vazamento rapidamente. Equipe muito atenciosa.", avatar: avatarPatricia, role: "Residencial - Moema" },
  { name: "Roberto Lima", text: "Empresa muito organizada e pontual. Trabalho impecável.", avatar: avatarRoberto, role: "Comercial - Vila Mariana" },
];

function Index() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section id="inicio" className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Telhado residencial moderno em São Paulo"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-20 pt-40 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Atendemos toda São Paulo
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Especialistas em <span className="text-gold">Construção e Reforma</span> de Telhados em São Paulo
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg">
              Serviços residenciais, comerciais e industriais com qualidade,
              segurança e acabamento profissional.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <WhatsAppButton size="lg">Solicitar Orçamento</WhatsAppButton>
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white hover:text-primary"
              >
                Ver Serviços <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/90">
              {["Atendimento Rápido", "Orçamento Sem Compromisso", "Equipe Especializada"].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-gold" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="bg-gradient-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Nossos Serviços</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Soluções completas em telhados</h2>
            <p className="mt-4 text-muted-foreground">
              Da construção à manutenção: cuidamos de cada detalhe da sua cobertura.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-border/60 bg-card p-6 shadow-soft transition-all hover:shadow-elegant"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-wood text-primary-foreground shadow-soft transition-transform group-hover:scale-110">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <motion.div {...fadeUp} className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-gold opacity-30 blur-2xl" />
            <img
              src={p2}
              alt="Residência com telhado executado pela Confiança Telhados"
              loading="lazy"
              width={1024}
              height={1024}
              className="rounded-3xl shadow-elegant"
            />
          </motion.div>

          <motion.div {...fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Sobre nós</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Confiança, Qualidade e Segurança</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              A Confiança Telhados atua em São Paulo oferecendo soluções completas
              em telhados residenciais, comerciais e industriais. Trabalhamos com
              materiais de alta qualidade, mão de obra especializada e atendimento
              rápido para garantir segurança, durabilidade e acabamento impecável.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-xl bg-secondary/60 px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm font-medium">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <WhatsAppButton size="lg">Fale com a equipe</WhatsAppButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="bg-gradient-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Diferenciais</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Por que escolher a Confiança Telhados</h2>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentials.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-gold text-wood-dark shadow-gold">
                  <d.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{d.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Galeria</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Projetos executados</h2>
            <p className="mt-4 text-muted-foreground">
              Veja alguns dos nossos trabalhos em residências, comércios e indústrias.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <motion.button
                key={i}
                onClick={() => setLightbox(g.src)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/80 via-wood-dark/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-4 text-left text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-semibold">{g.alt}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {lightbox && (
          <div
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-wood-dark/90 p-4 backdrop-blur"
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={lightbox}
              alt=""
              className="max-h-[90vh] max-w-5xl rounded-2xl shadow-elegant"
            />
          </div>
        )}
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="bg-gradient-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Depoimentos</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">O que dizem nossos clientes</h2>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl bg-card p-7 shadow-card"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/40"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mt-4 text-gold">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-foreground/90">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" className="relative isolate overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-wood" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.75 0.14 80 / 0.6), transparent 40%), radial-gradient(circle at 80% 70%, oklch(0.82 0.07 75 / 0.5), transparent 40%)"
        }} />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <h2 className="text-balance text-3xl font-bold text-white sm:text-5xl">
              Precisa Reformar ou Construir seu Telhado?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
              Fale agora com nossa equipe e solicite um orçamento rápido pelo WhatsApp.
            </p>
            <div className="mt-10 flex justify-center">
              <WhatsAppButton size="lg" className="animate-pulse-soft">Chamar no WhatsApp</WhatsAppButton>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/80">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> São Paulo - SP</span>
              <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> (11) 94766-5028</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> Atendimento rápido</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-wood-dark py-14 text-white/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <img src={logo} alt="Confiança Telhados" className="h-16 w-auto" />
            <p className="mt-4 max-w-xs text-sm">
              Especialistas em construção, reforma e manutenção de telhados em
              toda São Paulo.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-white">Links rápidos</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#servicos" className="transition-colors hover:text-gold">Serviços</a></li>
              <li><a href="#sobre" className="transition-colors hover:text-gold">Sobre</a></li>
              <li><a href="#projetos" className="transition-colors hover:text-gold">Projetos</a></li>
              <li><a href="#depoimentos" className="transition-colors hover:text-gold">Depoimentos</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold text-white">Contato</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Atendimento em toda São Paulo</li>
              <li>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-gold">
                  <Phone className="h-4 w-4" /> (11) 94766-5028
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-xs text-white/60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Confiança Telhados. Todos os direitos reservados.
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}

export default Index;
