import { ServiceItem, ValueItem, ProcessItem, TestimonialItem, FaqItem } from './types';
import { Search, Megaphone, Target, Monitor, Bot, Settings, Layers, Users, Compass } from 'lucide-react';

export const VALUES: ValueItem[] = [
  { title: "100%", subtitle: "DE INOVAÇÃO" },
  { title: "24/7", subtitle: "COM VOCÊ" },
  { title: "Zero", subtitle: "BUROCRACIA" },
  { title: "Foco", subtitle: "NO RESULTADO" },
];

export const SERVICES: (ServiceItem & { icon: any })[] = [
  { 
    category: "VITTA MARKETING", 
    title: "Estratégia & Posicionamento de Marca", 
    description: "Marca clara, mensagem certa, crescimento consistente.",
    icon: Search,
    details: {
      longDescription: "Analisamos a marca, o mercado e a concorrência para entender o cenário real do negócio. Definimos proposta de valor, diferenciação e direcionamento estratégico de crescimento. A comunicação passa a ser clara, coerente e alinhada aos objetivos da empresa.",
      features: [
        "Análise de mercado e concorrência",
        "Definição de arquétipo e tom de voz",
        "Criação de manual da marca",
        "Estratégia de comunicação omnichannel"
      ]
    }
  },
  { 
    category: "VITTA MARKETING", 
    title: "Conteúdo & Presença Digital", 
    description: "Conteúdo que aparece, conecta e gera autoridade.",
    icon: Megaphone,
    details: {
      longDescription: "Estruturamos a presença digital da marca de forma estratégica e consistente. Criamos planejamento de conteúdo, organizamos a estética e alinhamos a linguagem ao posicionamento definido. O objetivo é gerar autoridade, reconhecimento e conexão com o público certo.",
      features: [
        "Planejamento editorial",
        "Gestão de redes sociais",
        "Copywriting persuasivo",
        "Produção de vídeos e imagens"
      ]
    }
  },
  { 
    category: "VITTA MARKETING", 
    title: "Performance, Métricas & Tráfego", 
    description: "Dados na mesa, decisões rápidas, resultado previsível.",
    icon: Target,
    details: {
      longDescription: "Gerenciamos o crescimento com base em dados e métricas claras. Definimos indicadores de performance, operamos campanhas de tráfego pago e realizamos otimizações contínuas. O resultado é crescimento previsível e mensurável.",
      features: [
        "Gestão de Google Ads e Meta Ads",
        "Otimização de conversão (CRO)",
        "Relatórios de performance detalhados",
        "Análise de ROI e ROAS"
      ]
    }
  },
  { 
    category: "VITTA TECNOLOGIA", 
    title: "Desenvolvimento de Sites, Aplicações Web e Infraestrutura", 
    description: "Sites criativos, apps feitos sob medida e base tecnológica pronta pra escalar o seu negócio.",
    icon: Monitor,
    details: {
      longDescription: "Desenvolvemos sistemas, sites, dashboards e soluções em cloud de forma segura e escalável. Estruturamos a base tecnológica do negócio para sustentar crescimento e performance. Garantimos estabilidade, segurança e suporte técnico contínuo.",
      features: [
        "Desenvolvimento Full Stack",
        "Sites responsivos e otimizados (SEO)",
        "APIs e integrações de sistemas",
        "Hospedagem e manutenção segura"
      ]
    }
  },
  { 
    category: "VITTA TECNOLOGIA", 
    title: "Inteligência Artificial aplicada a negócios", 
    description: "Inteligência artificial (IA) como aliada estratégica no seu negócio, para tomada de decisões e insights.",
    icon: Bot,
    details: {
      longDescription: "Implementamos soluções de IA integradas à rotina da empresa, agentes inteligentes para tarefas e/ou atendimento ao cliente. A IA atua em vendas, atendimento e operações de análise, aumentando produtividade e eficiência. O foco é aplicação prática, não experimental.",
      features: [
        "Agentes inteligentes para atendimento",
        "Análise preditiva de dados",
        "Automação de fluxos de trabalho",
        "Integração com modelos de IA"
      ]
    }
  },
  { 
    category: "VITTA TECNOLOGIA", 
    title: "Automação & Integração de Processos", 
    description: "Menos esforço manual, mais operação rodando sozinha.",
    icon: Settings,
    details: {
      longDescription: "Mapeamos processos e criamos workflows automatizados que reduzem retrabalho e erros operacionais. Integramos sistemas para garantir fluidez entre áreas e dados centralizados. A operação se torna mais rápida, organizada e escalável.",
      features: [
        "Integração via API e Webhooks",
        "Automação de CRM e Marketing",
        "Fluxos de trabalho personalizados",
        "Sincronização de dados entre plataformas"
      ]
    }
  },
  { 
    category: "VITTA GESTÃO", 
    title: "Estruturação Operacional & Autonomia", 
    description: "Processos claros, time independente, gestor livre.",
    icon: Layers,
    details: {
      longDescription: "Organizamos processos, rotinas e responsabilidades para dar previsibilidade à operação. Reduzimos dependência do gestor e criamos autonomia operacional. A empresa passa a funcionar de forma mais eficiente e estruturada.",
      features: [
        "Mapeamento e otimização de processos",
        "Criação de POPs (Procedimentos Operacionais Padrão)",
        "Definição de organograma e responsabilidades",
        "Implementação de ferramentas de gestão"
      ]
    }
  },
  { 
    category: "VITTA GESTÃO", 
    title: "Cultura Organizacional & Gestão de Pessoas", 
    description: "Pessoas alinhadas, ambiente saudável, entrega alta.",
    icon: Users,
    details: {
      longDescription: "Atuamos no fortalecimento da cultura organizacional por meio de comunicação clara e mediação de conflitos. Criamos ambientes mais justos, saudáveis e produtivos. Pessoas alinhadas entregam mais e geram menos desgaste.",
      features: [
        "Diagnóstico de clima organizacional",
        "Planos de carreira e desenvolvimento (PDI)",
        "Rituais de cultura e feedback",
        "Recrutamento e seleção estratégico"
      ]
    }
  },
  { 
    category: "VITTA GESTÃO", 
    title: "Planejamento Estratégico & Bem-estar", 
    description: "Crescimento com direção, equilíbrio e performance.",
    icon: Compass,
    details: {
      longDescription: "Alinhamos metas, prioridades e pessoas à estratégia do negócio. Estruturamos rotinas e indicadores que sustentam crescimento contínuo. O foco é performance com equilíbrio e visão de longo prazo.",
      features: [
        "Definição de OKRs e KPIs",
        "Planejamento financeiro e orçamentário",
        "Mentoria para lideranças",
        "Programas de bem-estar corporativo"
      ]
    }
  },
];

