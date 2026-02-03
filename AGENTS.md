# Documentação do Sistema de Agentes (.agent)

Este documento fornece uma análise técnica detalhada e um guia de uso para o sistema de agentes de IA localizado em `l:\backupHayslan\trabalho\Clientes\Danilo Santana _Bahia\vitta-hub-landing-page\.agent\`.

## 1. Visão Geral

A pasta `l:\backupHayslan\trabalho\Clientes\Danilo Santana _Bahia\vitta-hub-landing-page\.agent\` contém o **Antigravity Kit**, um framework modular de expansão de capacidades para agentes de IA. Este sistema não é apenas um repositório de prompts, mas uma arquitetura completa composta por especialistas (Agents), conhecimentos modulares (Skills) e automações (Scripts).

O objetivo principal deste diretório é fornecer ao modelo de IA (como Claude ou Gemini) um contexto estruturado, ferramentas de validação e personas especializadas para atuar com alta precisão em tarefas de desenvolvimento de software, desde o planejamento até a implementação e testes.

## 2. Estrutura e Organização

A estrutura de diretórios dentro de `l:\backupHayslan\trabalho\Clientes\Danilo Santana _Bahia\vitta-hub-landing-page\.agent\` é organizada funcionalmente:

```plaintext
.agent/
├── .shared/           # Recursos compartilhados (dados estáticos, scripts utilitários)
│   ├── scripts/       # Lógica central (core.py, search.py)
│   └── ui-ux-pro-max/ # Dados de design system (cores, tipografia, stacks)
├── agents/            # Definições de Personas (19 Especialistas)
│   ├── orchestrator.md      # Agente coordenador principal
│   ├── backend-specialist.md
│   ├── frontend-specialist.md
│   └── ...
├── rules/             # Regras globais de comportamento
│   └── GEMINI.md      # Regras específicas para o modelo
├── scripts/           # Scripts de automação e validação (Python)
│   ├── checklist.py   # Validação rápida de desenvolvimento
│   ├── verify_all.py  # Verificação completa pré-deploy
│   └── session_manager.py # Análise de estado da sessão
├── skills/            # Módulos de conhecimento (36 Skills)
│   ├── app-builder/   # Orquestração de construção de apps
│   ├── api-patterns/  # Padrões de API
│   └── ...
└── ARCHITECTURE.md    # Documentação arquitetural do sistema
```

### Componentes Principais

*   **Agents (`/agents`):** Arquivos Markdown que definem "Personas". Cada arquivo instrui a IA sobre seu papel, ferramentas permitidas e limites de atuação (ex: `frontend-specialist` não deve alterar arquivos de banco de dados).
*   **Skills (`/skills`):** Bibliotecas de conhecimento carregadas sob demanda. Cada skill contém um `SKILL.md` (instruções) e pode conter scripts Python específicos para validação daquela habilidade.
*   **Scripts (`/scripts`):** O "cérebro" executável. Scripts Python que realizam auditorias reais no código, garantindo que o que a IA gera está funcional e seguro.
*   **Workflows:** Procedimentos padronizados (Slash Commands) documentados na arquitetura.

## 3. Funcionalidade e Lógica

### Lógica de Negócios (O Orquestrador)
O sistema opera sob um modelo de **Orquestração Hierárquica**. O agente `orchestrator` atua como gerente de projeto:
1.  Recebe uma tarefa complexa.
2.  Verifica a existência de um plano (`PLAN.md`).
3.  Decompõe a tarefa em sub-tarefas.
4.  Invoca agentes especialistas (`frontend-specialist`, `backend-specialist`, etc.) sequencialmente ou em paralelo.
5.  Sintetiza os resultados.

### Fluxos de Dados
1.  **Input:** O usuário fornece um comando ou tarefa.
2.  **Contexto:** O script `session_manager.py` analisa o `package.json` e a estrutura de pastas para injetar contexto técnico (stack detectada: Next.js, React, etc.) no prompt do agente.
3.  **Execução:** A IA gera código ou planos.
4.  **Validação:** Scripts como `checklist.py` são executados para validar o trabalho (linting, testes de segurança, verificação de tipos).

## 4. Dependências e Integrações

### Dependências Externas
Para executar os componentes de automação em `l:\backupHayslan\trabalho\Clientes\Danilo Santana _Bahia\vitta-hub-landing-page\.agent\`, são necessários:
*   **Python 3.x:** Para executar os scripts de validação e gerenciamento de sessão.
*   **Bibliotecas Python:** `argparse`, `json`, `os`, `pathlib` (padrão).
*   **Node.js/NPM:** O `session_manager.py` analisa projetos Node.js, dependendo da existência de `package.json`.

### Dependências Internas
*   Os agentes dependem dos arquivos em `/skills` para obter conhecimento especializado.
*   Os scripts em `/scripts` podem invocar scripts específicos dentro de `/skills` (ex: `api_validator.py` dentro de `skills/api-patterns/`).

## 5. Guia de Configuração

Para utilizar as capacidades de automação do diretório `l:\backupHayslan\trabalho\Clientes\Danilo Santana _Bahia\vitta-hub-landing-page\.agent\`:

1.  **Pré-requisitos:**
    Certifique-se de ter o Python 3 instalado e acessível no PATH do sistema.

2.  **Verificação de Ambiente:**
    Abra um terminal na raiz do projeto e execute o gerenciador de sessão para verificar se o ambiente é detectado corretamente:
    ```bash
    python .agent/scripts/session_manager.py status
    ```

3.  **Uso em Desenvolvimento:**
    Antes de submeter código (commit), execute o script de checklist:
    ```bash
    python .agent/scripts/checklist.py .
    ```

## 6. Referência da API e Scripts

### Scripts Principais

#### `session_manager.py`
Analisa o estado atual do projeto.
*   **Uso:** `python .agent/scripts/session_manager.py [status|info] [path]`
*   **Saída:** Retorna a stack tecnológica, contagem de arquivos e módulos detectados.

#### `checklist.py`
Executa uma bateria de validações rápidas.
*   **Escopo:** Segurança, qualidade de código, validação de schema.
*   **Uso:** Ideal para rodar frequentemente durante o desenvolvimento.

#### `verify_all.py`
Executa uma validação abrangente (incluindo auditorias pesadas).
*   **Escopo:** Tudo do checklist + Lighthouse, testes E2E, análise de bundle.
*   **Uso:** Executar antes de deploys ou releases importantes.

### Agentes (Personas)

*   **`orchestrator`:** Coordena múltiplos agentes. Use para tarefas complexas.
*   **`app-builder`:** Criação de novos projetos ou features grandes. Seleciona templates e stacks.
*   **`code-archaeologist`:** Para refatoração e entendimento de código legado.
*   **`security-auditor`:** Especialista em vulnerabilidades e autenticação.

## 7. Padrões de Arquitetura e Código

*   **Design Modular:** O sistema utiliza um padrão de "Skills" onde o conhecimento é desacoplado do agente. Isso permite que um `backend-specialist` carregue skills de `python-patterns` ou `nodejs-best-practices` conforme a necessidade.
*   **Separação de Responsabilidades (SoC):** As regras do orquestrador (`orchestrator.md`) impõem limites estritos. Um agente de frontend é *proibido* de editar arquivos de teste ou backend, devendo delegar para o agente correto.
*   **Convention over Configuration:** O sistema deduz a stack tecnológica analisando a estrutura de arquivos existente, sem necessidade de configuração manual excessiva.

## 8. Solução de Problemas comuns

| Problema | Causa Provável | Solução |
| dist | --- | --- |
| `python: command not found` | Python não instalado ou fora do PATH. | Instale Python 3 e adicione ao PATH do Windows. |
| Scripts falhando com "File not exists" | Execução fora da raiz do projeto. | Execute os scripts sempre a partir da raiz do projeto, referenciando `.agent/scripts/...`. |
| Agente "alucinando" arquivos | Falta de contexto ou plano. | Peça ao agente para criar um `PLAN.md` primeiro usando o `project-planner`. |

---
*Documentação gerada automaticamente baseada na análise de `l:\backupHayslan\trabalho\Clientes\Danilo Santana _Bahia\vitta-hub-landing-page\.agent\`.*
