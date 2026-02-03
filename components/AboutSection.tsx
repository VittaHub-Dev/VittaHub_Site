import React from 'react';
import { Reveal } from './ui/Reveal';

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-hero-gradient relative overflow-hidden">
      {/* Background elements to match design system */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-1/3 bg-vitta-green/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Left Side: Text Content */}
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8 text-center md:text-left">
                Sobre <span className="text-vitta-green">Nós</span>
              </h2>
              
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed text-center md:text-left">
                <p>
                  A Vitta Hub é um hub estratégico formado por uma equipe multidisciplinar especializada em tecnologia, marketing, gestão e área comercial. Atuamos de forma integrada para desenvolver soluções inovadoras, eficientes e orientadas a resultados, conectando estratégia, execução e performance.
                </p>
                <p>
                  Utilizamos o desenvolvimento tecnológico, a inteligência de dados e estratégias de marketing e gestão comercial para estruturar processos, fortalecer marcas e impulsionar o crescimento sustentável dos negócios. Nosso foco está em criar soluções personalizadas, alinhadas aos objetivos de cada projeto, com acompanhamento contínuo e visão de longo prazo.
                </p>
                <p>
                  No Vitta Hub, transformamos ideias em estratégias sólidas e resultados reais, atuando como parceiros no desenvolvimento, posicionamento e expansão de negócios.
                </p>
              </div>
            </div>

            {/* Right Side: Image */}
            <div className="relative flex justify-center md:justify-end">
              <div className="relative w-full max-w-md md:mr-[120px]">
                {/* Glow effect behind logo */}
                <div className="absolute inset-0 bg-gradient-to-tr from-vitta-green/20 to-vitta-cyan/20 blur-3xl rounded-full opacity-40" />
                
                <img 
                  src="/Logo_SF.webp" 
                  alt="Logo Vitta Hub" 
                  className="relative z-10 w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                />
                
                {/* Smoke/Shadow effect below */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-16 bg-vitta-green/20 blur-2xl rounded-[100%] pointer-events-none" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
