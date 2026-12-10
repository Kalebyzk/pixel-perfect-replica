import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowDown, Menu, X, MapPin, Sparkles, Droplets, Leaf, ShieldCheck, Home, Heart, Clock, Check, Instagram, Quote, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services, openingHours, whatsappUrl, serviceWhatsappUrl } from '@/lib/maisson';
import logo from '@/assets/maisson-logo.png.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'MAISSON HAIR — Cuidados capilares em Cotia e região' },
    { name: 'description', content: 'Lavagem, hidratação, nutrição e reconstrução com atendimento domiciliar em Cotia e região. Conheça os serviços e agende pelo WhatsApp.' },
    { property: 'og:title', content: 'MAISSON HAIR — Realçando sua beleza natural' },
    { property: 'og:description', content: 'Cuidado, beleza e atenção em cada detalhe. Cuidados capilares no conforto da sua casa em Cotia e região.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const navigation = [['inicio', 'Início'], ['sobre', 'Sobre'], ['servicos', 'Serviços'], ['tratamentos', 'Tratamentos'], ['atendimento', 'Atendimento'], ['galeria', 'Galeria'], ['avaliacoes', 'Avaliações'], ['agendar', 'Agendar'], ['horarios', 'Horários'], ['contato', 'Contato']];

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-4Z"/><path d="M8.3 7.5c-.7 0-1.2.7-1.2 1.5 0 2.5 4 6.3 6.5 6.3.8 0 1.6-.7 1.8-1.4l-2.1-1.2-.9.8c-1.4-.5-2.7-1.8-3.2-3.1l.7-.9-1-2Z"/></svg>;
}

function Booking({ children = 'Agendar pelo WhatsApp', message, secondary = false }: { children?: ReactNode; message?: string; secondary?: boolean }) {
  return <Button asChild variant={secondary ? 'elegant' : 'gold'} className="booking-button"><a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>{children}<ArrowUpRight/></a></Button>;
}

