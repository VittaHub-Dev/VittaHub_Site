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

const PrivacidadePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    const title = 'Política de Privacidade | Vitta Hub';
    const description = 'Conheça a Política de Privacidade da Vitta Hub e saiba como coletamos, usamos e protegemos dados pessoais.';
    const url = 'https://vittahubgestao.com.br/privacidade';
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
              Política de Privacidade
            </h1>
            <p className="text-gray-400 text-lg">
              Última atualização: Janeiro de 2026
            </p>
          </div>

          <div className="space-y-8">
            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">1. Introdução e Compromisso</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Vitta Hub valoriza a sua privacidade e está comprometida em proteger seus dados pessoais. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações, em conformidade com a Lei Geral de Proteção de Dados (LGPD) - Lei nº 13.709/2018.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Entendemos que a confiança é fundamental para qualquer relacionamento comercial. Por isso, somos transparentes sobre nossas práticas de dados e dedicados a oferecer a você controle sobre suas informações pessoais.
              </p>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">2. Definições Importantes</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Para facilitar a compreensão desta política, adotamos as seguintes definições alinhadas com a LGPD:
              </p>
              <div className="space-y-4">
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Dados Pessoais:</strong>
                  <p className="text-gray-300 mt-2">Qualquer informação relacionada a pessoa natural identificada ou identificável (ex: nome, e-mail, telefone, CPF, endereço).</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Dados Pessoais Sensíveis:</strong>
                  <p className="text-gray-300 mt-2">Dados sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato, saúde, vida sexual, biometria, entre outros.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Titular:</strong>
                  <p className="text-gray-300 mt-2">Pessoa natural a quem se referem os dados pessoais.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Tratamento:</strong>
                  <p className="text-gray-300 mt-2">Toda ação realizada com dados pessoais, como coleta, armazenamento, consulta, uso, compartilhamento, arquivamento, entre outros.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Controlador:</strong>
                  <p className="text-gray-300 mt-2">Pessoa natural ou jurídica que toma as decisões sobre o tratamento de dados pessoais (no caso, a Vitta Hub).</p>
                </div>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">3. Coleta de Dados</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">3.1. Dados Coletados Diretamente</h3>
                  <p className="text-gray-300 leading-relaxed mb-3">Coletamos informações que você nos fornece voluntariamente quando:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-gray-300">
                    <li>Preenche formulários de contato em nosso site</li>
                    <li>Se comunica conosco por e-mail, telefone ou WhatsApp</li>
                    <li>Solicita orçamentos ou informações sobre serviços</li>
                    <li>Contrata nossos serviços</li>
                    <li>Participa de eventos ou webinars promovidos por nós</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">3.2. Dados Coletados Automaticamente</h3>
                  <p className="text-gray-300 leading-relaxed mb-3">Quando você acessa nosso site, podemos coletar automaticamente:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-gray-300">
                    <li>Endereço IP e informações de conexão</li>
                    <li>Tipo de navegador, versão e sistema operacional</li>
                    <li>Páginas visitadas, tempo de navegação e cliques</li>
                    <li>Dispositivo utilizado (desktop, mobile, tablet)</li>
                    <li>Referência de origem (site de onde veio)</li>
                    <li>Cookies e tecnologias similares</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">3.3. Dados Coletados de Terceiros</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Em alguns casos, podemos receber informações de parceiros comerciais, quando você autoriza o compartilhamento. Sempre que isso ocorrer, informaremos a origem dos dados e a finalidade do tratamento.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">4. Uso de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Utilizamos seus dados pessoais apenas para finalidades específicas e legítimas, conforme estabelece a LGPD:
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div>
                    <strong className="text-white">Prestação de Serviços</strong>
                    <p className="text-gray-300 mt-1">Para fornecer os serviços contratados e gerenciar nossa relação comercial com você.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div>
                    <strong className="text-white">Comunicação</strong>
                    <p className="text-gray-300 mt-1">Para responder suas solicitações, enviar atualizações sobre serviços e, com seu consentimento, informações sobre novidades e promoções.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div>
                    <strong className="text-white">Melhoria e Desenvolvimento</strong>
                    <p className="text-gray-300 mt-1">Para analisar dados de uso, entender preferências e aprimorar nossos produtos e serviços.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div>
                    <strong className="text-white">Segurança</strong>
                    <p className="text-gray-300 mt-1">Para proteger nossos sistemas, usuários e prevenir fraudes e acessos não autorizados.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div>
                    <strong className="text-white">Cumprimento Legal</strong>
                    <p className="text-gray-300 mt-1">Para cumprir obrigações legais, regulatórias ou responder a requisições de autoridades.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div>
                    <strong className="text-white">Marketing (com consentimento)</strong>
                    <p className="text-gray-300 mt-1">Para enviar comunicações de marketing quando você expressamente autoriza.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">5. Base Legal do Tratamento</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                O tratamento de dados pessoais pela Vitta Hub é realizado com base nas hipóteses previstas no Art. 7º da LGPD:
              </p>
              <div className="space-y-4">
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Consentimento (Art. 7º, I)</strong>
                  <p className="text-gray-300 mt-2">Quando você autoriza expressamente o tratamento de seus dados para finalidades específicas.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Execução de Contrato (Art. 7º, V)</strong>
                  <p className="text-gray-300 mt-2">Quando necessário para cumprir obrigações decorrentes de contrato ou procedimentos pré-contratuais.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Obrigação Legal (Art. 7º, II)</strong>
                  <p className="text-gray-300 mt-2">Quando exigido por lei, regulamento ou decisão judicial.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Legítimo Interesse (Art. 7º, IX)</strong>
                  <p className="text-gray-300 mt-2">Quando necessário para legítimos interesses da empresa, desde que respeitados seus direitos e expectativas.</p>
                </div>
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <strong className="text-white">Exercício Regular de Direitos (Art. 7º, VI)</strong>
                  <p className="text-gray-300 mt-2">Em processos judiciais, administrativos ou arbitrais.</p>
                </div>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">6. Compartilhamento de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Vitta Hub não vende, aluga ou comercializa seus dados pessoais. Compartilhamos informações apenas nas situações descritas abaixo:
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">6.1. Parceiros e Fornecedores</h3>
                  <p className="text-gray-300 leading-relaxed mb-2">Podemos compartilhar dados com terceiros que nos auxiliam na prestação de serviços, como:</p>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-gray-300">
                    <li>Ferramentas de e-mail e comunicação</li>
                    <li>Sistemas de pagamento e processamento</li>
                    <li>Serviços de hospedagem e infraestrutura</li>
                    <li>Ferramentas de análise e métricas</li>
                    <li>Consultores e parceiros de negócios</li>
                  </ul>
                  <p className="text-gray-300 leading-relaxed mt-2">Todos os parceiros são selecionados criteriosamente e devem cumprir requisitos rigorosos de segurança e proteção de dados.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">6.2. Autoridades Governamentais</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Podemos compartilhar dados quando exigido por lei, ordem judicial ou requisição de autoridades competentes, sempre dentro dos limites da legislação.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">6.3. Fusões e Aquisições</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Em caso de fusão, venda, reestruturação ou transferência de negócios, seus dados podem ser transferidos como parte da transação. Você será informado previamente sobre qualquer alteração.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">6.4. Com seu Consentimento</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Quando você autoriza expressamente o compartilhamento de seus dados para finalidades específicas.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">7. Seus Direitos como Titular</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                De acordo com o Art. 18 da LGPD, você tem os seguintes direitos sobre seus dados pessoais:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Confirmação e Acesso</strong>
                    <p className="text-gray-300 mt-1">Confirmar se tratamos seus dados e acessá-los de forma clara e completa.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Correção</strong>
                    <p className="text-gray-300 mt-1">Solicitar correção de dados incompletos, inexatos ou desatualizados.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Eliminação</strong>
                    <p className="text-gray-300 mt-1">Solicitar a exclusão de seus dados (quando aplicável, nos termos da lei).</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Portabilidade</strong>
                    <p className="text-gray-300 mt-1">Solicitar a transferência de seus dados a outro fornecedor de serviço.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Informação</strong>
                    <p className="text-gray-300 mt-1">Ser informado sobre compartilhamento de seus dados com terceiros.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Revogação de Consentimento</strong>
                    <p className="text-gray-300 mt-1">Revogar o consentimento a qualquer momento, sem prejuízo a tratamentos anteriores.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Oposição</strong>
                    <p className="text-gray-300 mt-1">Opor-se ao tratamento de seus dados em situações específicas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div>
                    <strong className="text-white">Revisão de Decisões</strong>
                    <p className="text-gray-300 mt-1">Solicitar revisão de decisões automatizadas que afetem seus interesses.</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-vitta-darkGray rounded-xl border-l-4 border-vitta-green">
                <p className="text-gray-300">
                  <strong className="text-white">Como exercer seus direitos:</strong> Entre em contato com nosso Canal LGPD através do e-mail <a href="mailto:lgpd@vittahub.com.br" className="text-vitta-green hover:underline">lgpd@vittahub.com.br</a>. Responderemos em até 15 (quinze) dias úteis.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">8. Segurança da Informação</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Vitta Hub adota medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acessos não autorizados, destruição, perda, alteração, comunicação ou difusão.
              </p>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white mb-2">Medidas de Segurança Implementadas:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-vitta-darkGray rounded-xl p-4">
                    <p className="text-gray-300 mt-2"><strong className="text-white">Criptografia</strong><br />Dados criptografados em trânsito e em repouso</p>
                  </div>
                  <div className="bg-vitta-darkGray rounded-xl p-4">
                    <p className="text-gray-300 mt-2"><strong className="text-white">Controle de Acesso</strong><br />Acesso restrito e hierarquizado</p>
                  </div>
                  <div className="bg-vitta-darkGray rounded-xl p-4">
                    <p className="text-gray-300 mt-2"><strong className="text-white">Monitoramento</strong><br />Monitoramento constante de sistemas</p>
                  </div>
                  <div className="bg-vitta-darkGray rounded-xl p-4">
                    <p className="text-gray-300 mt-2"><strong className="text-white">Backup Regular</strong><br />Cópias de segurança automáticas</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Apesar de todos os nossos esforços, nenhum sistema de segurança é 100% invulnerável. Recomendamos que você também adote boas práticas de segurança, como manter suas senhas em sigilo e evitar compartilhar informações sensíveis em canais inseguros.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">9. Retenção de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, salvo disposição legal ou regulatória que exija retenção por período mais longo.
              </p>
              <div className="space-y-4">
                <div className="bg-vitta-darkGray rounded-xl p-4">
                  <h3 className="font-bold text-white mb-2">Critérios de Retenção</h3>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-gray-300">
                    <li>Dados de clientes: Retidos durante o relacionamento comercial</li>
                    <li>Dados contábeis: Retidos por 5 anos (obrigação fiscal)</li>
                    <li>Dados de marketing: Retidos enquanto houver consentimento ativo</li>
                    <li>Dados de leads: Retidos por até 12 meses após último contato</li>
                  </ul>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Ao término do período de retenção, os dados são anonimizados ou eliminados de forma segura, impossibilitando sua identificação.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">10. Transferência Internacional de Dados</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Vitta Hub não realiza transferências internacionais de dados pessoais. Todas as informações coletadas são armazenadas e processadas em servidores localizados em território brasileiro, garantindo conformidade com a LGPD.
              </p>
              <div className="bg-vitta-darkGray rounded-xl p-4">
                <p className="text-gray-300">
                  <strong className="text-white">Nota:</strong> Caso venhamos a realizar transferências internacionais futuramente, você será devidamente informado e todas as medidas legais necessárias serão adotadas para garantir a proteção de seus dados.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">11. Cookies e Tecnologias Similares</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Utilizamos cookies e tecnologias similares para melhorar sua experiência de navegação, analisar o tráfego do site e entender como nossos serviços são utilizados.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Tipos de Cookies Utilizados:</h3>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-gray-300">
                    <li><strong className="text-white">Cookies Essenciais:</strong> Necessários para o funcionamento do site</li>
                    <li><strong className="text-white">Cookies de Desempenho:</strong> Coletam informações sobre uso do site</li>
                    <li><strong className="text-white">Cookies de Funcionalidade:</strong> Recordam suas preferências</li>
                  </ul>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Você pode configurar seu navegador para recusar cookies, mas isso pode afetar a funcionalidade do site. Para mais informações sobre cookies, consulte a seção de Política de Cookies.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">12. Menores de Idade</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Não coletamos intencionalmente dados pessoais de menores de 18 anos. Se tomarmos conhecimento de que dados de menor foram coletados sem consentimento dos pais ou responsáveis legais, tomaremos medidas imediatas para eliminar essas informações.
              </p>
              <div className="bg-vitta-darkGray rounded-xl p-4">
                <p className="text-gray-300">
                  <strong className="text-white">Para pais e responsáveis:</strong> Caso você tenha motivo para acreditar que coletamos informações de seu filho sem consentimento, entre em contato conosco para que possamos tomar as providências necessárias.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">13. Alterações desta Política</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas de dados, legislação aplicável ou por outras razões comerciais.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Como você será informado:</h3>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-gray-300">
                    <li>Através de aviso destacado em nosso site</li>
                    <li>Por e-mail, quando você tiver cadastro conosco</li>
                    <li>Atualização da data de "Última Atualização" no topo desta página</li>
                  </ul>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Recomendamos que você revise esta política periodicamente para se manter informado sobre como protegemos seus dados.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">14. Contato</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Para dúvidas, reclamações ou exercícios de direitos previstos nesta política, entre em contato conosco:
              </p>
              <div className="space-y-4">
                <div className="bg-vitta-darkGray rounded-xl p-6">
                  <h3 className="font-bold text-white mb-4">Vitta Hub - DPO (Encarregado de Proteção de Dados)</h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong className="text-white">E-mail:</strong> <a href="mailto:lgpd@vittahub.com.br" className="text-vitta-green hover:underline">lgpd@vittahubgestao.com.br</a></p>
                    <p><strong className="text-white">Site:</strong> <Link to="/" className="text-vitta-green hover:underline">www.vittahubgestao.com.br</Link></p>
                    <p><strong className="text-white">Endereço:</strong> Bahia - Brasil</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Responderemos às suas solicitações em até 15 (quinze) dias úteis, conforme estabelece a LGPD. Em casos mais complexos, o prazo pode ser estendido mediante justificativa.
                </p>
              </div>
            </section>

            <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold text-vitta-green mb-4 font-display">15. Disposições Finais</h2>
              <ul className="list-disc list-inside ml-4 space-y-3 text-gray-300">
                <li>Esta política constitui parte integral dos nossos Termos de Uso</li>
                <li>Em caso de conflito entre esta política e os Termos de Uso, prevalecerá a disposição mais favorável ao titular de dados</li>
                <li>O uso contínuo de nossos serviços após alterações nesta política constitui aceitação dos termos atualizados</li>
                <li>Esta política é regida pelas leis da República Federativa do Brasil, especialmente a LGPD</li>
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

export default PrivacidadePage;
