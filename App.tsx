import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, ArrowRight, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Pill } from './components/ui/Pill';
import { GlowingEffect } from './components/ui/glowing-effect';
import { VALUES, SERVICES, PROCESS, TESTIMONIALS, FAQS } from './constants';
import { Reveal } from './components/ui/Reveal';
import { AboutSection } from './components/AboutSection';
import { TiltCard } from './components/ui/TiltCard';
import CustomCursor from './components/ui/CustomCursor';
import { Footer } from './components/Footer';
import MarqueeStrip from './components/MarqueeStrip';
import { Modal } from './components/ui/Modal';
import { ServiceItem } from './types';

type MetaSelector = { name?: string; property?: string };

const setMetaTag = (selector: MetaSelector, content: string) => {
  const key = selector.name ? 'name' : 'property';
  const value = selector.name ?? selector.property;
  if (!value) {
    return;
  }
  let element = document.querySelector(`meta[${key}="${value}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(key, value);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const setLinkTag = (rel: string, href: string) => {
  let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
};

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const title = 'Vitta Hub | Gestão, Tecnologia e Marketing';
    const description = 'Vitta Hub oferece soluções em gestão, tecnologia e marketing para empresas que buscam crescimento, eficiência e inovação.';
    const url = 'https://vittahubgestao.com.br/';
    const image = 'https://vittahubgestao.com.br/android-chrome-192x192.png';

    document.title = title;
    setMetaTag({ name: 'description' }, description);
    setMetaTag({ property: 'og:site_name' }, 'Vitta Hub');
    setMetaTag({ property: 'og:title' }, title);
    setMetaTag({ property: 'og:description' }, description);
    setMetaTag({ property: 'og:type' }, 'website');
    setMetaTag({ property: 'og:url' }, url);
    setMetaTag({ property: 'og:image' }, image);
    setMetaTag({ property: 'og:locale' }, 'pt_BR');
    setMetaTag({ name: 'twitter:card' }, 'summary_large_image');
    setMetaTag({ name: 'twitter:title' }, title);
    setMetaTag({ name: 'twitter:description' }, description);
    setMetaTag({ name: 'twitter:image' }, image);
    setLinkTag('canonical', url);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const openServiceModal = (service: any) => {
    setSelectedService(service);
  };

  const closeServiceModal = () => {
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen font-sans text-white bg-vitta-black selection:bg-vitta-green selection:text-black overflow-x-hidden cursor-none">
      <CustomCursor />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-vitta-black/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img src="/android-chrome-192x192.png" alt="Vitta Hub Logo" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            <div className="text-2xl font-display font-bold tracking-tighter">
              VITTA <span className="text-transparent bg-clip-text bg-gradient-to-r from-vitta-green to-vitta-cyan">HUB</span>
            </div>
          </div>

          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-gray-300">
            <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-vitta-green transition-colors">Soluções</button>
            <button onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-vitta-green transition-colors">Método</button>
            <button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-vitta-green transition-colors">Depoimentos</button>
            <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-vitta-green transition-colors">Sobre Nós</button>
            <Button variant="secondary" className="!py-2 !px-6 text-xs" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Fale Conosco</Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-vitta-darkGray border-b border-white/10 p-6 flex flex-col gap-4">
            <button onClick={() => { document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="text-lg text-left">Soluções</button>
            <button onClick={() => { document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="text-lg text-left">Método</button>
            <button onClick={() => { document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="text-lg text-left">Depoimentos</button>
            <button onClick={() => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="text-lg text-left">Sobre Nós</button>
            <Button className="w-full" onClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }}>Fale Conosco</Button>
          </div>
        )}
      </nav>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-hero-gradient">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          autoPlay
          loop
          muted
          playsInline
          poster="/video-hero-poster.png"
        >
          <source src="/video-hero.webm" type="video/webm" />
        </video>

        {/* Overlay gradient to blend video with design */}
        <div className="absolute inset-0 bg-gradient-to-b from-vitta-black/60 via-transparent to-vitta-black/80 pointer-events-none" />

        {/* Abstract Background Shapes */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-vitta-cyan/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-vitta-green/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <Reveal>
            <div className="max-w-4xl">
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-8 text-center md:text-left">
                Construindo o <br />
                <span className="relative inline-block px-4">
                  <span className="absolute inset-0 bg-gradient-to-r from-vitta-green to-vitta-cyan transform -skew-x-6 rounded-lg opacity-90"></span>
                  <span className="relative text-black z-10">Futuro</span>
                </span> <br />
                da sua Empresa
              </h1>

              <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-12 leading-relaxed text-center md:text-left mx-auto md:mx-0">
                Somos a nova força em tecnologia corporativa. <br className="hidden md:block" />
                Uma equipe ágil e transparente, pronta para modernizar seu negócio sem complicação.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-start items-center mb-16">
                <Button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                  VER SERVIÇOS
                </Button>
                <Button variant="secondary" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                  CONHEÇA A VITTA HUB
                </Button>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-8 text-sm text-gray-400 uppercase tracking-widest font-semibold">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-vitta-green w-5 h-5" />
                  Segurança de Dados
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="text-vitta-green w-5 h-5" />
                  Entrega Rápida
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: VALUES */}
      <section className="py-24 bg-section-gradient border-t border-white/5 relative overflow-hidden">
        {/* Glow strip behind content */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-32 bg-vitta-green/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {VALUES.map((item, index) => (
                <div key={index} className="text-center group cursor-default">
                  <div className="font-display text-5xl md:text-6xl font-black text-white mb-2 group-hover:scale-110 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-vitta-green group-hover:to-vitta-cyan transition-all duration-300">
                    {item.title}
                  </div>
                  <div className="text-sm md:text-base tracking-[0.2em] text-gray-400 uppercase font-bold">
                    {item.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <MarqueeStrip />

      {/* SECTION 3: INTRO SERVICES */}
      <section id="services" className="pt-24 pb-8 relative" style={{ clipPath: 'inset(0 -100% -100% -100%)' }}>
        {/* Glow effect top-left */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-vitta-green/30 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-80 mix-blend-screen" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Nossos <span className="text-vitta-green">Principais</span> Serviços
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Escolhemos as soluções essenciais que toda empresa precisa para vender mais e se organizar melhor.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: SERVICES GRID */}
      <section className="pb-32 relative overflow-hidden">
        {/* Glow effect bottom-right */}
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-vitta-green/20 blur-[120px] rounded-full pointer-events-none translate-x-1/2 translate-y-1/2 opacity-60" />

        <div className="container mx-auto px-6 space-y-24 relative z-10">
          <Reveal>
            {[
              { id: "VITTA MARKETING", display: "VittaHub - Marketing" },
              { id: "VITTA TECNOLOGIA", display: "VittaHub - Tecnologia" },
              { id: "VITTA GESTÃO", display: "VittaHub - Gestão" }
            ].map((category, index) => (
              <div key={category.id} className={`relative ${index === 0 ? 'pt-0' : 'pt-12'}`}>
                {/* Section Title & Divider */}
                <div className="text-center mb-12">
                  <div className="h-[1px] w-full max-w-xs mx-auto bg-gradient-to-r from-transparent via-white/60 to-transparent mb-8"></div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    {category.display}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {SERVICES.filter(s => s.category === category.id).map((service, index) => (
                    <div key={index} className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                      <GlowingEffect
                        spread={40}
                        glow={true}
                        disabled={false}
                        proximity={64}
                        inactiveZone={0.01}
                        borderWidth={3}
                      />
                      <div className="relative flex h-full flex-col items-start justify-start gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-vitta-darkGray p-6 shadow-sm">
                        <div className="mb-2 p-3 rounded-2xl bg-white/5 text-vitta-green w-fit">
                          <service.icon size={28} />
                        </div>
                        <h3 className="font-display text-2xl font-bold mb-2">{service.title}</h3>
                        <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                          {service.description}
                        </p>
                        <Button variant="ghost" icon onClick={() => openServiceModal(service)}>SAIBA MAIS</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-16 text-center">
              <Button 
                className="text-lg px-10 py-5 shadow-[0_0_30px_rgba(0,255,133,0.3)]"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                FALAR COM UM ESPECIALISTA
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: PROCESS */}
      <section id="process" className="py-32 bg-gradient-to-b from-vitta-darkBlue to-black relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-vitta-green font-bold tracking-widest text-sm uppercase mb-4 block">NOSSO MÉTODO</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Sem <span className="text-vitta-green">letras</span> miúdas</h2>
              <p className="text-xl text-gray-400">
                Gostamos de explicar tudo o que está acontecendo.<br />
                Sem termos complicados, <span className="text-white font-bold">foco no resultado.</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {PROCESS.map((step, index) => (
                <TiltCard key={index} className="h-full">
                  <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/5 hover:bg-white/10 transition-colors text-center md:text-left h-full">
                    <div className="font-display text-6xl font-black text-white/20 mb-4 select-none">
                      0{index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-vitta-green mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-300">{step.description}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS */}
      <section id="testimonials" className="py-32 bg-vitta-black">
        <div className="container mx-auto px-6">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-16 text-center">
              Quem está <span className="text-vitta-green">crescendo</span> conosco
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, index) => (
                <div key={index} className="relative h-full rounded-[2.5rem] border-[0.75px] border-white/10 p-2 md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border-[0.75px] border-white/10 bg-vitta-darkGray p-8 md:p-10">
                    <div className="text-vitta-green mb-6">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                      </svg>
                    </div>
                    <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-1 bg-vitta-green rounded-full"></div>
                      <span className="font-bold uppercase tracking-wider text-sm text-gray-400">{t.author}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6.5: ABOUT US */}
      <AboutSection />

      {/* SECTION 7: FAQ */}
      <section className="py-24 bg-gradient-to-b from-vitta-black to-vitta-darkBlue/50">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal>
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Dúvidas Comuns</h2>

            <div className="space-y-4">
              {FAQS.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/5 rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 hover:bg-white/10"
                >
                  <button
                    className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="text-lg font-bold">{faq.question}</span>
                    {openFaqIndex === index ? (
                      <ChevronUp className="text-vitta-green" />
                    ) : (
                      <ChevronDown className="text-gray-500" />
                    )}
                  </button>
                  <div
                    className={`px-8 overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                  >
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section id="contact" className="py-32 bg-hero-gradient text-center">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="relative max-w-4xl mx-auto rounded-[3.5rem] border-[0.75px] border-white/10 p-2 md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
              />
              <div className="relative z-10 bg-card-gradient rounded-[3rem] p-12 md:p-20 border border-white/10 overflow-hidden">
                {/* Glow effect behind */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-vitta-green/5 blur-3xl pointer-events-none"></div>

                <h2 className="relative z-10 font-display text-4xl md:text-6xl font-black mb-6">
                  Tire sua <span className="text-vitta-green">ideia</span> do papel
                </h2>
                <p className="relative z-10 text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                  Converse com nossa equipe sem compromisso. <br />
                  Vamos entender seu momento e sugerir o melhor caminho.
                </p>
                <div className="relative z-10">
                  <Button 
                    className="text-lg px-10 py-5 shadow-[0_0_30px_rgba(0,255,133,0.3)]"
                    onClick={() => window.open('https://wa.me/557193618822?text=Ol%C3%A1%2C%20quero%20falar%20com%20um%20especialista%20da%20Vitta%20Hub.', '_blank')}
                  >
                    FALAR COM UM ESPECIALISTA
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9: FOOTER */}
      <Footer />

      {/* Service Modal */}
      <Modal 
        isOpen={!!selectedService} 
        onClose={closeServiceModal} 
        title={selectedService?.title || ''}
      >
        {selectedService?.details ? (
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-gray-300">
              {selectedService.details.longDescription}
            </p>
            
            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">O que inclui:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedService.details.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-400">
                    <div className="mt-1.5 min-w-[6px] h-[6px] rounded-full bg-vitta-green" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 flex justify-end">
              <Button onClick={closeServiceModal} className="w-full md:w-auto">
                Entendi
              </Button>
            </div>
          </div>
        ) : (
          <p>Detalhes em breve.</p>
        )}
      </Modal>
    </div>
  );
};

export default App;
