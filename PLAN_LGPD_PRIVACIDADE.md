# Plano de Implementação - Páginas de LGPD e Privacidade

## 1. Análise da Estrutura do Projeto

### Stack Tecnológica
- **Framework**: React 19.2.3 com TypeScript
- **Build Tool**: Vite 6.2.0
- **Estilização**: TailwindCSS 3.4.17
- **Animações**: Motion (Framer Motion wrapper)
- **Ícones**: Lucide React

### Design System Identificado

#### Paleta de Cores
- `vitta-green`: #00FF85 (cor primária/ação)
- `vitta-cyan`: #00D9FF (secundária/decorativa)
- `vitta-darkBlue`: #020B14 (fundo profundo)
- `vitta-black`: #050505 (fundo principal)
- `vitta-darkGray`: #121212 (superfície de cards)

#### Gradientes Disponíveis
- `hero-gradient`: radial-gradient(circle at top center, #002840 0%, #050505 60%)
- `section-gradient`: radial-gradient(ellipse at center, #02101a 0%, #000000 100%)
- `card-gradient`: linear-gradient(180deg, rgba(18,18,18,0.8) 0%, rgba(10,10,10,1) 100%)
- `logo-gradient`: linear-gradient(135deg, #00FF85 0%, #00D9FF 100%)

#### Tipografia
- **Font Display**: Space Grotesk (títulos)
- **Font Sans**: Inter (corpo de texto)

#### Componentes Existentes
- `Button`: variants (primary, secondary, ghost)
- `Pill`: badge para destacar informações
- `Reveal`: animação de entrada (fade-up)
- `TiltCard`: cards com efeito 3D
- `GlowingEffect`: efeito de brilho ao hover
- `CustomCursor`: cursor personalizado

## 2. Links Identificados no Footer

Localizado em [App.tsx:387-391](file:///l:/backupHayslan/trabalho/Clientes/Danilo%20Santana%20_Bahia/vitta-hub-landing-page/App.tsx#L387-L391):

```tsx
<h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Segurança</h4>
<ul className="space-y-2 text-gray-500 text-xs">
  <li><a href="#" className="hover:text-white transition-colors">LGPD e termos</a></li>
  <li><a href="#" className="hover:text-white transition-colors">Privacidade Dados</a></li>
</ul>
```

## 3. Estrutura Proposta das Páginas

### 3.1. Arquitetura de Arquivos

```
src/
├── pages/
│   ├── LGPDPage.tsx          # Página de LGPD e Termos de Uso
│   └── PrivacyPage.tsx       # Página de Política de Privacidade
├── components/
│   ├── common/
│   │   ├── PageHeader.tsx    # Header padrão para páginas institucionais
│   │   ├── SectionBlock.tsx  # Bloco de conteúdo seccionável
│   │   └── BackButton.tsx    # Botão de voltar
│   └── legal/
│       ├── Article.tsx       # Componente para artigos legais
│       └── TOC.tsx           # Table of Contents (índice)
```

### 3.2. Roteamento

**Opção A - React Router (Recomendado para SPA)**
- Instalar: `npm install react-router-dom`
- Criar rotas:
  - `/lgpd` → LGPDPage
  - `/privacidade` → PrivacyPage

**Opção B - React Router DOM**
- Mesma abordagem, versão mais atual

**Opção C - Roteamento Simple (Multi-page)**
- Criar `/lgpd.html` e `/privacidade.html`
- Usar HTML estático + React para cada página

## 4. Design Visual das Páginas

### 4.1. Layout Geral (Comum a ambas)

```tsx
┌─────────────────────────────────────┐
│  Navbar (mesmo da landing page)     │
├─────────────────────────────────────┤
│  PageHeader                         │
│  - Título principal                 │
│  - Subtítulo                        │
│  - Data de última atualização       │
├─────────────────────────────────────┤
│  TOC (Table of Contents)            │
│  - Índice clicável                  │
│  - Sticky sidebar em desktop        │
├─────────────────────────────────────┤
│  Content Sections                   │
│  - Seções com Reveal animations     │
│  - Cards com GlowingEffect          │
│  - Ícones Lucide para cada seção    │
├─────────────────────────────────────┤
│  Contact CTA Section                │
│  - Button para contato              │
├─────────────────────────────────────┤
│  Footer (mesmo da landing page)     │
└─────────────────────────────────────┘
```

### 4.2. LGPDPage - Conteúdo Sugerido

#### Título: "LGPD e Termos de Uso"

**Seções:**

1. **Introdução**
   - O que é a LGPD
   - Compromisso da Vitta Hub
   - Ícone: ShieldCheck

2. **Definições**
   - Titular, Controlador, Operador, etc.
   - Glossário de termos
   - Ícone: Book

3. **Coleta de Dados**
   - Quais dados coletamos
   - Como coletamos
   - Finalidade
   - Ícone: Database

4. **Direitos do Titular**
   - Acesso, correção, exclusão
   - Portabilidade, revogação
   - Como exercer esses direitos
   - Ícone: UserCheck

5. **Uso de Dados**
   - Marketing e comunicações
   - Melhoria de serviços
   - Compliance legal
   - Ícone: Target

6. **Compartilhamento de Dados**
   - Terceiros autorizados
   - Transferências internacionais
   - Ícone: Share2

7. **Segurança de Dados**
   - Medidas de segurança
   - Proteção contra acessos não autorizados
   - Ícone: Lock

8. **Termos de Uso**
   - Aceitação dos termos
   - Modificações
   - Propriedade intelectual
   - Ícone: FileText

9. **Limitação de Responsabilidade**
   - Isenção de garantias
   - Limitação de danos
   - Ícone: AlertCircle

10. **Contato e Canal LGPD**
    - DPO (Encarregado)
    - Formulário de solicitação
    - Email oficial
    - Ícone: Mail

### 4.3. PrivacyPage - Conteúdo Sugerido

#### Título: "Política de Privacidade"

**Seções:**

1. **Visão Geral**
   - Escopo da política
   - Entrada em vigor
   - Ícone: Info

2. **Dados Pessoais Coletados**
   - Dados de cadastro
   - Dados de navegação
   - Cookies
   - Ícone: Globe

3. **Finalidade do Tratamento**
   - Prestação de serviços
   - Comunicações
   - Análise e melhoria
   - Ícone: TrendingUp

4. **Base Legal**
   - Artigos da LGPD
   - Consentimento
   - Legítimo interesse
   - Ícone: Scale

5. **Armazenamento e Retenção**
   - Prazos de retenção
   - Critérios de exclusão
   - Ícone: Clock

6. **Compartilhamento**
   - Com quem compartilhamos
   - Quando compartilhamos
   - Ícone: Users

7. **Cookies e Tecnologias**
   - Tipos de cookies
   - Gerenciamento
   - Ícone: Cookie

8. **Direitos do Usuário**
   - Lista completa de direitos
   - Como exercer
   - Ícone: User

9. **Alterações nesta Política**
   - Notificações de mudanças
   - Versão atual
   - Ícone: RefreshCw

10. **Contato**
    - Canais oficiais
    - Perguntas frequentes
    - Ícone: MessageCircle

## 5. Componentes Reutilizáveis

### 5.1. PageHeader Component

```tsx
interface PageHeaderProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  icon: React.ReactNode;
}
```

**Estilo:**
- Fundo com `hero-gradient`
- Título com `font-display` e `text-gradient`
- Ícone grande à esquerda
- Animação Reveal
- Pill com "Última atualização: {data}"

### 5.2. SectionBlock Component

```tsx
interface SectionBlockProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}
```

**Estilo:**
- Card com `card-gradient`
- Borda com `border-white/10`
- Título com ícone Lucide
- GlowingEffect ao hover
- Animação Reveal com delay
- ID para âncora do TOC

### 5.3. TOC Component

```tsx
interface TOCItem {
  id: string;
  title: string;
  level?: number;
}

interface TOCProps {
  items: TOCItem[];
}
```

**Estilo:**
- Sticky sidebar em desktop
- Lista clicável
- Active state com `text-vitta-green`
- Hover effects
- Mobile: dropdown ou accordion

### 5.4. Article Component

```tsx
interface ArticleProps {
  title: string;
  content: React.ReactNode;
  list?: string[];
  highlight?: string;
}
```

**Estilo:**
- Título com destaque
- Texto com `text-gray-300`
- Listas com markers customizados
- Highlights com `text-vitta-cyan`

## 6. Atualização do Footer

**Arquivo**: [App.tsx:387-391](file:///l:/backupHayslan/trabalho/Clientes/Danilo%20Santana%20_Bahia/vitta-hub-landing-page/App.tsx#L387-L391)

**Alteração necessária:**

```tsx
<h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Segurança</h4>
<ul className="space-y-2 text-gray-500 text-xs">
  <li>
    <a href="/lgpd" className="hover:text-white transition-colors">
      LGPD e termos
    </a>
  </li>
  <li>
    <a href="/privacidade" className="hover:text-white transition-colors">
      Privacidade Dados
    </a>
  </li>
</ul>
```

## 7. Implementação por Etapas

### Etapa 1: Configuração de Roteamento
- [ ] Instalar react-router-dom
- [ ] Configurar BrowserRouter no index.tsx
- [ ] Criar rotas para /lgpd e /privacidade

### Etapa 2: Componentes Comuns
- [ ] Criar PageHeader
- [ ] Criar SectionBlock
- [ ] Criar BackButton
- [ ] Criar TOC

### Etapa 3: Página LGPD
- [ ] Criar estrutura básica
- [ ] Adicionar conteúdo LGPD
- [ ] Adicionar Termos de Uso
- [ ] Implementar TOC
- [ ] Adicionar animações Reveal

### Etapa 4: Página Privacidade
- [ ] Criar estrutura básica
- [ ] Adicionar conteúdo de Política
- [ ] Implementar TOC
- [ ] Adicionar animações Reveal

### Etapa 5: Integração
- [ ] Atualizar links no footer
- [ ] Testar navegação
- [ ] Testar responsividade
- [ ] Verificar acessibilidade

### Etapa 6: Refinamentos
- [ ] Adicionar search na página
- [ ] Implementar print styles
- [ ] Adicionar botão "voltar ao topo"
- [ ] SEO meta tags

## 8. Padrões de Estilo a Seguir

### Tipografia
```tsx
// Títulos de seção
<h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
  {title}
</h2>

// Subtítulos
<h3 className="text-xl font-semibold text-white mb-4">
  {subtitle}
</h3>

// Corpo de texto
<p className="text-gray-300 leading-relaxed mb-4">
  {content}
</p>

// Listas
<ul className="space-y-2 text-gray-400 mb-4">
  {items.map(item => (
    <li className="flex items-start gap-2">
      <span className="text-vitta-green mt-1">•</span>
      <span>{item}</span>
    </li>
  ))}
</ul>
```

### Cores e Efeitos
```tsx
// Cards
className="bg-card-gradient rounded-2xl border border-white/10 p-6 md:p-8"

// Ícones de destaque
className="text-vitta-green"

// Texto de destaque
className="text-transparent bg-clip-text bg-gradient-to-r from-vitta-green to-vitta-cyan"

// Hover effects
className="hover:text-vitta-green transition-colors"
```

### Responsividade
```tsx
// Mobile-first approach
className="px-4 py-6 md:px-6 md:py-8 lg:px-8 lg:py-10"

// Layout grid
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
```

## 9. Conteúdo Legal - Sugestões

### 9.1. LGPD - Pontos-Chave
- Mencionar a Lei nº 13.709/2018
- Citar artigos relevantes (7º, 11º, 18º, etc.)
- Incluir obrigação de DPO (Art. 41)
- Definir base legal para cada tratamento
- Prazos de resposta para solicitações (15 dias)

### 9.2. Privacidade - Pontos-Chave
- Transparência na coleta
- Consentimento explícito quando necessário
- Criptografia de dados
- Não compartilhamento com terceiros sem consentimento
- Direito à exclusão

### 9.3. Termos de Uso - Pontos-Chave
- Aceitação ao usar o site/serviços
- Propriedade intelectual do conteúdo
- Uso proibido (fraude, spam, etc.)
- Limitação de responsabilidade
- Jurisdição brasileira

## 10. Otimizações Sugeridas

### Performance
- Lazy loading das páginas
- Code splitting por rota
- Imagens otimizadas
- Minificação do bundle

### SEO
- Meta tags para cada página
- Schema markup para páginas legais
- Canonical URLs
- Sitemap update

### Acessibilidade
- ARIA labels para navegação
- Contraste de cores adequado
- Navegação por teclado
- Screen reader friendly

### UX
- Breadcrumb para navegação
- Search functionality
- Print-friendly version
- Back to top button
- Reading progress indicator

## 11. Próximos Passos

1. Aprovar este plano
2. Escolher opção de roteamento (A ou B)
3. Criar componentes base
4. Desenvolver conteúdo legal detalhado
5. Implementar páginas
6. Testes e revisão
7. Deploy

---

**Data do Plano**: 26/01/2025
**Versão**: 1.0
**Responsável**: Agente IA
**Projeto**: Vitta Hub Landing Page
