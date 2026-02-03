import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

import { Footer } from '../components/Footer';
import CustomCursor from '../components/ui/CustomCursor';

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

const LGPDPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    const title = 'LGPD e Termos de Uso | Vitta Hub';
    const description = 'Leia os termos de uso e informações sobre LGPD da Vitta Hub, com direitos do titular, bases legais e canais de contato.';
    const url = 'https://vittahubgestao.com.br/lgpd';
    const image = 'https://vittahubgestao.com.br/android-chrome-192x192.png';

    document.title = title;
    setMetaTag({ name: 'description' }, description);
    setMetaTag({ property: 'og:site_name' }, 'Vitta Hub');
    setMetaTag({ property: 'og:title' }, title);
    setMetaTag({ property: 'og:description' }, description);
    setMetaTag({ property: 'og:type' }, 'article');
    setMetaTag({ property: 'og:url' }, url);
    setMetaTag({ property: 'og:image' }, image);
    setMetaTag({ property: 'og:locale' }, 'pt_BR');
    setMetaTag({ name: 'twitter:card' }, 'summary_large_image');
    setMetaTag({ name: 'twitter:title' }, title);
    setMetaTag({ name: 'twitter:description' }, description);
    setMetaTag({ name: 'twitter:image' }, image);
    setLinkTag('canonical', url);
  }, []);

  return (
    <div className="min-h-screen font-sans text-white bg-vitta-black cursor-none">
      <CustomCursor />
      <nav className="fixed top-0 w-full z-50 bg-vitta-black/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link 
            to="/" 
            className="flex items-center gap-3"
            onClick={() => window.scrollTo(0, 0)}
          >
            <img src="/android-chrome-192x192.png" alt="Vitta Hub Logo" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            <div className="text-2xl font-display font-bold tracking-tighter">
              VITTA <span className="text-transparent bg-clip-text bg-gradient-to-r from-vitta-green to-vitta-cyan">HUB</span>
            </div>
          </Link>
          <Link 
            to="/" 
            className="text-sm font-medium text-gray-300 hover:text-vitta-green transition-colors"
            onClick={() => window.scrollTo(0, 0)}
          >
            Voltar ao Início
          </Link>
        </div>
      </nav>

      <main className="pt-24 pb-20 bg-hero-gradient min-h-screen">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-12">
            <span className="text-vitta-green font-bold tracking-widest text-sm uppercase mb-4 block">Legal</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              LGPD e Termos de Uso
            </h1>
            <p className="text-gray-400 text-lg">
              Última atualização: Janeiro de 2026
            </p>
          </div>

          <div className="space-y-8">
            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">1. O que é a LGPD</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Lei Geral de Proteção de Dados (LGPD), Lei nº 13.709/2018, é a legislação brasileira que regula o tratamento de dados pessoais, tanto no meio digital quanto no físico. A lei estabelece regras claras sobre a coleta, armazenamento, uso e compartilhamento de dados, garantindo maior transparência e controle aos titulares sobre suas informações.
              </p>
              <p className="text-gray-300 leading-relaxed">
                A Vitta Hub está comprometida em cumprir todas as disposições da LGPD, assegurando que os dados de nossos clientes e usuários sejam tratados com segurança, privacidade e respeito aos direitos previstos em lei.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">2. Aceitação dos Termos</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Ao utilizar nossos serviços, acessar nosso site ou fornecer qualquer tipo de informação pessoal à Vitta Hub, você concorda com estes Termos de Uso e com nossa Política de Privacidade. Se você não concordar com qualquer parte destes termos, por favor, não utilize nossos serviços.
              </p>
              <p className="text-gray-300 leading-relaxed">
                A Vitta Hub reserva-se o direito de modificar estes termos a qualquer momento. As alterações entrarão em vigor imediatamente após sua publicação neste site. Recomendamos que você revise periodicamente estes termos.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">3. Dados que Coletamos</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p><strong className="text-white">Dados Fornecidos Voluntariamente:</strong></p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Nome completo</li>
                  <li>E-mail</li>
                  <li>Telefone/WhatsApp</li>
                  <li>Nome da empresa</li>
                  <li>CNPJ (quando aplicável)</li>
                  <li>Informações sobre projetos e necessidades</li>
                </ul>
                <p className="mt-4"><strong className="text-white">Dados Coletados Automaticamente:</strong></p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Endereço IP</li>
                  <li>Tipo de navegador e sistema operacional</li>
                  <li>Páginas visitadas e tempo de navegação</li>
                  <li>Dispositivo utilizado</li>
                  <li>Geolocalização aproximada</li>
                </ul>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">4. Finalidade do Tratamento de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Utilizamos seus dados pessoais para as seguintes finalidades, em conformidade com os artigos da LGPD:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-3 text-gray-300">
                <li><strong className="text-white">Execução de Contrato:</strong> Fornecer os serviços contratados e gerenciar nossa relação comercial</li>
                <li><strong className="text-white">Comunicação:</strong> Enviar informações sobre serviços, atualizações e promoções (com seu consentimento)</li>
                <li><strong className="text-white">Melhoria dos Serviços:</strong> Analisar dados para aprimorar nossos produtos e experiências</li>
                <li><strong className="text-white">Segurança:</strong> Proteger nossos sistemas e usuários contra fraudes e acessos não autorizados</li>
                <li><strong className="text-white">Cumprimento de Obrigações Legais:</strong> Atender a requerimentos de autoridades competentes</li>
              </ul>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">5. Base Legal para o Tratamento</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                O tratamento de dados pessoais pela Vitta Hub é realizado com base em uma ou mais das hipóteses previstas no Art. 7º da LGPD:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-3 text-gray-300">
                <li><strong className="text-white">Consentimento:</strong> Quando você autoriza expressamente o uso de seus dados</li>
                <li><strong className="text-white">Execução de Contrato:</strong> Quando necessário para cumprir obrigações contratuais</li>
                <li><strong className="text-white">Obrigação Legal:</strong> Quando exigido por lei ou regulamentação</li>
                <li><strong className="text-white">Legítimo Interesse:</strong> Quando necessário para legítimos interesses da empresa, respeitando seus direitos</li>
              </ul>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">6. Seus Direitos como Titular</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                De acordo com o Art. 18 da LGPD, você tem os seguintes direitos sobre seus dados pessoais:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-3 text-gray-300">
                <li><strong className="text-white">Confirmação:</strong> Confirmar se seus dados estão sendo tratados</li>
                <li><strong className="text-white">Acesso:</strong> Acessar seus dados pessoais</li>
                <li><strong className="text-white">Correção:</strong> Solicitar a correção de dados incompletos, inexatos ou desatualizados</li>
                <li><strong className="text-white">Eliminação:</strong> Solicitar a exclusão de seus dados (nos casos permitidos por lei)</li>
                <li><strong className="text-white">Portabilidade:</strong> Solicitar a transferência de seus dados para outro fornecedor</li>
                <li><strong className="text-white">Informação:</strong> Ser informado sobre compartilhamento de seus dados</li>
                <li><strong className="text-white">Revogação:</strong> Revogar o consentimento a qualquer momento</li>
                <li><strong className="text-white">Oposição:</strong> Opor-se ao tratamento de seus dados</li>
              </ul>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">7. Compartilhamento de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Vitta Hub não vende seus dados pessoais. Podemos compartilhar suas informações apenas nas seguintes situações:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-3 text-gray-300">
                <li><strong className="text-white">Parceiros de Serviços:</strong> Com empresas que nos auxiliam na prestação de serviços (ex: ferramentas de e-mail, sistemas de pagamento)</li>
                <li><strong className="text-white">Obrigação Legal:</strong> Quando exigido por lei, ordem judicial ou autoridade competente</li>
                <li><strong className="text-white">Fusão ou Aquisição:</strong> Em caso de fusão, venda ou reestruturação da empresa</li>
                <li><strong className="text-white">Com seu Consentimento:</strong> Quando você autoriza expressamente o compartilhamento</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                Todos os nossos parceiros são selecionados com rigor e devem cumprir requisitos de segurança e proteção de dados.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">8. Segurança dos Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acessos não autorizados, destruição, perda, alteração, comunicação ou difusão acidental ou ilícita.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                Entre as medidas implementadas, incluem-se:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2 text-gray-300">
                <li>Criptografia de dados em trânsito e em repouso</li>
                <li>Controle de acesso restrito e hierarquizado</li>
                <li>Monitoramento constante de sistemas</li>
                <li>Backups regulares e seguros</li>
                <li>Políticas internas de segurança da informação</li>
                <li>Treinamento da equipe sobre LGPD e privacidade</li>
              </ul>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">9. Retenção de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, conforme descrito nestes termos, respeitando os prazos legais de retenção.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Após o término do período de retenção, seus dados serão eliminados de forma segura ou anonimizados, impossibilitando sua identificação.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">10. Contato e Canal LGPD</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Para exercer seus direitos como titular de dados, fazer perguntas sobre nossa política de privacidade ou reportar incidentes de segurança, entre em contato através do nosso Canal LGPD:
              </p>
              <div className="bg-vitta-darkGray rounded-xl p-6 mt-4">
                <div className="space-y-3">
                  <p className="flex items-center gap-3 text-gray-300">
                    <strong className="text-white">E-mail:</strong> <a href="mailto:lgpd@vittahubgestao.com.br" className="text-vitta-green hover:underline">lgpd@vittahubgestao.com.br</a>
                  </p>
                  <p className="flex items-center gap-3 text-gray-300">
                    <strong className="text-white">Telefone/WhatsApp:</strong> <a href="tel:+5571999999999" className="text-vitta-green hover:underline">(71) 99999-9999</a>
                  </p>
                  <p className="flex items-center gap-3 text-gray-300">
                    <strong className="text-white">Endereço:</strong> Bahia - Brasil
                  </p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mt-4">
                Respondemos a todas as solicitações em até 15 (quinze) dias úteis, conforme estabelece a LGPD.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">11. Alterações nestes Termos</h2>
              <p className="text-gray-300 leading-relaxed">
                A Vitta Hub pode atualizar estes Termos de Uso periodicamente para refletir mudanças em nossas práticas de negócios, legislação aplicável ou tecnologia. Recomendamos que você revise esta página regularmente para estar ciente de qualquer alteração. O uso continuado de nossos serviços após a publicação de alterações constitui aceitação dos termos atualizados.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">12. Disposições Gerais</h2>
              <ul className="list-disc list-inside ml-4 space-y-3 text-gray-300">
                <li>Estes termos constituem o acordo integral entre você e a Vitta Hub</li>
                <li>A falha da Vitta Hub em exigir o cumprimento de qualquer termo não constitui renúncia a tal direito</li>
                <li>Se qualquer parte destes termos for considerada inválida ou inexequível, as partes restantes permanecerão válidas</li>
                <li>Estes termos são regidos pelas leis da República Federativa do Brasil</li>
                <li>Quaisquer disputas serão resolvidas no foro da comarca de Salvador, Bahia</li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LGPDPage;