function Heading({ eyebrow, title, subtitle, center = false }: { eyebrow: string; title: string; subtitle?: string; center?: boolean }) {
  return <div className={`section-heading reveal ${center ? 'center' : ''}`}><span className="eyebrow"><span/>{eyebrow}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  useEffect(() => {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -60% 0px' });
    document.querySelectorAll('section[id]').forEach(el => sectionObserver.observe(el));
    return () => { revealObserver.disconnect(); sectionObserver.disconnect(); };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);

  return <>
    <a className="skip-link" href="#sobre">Ir para o conteúdo</a>
    <header className="site-header"><div className="header-inner">
      <a href="#inicio" aria-label="MAISSON HAIR — Início" className="header-logo"><img src={logo.url} alt="MAISSON HAIR"/></a>
      <nav aria-label="Navegação principal" className="desktop-nav">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav>
      <Button asChild variant="elegant" className="header-booking"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>Agendar horário<ArrowUpRight/></a></Button>
      <Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</Button>
    </div>{menuOpen && <nav id="mobile-menu" className="mobile-nav" aria-label="Navegação mobile">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ChevronRight size={16}/></a>)}</nav>}</header>

    <main>
      <section id="inicio" className="hero">
        <div className="hero-art" aria-hidden="true">
          <span className="hero-art-orbit"/>
          <div className="hero-product">
            <span className="product-backlight"/>
            <div className="product-bottle">
              <span className="product-cap"/>
              <span className="product-neck"/>
              <span className="product-shoulder"/>
              <span className="product-front">
                <span className="product-brand">MAISSON <i>HAIR</i></span>
                <span className="product-rule"/>
                <span className="product-name">SÉRUM<br/>NUTRITIVO</span>
                <span className="product-description">ÓLEO CAPILAR</span>
                <span className="product-seal">ESSENCE<br/>COLLECTION</span>
                <span className="product-volume">60 ml</span>
              </span>
              <span className="product-reflection"/>
            </div>
            <span className="product-caption"><b>ESSENCE COLLECTION</b><small>RITUAL DE CUIDADO · MAISSON HAIR</small></span>
          </div>
          <span className="hero-art-leaf"/>
        </div>
        <div className="hero-shade"/>
        <div className="particles" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i}/>)}</div>
        <div className="hero-inner"><div className="hero-content">
          <span className="eyebrow hero-enter"><span/>CUIDADO QUE VAI ATÉ VOCÊ</span>
          <h1 className="hero-enter">Realçando a<br/>beleza natural<br/>dos seus <em>cabelos.</em></h1>
          <p className="hero-enter">Cuidado, beleza e atenção em cada detalhe.<br className="desktop-break"/> Experimente um atendimento pensado<br className="desktop-break"/> especialmente para você.</p>
          <div className="hero-actions hero-enter"><Booking/><Button asChild variant="elegant" className="booking-button"><a href="#servicos">Conhecer nossos serviços<ArrowUpRight/></a></Button></div>
          <div className="hero-location hero-enter"><MapPin size={15}/><span>Atendimento domiciliar · Cotia e região</span></div>
        </div><div className="hero-signature"><img src={logo.url} alt="MAISSON HAIR"/><small>A beleza está nos detalhes.</small></div></div>
        <a className="scroll-indicator" href="#sobre"><span>DESCUBRA SEU MOMENTO</span><ArrowDown size={16}/></a>
      </section>

      <div className="values-strip"><span><Home/>No conforto da sua casa</span><span><Heart/>Cuidado personalizado</span><span><Sparkles/>Sua beleza, em essência</span></div>

      <section id="sobre" className="section about-section"><div className="container about-grid">
        <div className="about-photo about-placeholder reveal"><span className="placeholder-mark">MH</span><span className="image-caption">A beleza de ser você.</span><small>ESPAÇO PARA FOTO REAL</small></div>
        <div className="about-copy"><Heading eyebrow="A ESSÊNCIA MAISSON HAIR" title="Beleza e cuidado em cada detalhe."/><div className="reveal"><p>A MAISSON HAIR acredita que cada cabelo merece atenção especial. Por isso, oferecemos cuidados capilares com dedicação, carinho e atenção às necessidades de cada cliente.</p><p>Nosso propósito é proporcionar uma experiência de cuidado e beleza, levando nossos serviços até você, no conforto da sua casa.</p><div className="about-values">{['Atendimento domiciliar', 'Cuidado personalizado', 'Atenção aos cabelos', 'Agendamento exclusivo'].map(value => <span key={value}><Check size={15}/>{value}</span>)}</div><a className="text-link" href="#atendimento">Conheça nosso atendimento<ArrowUpRight size={17}/></a></div></div>
      </div></section>

      <section id="servicos" className="section services-section"><div className="container"><Heading eyebrow="UM CUIDADO PARA CADA NECESSIDADE" title="Nossos serviços" subtitle="Escolha o cuidado ideal para seus cabelos." center/><div className="services-grid">{services.map((service, i) => { const Icon = [Sparkles, Droplets, Leaf, ShieldCheck][i] ?? Sparkles; return <article className="service-card reveal" key={service.name}><div className="service-top"><Icon size={28} strokeWidth={1}/><span>0{i + 1}</span></div><h3>{service.name}</h3><p>{service.detail}</p><div className="service-price"><span>R$</span> {service.price}<small>,00</small></div><Button asChild variant="elegant" className="service-booking"><a href={serviceWhatsappUrl(service.name)} target="_blank" rel="noopener noreferrer">Agendar este serviço<ArrowUpRight/></a></Button></article>; })}</div><p className="service-footnote"><MapPin size={14}/>Atendimento domiciliar mediante agendamento. Consulte as condições de deslocamento.</p></div></section>

      <section id="tratamentos" className="section treatment-section"><div className="container"><Heading eyebrow="CUIDADO COM PROPÓSITO" title="Entenda os tratamentos" subtitle="Cada etapa tem um papel no cuidado com seus fios."/><div className="treatment-grid">{[
        ['Hidratação', 'Cuidado voltado à reposição de água e à maciez dos fios.', Droplets],
        ['Nutrição', 'Tratamento voltado à reposição de lipídios, ajudando a melhorar a maciez e o aspecto dos cabelos.', Leaf],
        ['Reconstrução', 'Cuidado direcionado à reposição de componentes estruturais dos fios, especialmente quando precisam de fortalecimento.', ShieldCheck],
        ['Finalização', 'Etapa de cuidado e acabamento para valorizar o resultado do atendimento.', Sparkles],
      ].map(([title, text, Icon]) => { const TreatmentIcon = Icon as typeof Droplets; return <article className="treatment-item reveal" key={String(title)}><TreatmentIcon size={24} strokeWidth={1}/><h3>{String(title)}</h3><p>{String(text)}</p></article>; })}</div></div></section>

      <section id="atendimento" className="section home-section"><div className="container home-grid"><div><Heading eyebrow="BELEZA COM MAIS CONFORTO" title="Seu momento de beleza, onde você estiver."/><p className="reveal">Levamos nossos cuidados até você! A MAISSON HAIR oferece atendimento domiciliar em Cotia e região, proporcionando praticidade, conforto e cuidado sem precisar sair de casa.</p><div className="home-location reveal"><MapPin/><div><strong>Cotia e Região — São Paulo</strong><span>Atendimento domiciliar mediante agendamento.</span></div></div><Booking message="Olá! Gostaria de consultar a disponibilidade de atendimento domiciliar na minha região e as condições de deslocamento.">Consultar atendimento na minha região</Booking></div><div className="home-detail reveal"><Home size={46} strokeWidth={0.8}/><span className="eyebrow">UM MOMENTO SÓ SEU</span><h3>O cuidado chega.<br/>Você se sente em casa.</h3><div className="travel-note"><span>Sobre o deslocamento</span><p>Dependendo da distância e da localização do atendimento, poderá ser aplicada uma taxa de deslocamento. Consulte a disponibilidade e o eventual valor pelo WhatsApp antes de confirmar seu agendamento.</p></div></div></div></section>

      <section id="galeria" className="section gallery-section"><div className="container"><Heading eyebrow="BELEZA EM CADA FIO" title="Resultados que revelam beleza." subtitle="Cada cabelo tem sua beleza. Cada cuidado, seu resultado." center/><div className="gallery-grid">{['Maciez & movimento', 'Beleza natural', 'Textura & personalidade'].map((text, i) => <figure className="gallery-item gallery-placeholder reveal" key={text}><span className="placeholder-mark">0{i + 1}</span><figcaption><span>{text}</span><small>ESPAÇO PARA FOTO REAL</small></figcaption></figure>)}</div><p className="gallery-note">Em breve, este espaço receberá fotografias reais dos nossos atendimentos.</p></div></section>

      <section id="avaliacoes" className="section reviews-section"><div className="container"><Heading eyebrow="HISTÓRIAS DE CUIDADO" title="Experiências que inspiram." subtitle="A satisfação de cada cliente faz parte da nossa história." center/><div className="reviews-empty reveal"><Quote size={32} strokeWidth={1}/><p>Em breve, compartilharemos experiências<br className="desktop-break"/> especiais de nossas clientes.</p><span className="small-line"/></div></div></section>

      <section id="agendar" className="section booking-section"><div className="container"><Heading eyebrow="SEU MOMENTO COMEÇA AQUI" title="Como agendar" center/><div className="steps-grid">{[['Escolha seu serviço.', 'Conheça as opções disponíveis e escolha o cuidado desejado.'], ['Entre em contato.', 'Converse diretamente pelo WhatsApp para consultar horários e disponibilidade.'], ['Confirme seu agendamento.', 'Combine o endereço, confira as condições de atendimento e aguarde seu momento de cuidado.']].map(([title, text], i) => <article className="step reveal" key={title}><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="center booking-bottom"><Booking>Quero agendar agora</Booking></div></div></section>

      <section id="horarios" className="section hours-section"><div className="container hours-grid"><div><Heading eyebrow="TEMPO PARA CUIDAR DE VOCÊ" title="Horários de atendimento"/><div className="hours-notice reveal"><Clock size={21}/><p>Atendimento exclusivamente<br/>por agendamento.</p></div><p className="hours-copy reveal">Converse conosco para consultar a disponibilidade e encontrar o melhor horário para você.</p></div><div className="hours-list reveal">{openingHours.map(({day, hours}) => <div className={hours === 'Fechado' ? 'closed' : ''} key={day}><span>{day}</span><span>{hours}</span></div>)}</div></div></section>

      <section id="contato" className="section contact-section"><div className="container"><Heading eyebrow="VAMOS CONVERSAR" title="Vamos cuidar dos seus cabelos?" subtitle="Seu próximo momento de cuidado começa com uma mensagem. Entre em contato e agende seu atendimento." center/><div className="contact-main reveal"><Booking>Conversar pelo WhatsApp</Booking></div><div className="contact-details reveal"><div><MapPin size={21}/><strong>Cotia e Região — São Paulo</strong><span>Atendimento domiciliar mediante agendamento.</span></div><div><Instagram size={21}/><strong>Instagram</strong><span>Em breve, nosso perfil por aqui.</span></div></div></div></section>
    </main>

    <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><a href="#inicio"><img src={logo.url} alt="MAISSON HAIR" loading="lazy"/></a><p>Realçando a beleza natural<br/>dos seus cabelos.</p></div><div><span className="footer-label">EXPLORE</span><a href="#sobre">Sobre a MAISSON HAIR</a><a href="#servicos">Nossos serviços</a><a href="#galeria">Galeria</a><a href="#contato">Contato</a></div><div><span className="footer-label">FALE CONOSCO</span><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14}/></a><span>Instagram · Em breve</span><span>Cotia e Região — São Paulo</span></div><div><span className="footer-label">SEU MOMENTO DE CUIDADO</span><span>Segunda a sexta · 09h às 18h</span><span>Sábado e domingo · Fechado</span><p>Atendimento somente<br/>por agendamento.</p></div></div><div className="container footer-bottom"><span>© 2026 MAISSON HAIR. Todos os direitos reservados.</span><span>Cuidado. Beleza. Essência.</span></div></footer>
    <a className="floating-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Agende seu horário pelo WhatsApp"><span>Agende seu horário</span><WhatsAppIcon/></a>
  </>;
}