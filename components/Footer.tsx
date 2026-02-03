import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';

const InteractiveFooterLogo = () => {
  const text = "VITTA HUB";
  const startColor = { r: 0, g: 255, b: 133 }; // #00FF85
  const endColor = { r: 0, g: 217, b: 255 };   // #00D9FF
  
  const letters = text.split('');
  
  const getInterpolatedColor = (index: number, total: number) => {
    const ratio = index / (total - 1);
    const r = Math.round(startColor.r + (endColor.r - startColor.r) * ratio);
    const g = Math.round(startColor.g + (endColor.g - startColor.g) * ratio);
    const b = Math.round(startColor.b + (endColor.b - startColor.b) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="mt-12 w-full overflow-hidden select-none relative pb-10">
      {/* Base Layer: Original Gradient Text */}
      <h2 
        className="text-[18vw] font-display font-black leading-none text-center tracking-tighter whitespace-nowrap text-[#011f15]"
      >
        {text}
      </h2>

      {/* Interactive Layer: Individual Letters */}
      <div className="absolute inset-0 flex justify-center items-start w-full h-full pointer-events-auto">
        <div className="flex justify-center items-center whitespace-nowrap">
          {letters.map((char, index) => {
             // Handle space
             if (char === ' ') {
                return <span key={index} className="text-[18vw] font-display font-black leading-none tracking-tighter">&nbsp;</span>;
             }

             const color = getInterpolatedColor(index, letters.length);
             
             return (
               <span 
                 key={index}
                 className="text-[18vw] font-display font-black leading-none tracking-tighter transition-all duration-300 ease-out hover:opacity-100 opacity-0 cursor-pointer"
                 style={{ 
                   color: color,
                   textShadow: `0 0 30px ${color}, 0 0 60px ${color}`
                 }}
               >
                 {char}
               </span>
             );
          })}
        </div>
      </div>
    </div>
  );
};

export const Footer = () => {
  // Check if we are on the home page to decide link behavior
  const isHome = window.location.pathname === '/';

  const getLink = (hash: string) => {
    return isHome ? hash : `/${hash}`;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (isHome) {
      e.preventDefault();
      const element = document.getElementById(id.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10 text-sm">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Col 1 */}
          <div>
            <div 
              className="flex items-center gap-3 mb-6 cursor-pointer"
              onClick={() => {
                if (isHome) {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  window.location.href = '/';
                }
              }}
            >
              <img src="/android-chrome-192x192.png" alt="Vitta Hub Logo" className="w-10 h-10 object-contain" />
              <div className="text-2xl font-display font-bold tracking-tighter">
                VITTA <span className="text-transparent bg-clip-text bg-gradient-to-r from-vitta-green to-vitta-cyan">HUB</span>
              </div>
            </div>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Inovação e tecnologia para empresas brasileiras. Transformando negócios através da inteligência digital.
            </p>
          </div>

          {/* Col 2 */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Soluções</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href={getLink("#services")} onClick={(e) => handleNavClick(e, "#services")} className="hover:text-vitta-green transition-colors">Marketing</a></li>
                <li><a href={getLink("#services")} onClick={(e) => handleNavClick(e, "#services")} className="hover:text-vitta-green transition-colors">Tecnologia</a></li>
                <li><a href={getLink("#services")} onClick={(e) => handleNavClick(e, "#services")} className="hover:text-vitta-green transition-colors">Gestão</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Institucional</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href={getLink("#about")} onClick={(e) => handleNavClick(e, "#about")} className="hover:text-vitta-green transition-colors">Sobre nós</a></li>
                <li><a href={getLink("#testimonials")} onClick={(e) => handleNavClick(e, "#testimonials")} className="hover:text-vitta-green transition-colors">Depoimentos</a></li>
                <li><a href={getLink("#contact")} onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-vitta-green transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Social</h4>
            <div className="flex gap-4 mb-8">
              <a 
                href="https://www.instagram.com/vittahubgestao/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-vitta-green hover:text-black transition-all"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://wa.me/557193618822?text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%20da%20Vitta%20Hub%21" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-vitta-green hover:text-black transition-all"
              >
                <MessageCircle size={18} />
              </a>
            </div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Segurança</h4>
            <ul className="space-y-2 text-gray-500 text-xs">
              <li><Link to="/lgpd" className="hover:text-white transition-colors">LGPD e termos</Link></li>
              <li><Link to="/privacidade" className="hover:text-white transition-colors">Privacidade Dados</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs relative z-10">
          <div>
            Bahia - Brasil | contato@vittahubgestao.com.br
          </div>
          <div>
            © 2026 Vitta Hub. Todos os direitos reservados.
          </div>
        </div>
      </div>
      
      <InteractiveFooterLogo />
    </footer>
  );
};