export const PROCESS: ProcessItem[] = [
  { title: "Diagnóstico", description: "Entendemos o que você precisa." },
  { title: "Planejamento", description: "Desenhamos a solução ideal." },
  { title: "Mão na Massa", description: "Construímos para você." },
  { title: "Entrega e Revisão", description: "Garantimos o resultado final." },
  { title: "Acompanhamento", description: "Nos mantemos sempre perto." },
];

export const TESTIMONIALS: TestimonialItem[] = [
  { quote: "O meu fluxo de trabalho estava pesado, de modo que não estava dando conta. Contratar a Vitta Hub facilitou a nossa demanda.", author: "Carlos Mendes" },
  { quote: "Precisávamos de um sistema interno e o projeto ficou perfeito. Hoje temos muito mais organização e clareza em nossas atividades.", author: "Fernanda Leite" },
  { quote: "O atendimento é incrível. Sempre que preciso, somos atendidos rapidamente. O sistema é super confiável.", author: "Roberta Silva" },
];

export const FAQS: FaqItem[] = [
  { question: "Não entendo de tecnologia, a Vitta é para mim?", answer: "Com certeza. Nossa missão é descomplicar. Nós cuidamos da parte técnica para que você foque apenas no crescimento do seu negócio." },
  { question: "Vocês atendem empresas pequenas?", answer: "Sim! Temos planos escaláveis que se adaptam desde startups e pequenos negócios até grandes corporações." },
  { question: "Como funciona o pagamento?", answer: "Trabalhamos com modelos flexíveis, incluindo projetos pontuais e contratos recorrentes, dependendo da sua necessidade." },
  { question: "Quanto tempo demora para fazer um site?", answer: "O prazo varia conforme a complexidade, mas nossos projetos institucionais costumam ser entregues em média entre 15 a 30 dias." },
];