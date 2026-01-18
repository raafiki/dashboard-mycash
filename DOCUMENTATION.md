# mycash+ — Documentação

## Progresso
- [x] PROMPT 0: Análise e Planejamento Inicial
- [x] PROMPT 1: Estrutura Base e Configuração
- [ ] PROMPT 2: Sistema de Layout e Navegação Desktop
- [ ] PROMPT 3: Sistema de Layout e Navegação Mobile
- [ ] PROMPT 4: Context Global e Gerenciamento de Estado
- [ ] PROMPT 5: Cards de Resumo Financeiro
- [ ] PROMPT 6: Header do Dashboard com Controles
- [ ] PROMPT 7: Carrossel de Gastos por Categoria
- [ ] PROMPT 8: Gráfico de Fluxo Financeiro
- [ ] PROMPT 9: Widget de Cartões de Crédito
- [ ] PROMPT 10: Widget de Próximas Despesas
- [ ] PROMPT 11: Tabela de Transações Detalhada
- [ ] PROMPT 12: Modal de Nova Transação
- [ ] PROMPT 13: Modal de Adicionar Membro
- [ ] PROMPT 14: Modal de Adicionar Cartão
- [ ] PROMPT 15: Modal de Detalhes do Cartão
- [ ] PROMPT 16: Modal de Filtros Mobile
- [ ] PROMPT 17: View Completa de Cartões
- [ ] PROMPT 18: View Completa de Transações
- [ ] PROMPT 19: View de Perfil - Aba Informações
- [ ] PROMPT 20: View de Perfil - Aba Configurações
- [ ] PROMPT 21: Animações e Transições Globais
- [ ] PROMPT 22: Formatação e Utilitários
- [ ] PROMPT 23: Responsividade e Ajustes Finais
- [ ] PROMPT 24: Testes e Validação Final
- [ ] PROMPT FINAL: Revisão e Entrega

---

## PROMPT 0: Análise e Planejamento Inicial
Status: ✅ | Data: 2025-01-XX | Build: N/A (análise)

### 📋 Análise Realizada

#### 1. Componentes Visuais Identificados (Dashboard)

**Layout Global:**
- Sidebar (navegação lateral)
- Main Content Area (área principal)
- Header Bar (barra superior com ações)

**Componentes Dashboard:**
- **Cards de Categorias** (4 cards): Aluguel, Alimentação, Mercado, Academia
  - Progresso circular
  - Percentual e valor total
  - Ícone/cor por categoria
  
- **Cards de Resumo Financeiro** (3 cards):
  - Saldo Total (ícone $, valor em azul)
  - Receitas (seta verde, valor em verde)
  - Despesas (seta vermelha, valor em vermelho)

- **Gráfico de Fluxo Financeiro**:
  - Tipo: Area Chart
  - Duas séries (Receitas e Despesas)
  - Eixos X (meses) e Y (valores)
  - Legenda com cores

- **Cards & Contas** (lista):
  - 3 itens de contas bancárias
  - Ícone do banco, nome, saldo, vencimento, número mascarado
  - Botão de adicionar

- **Próximas Despesas** (lista):
  - 5 itens de despesas recorrentes
  - Descrição, data de vencimento, conta, valor
  - Indicador de status (checkmark)

- **Tabela de Extrato Detalhado**:
  - Colunas: Membro, Datas, Descrição, Categorias, Conta/cartão, Parcelas, Valor
  - Busca e filtros
  - Paginação

#### 2. Variáveis do Design System

**📊 Tokens Primitivos Identificados (do Figma):**

**Cores:**
```
Colors/Primary/primary-500: #D7FF00
Colors/Secondary/secondary-900: #060A11
Colors/Secondary/secondary-50: #E7E8EA
Colors/Surface/surface-500: #FFFFFF
Colors/Background/background-400: #F5F6F8
color/neutral/1100: #080b12
color/neutral/500: #9ca3af
color/neutral/400: #d1d5db
color/neutral/300: #e5e7eb
color/neutral/0: #ffffff
color/brand/700: #c4e703
color/blue/600: #2a89ef
color/green/600: #15be78
color/red/600: #e61e32
```

**Espaçamentos:**
```
space/0: 0
space/8: 8
space/12: 12
space/16: 16
space/20: 20
space/24: 24
space/32: 32
space/56: 56
size/72: 72
```

**Shape/Borders:**
```
shape/2: 2
shape/20: 20
shape/100: 100
```

**Tipografia:**
```
Heading/Medium: Inter, Bold, 28px, weight 700, line-height 36
Heading/Small: Inter, Bold, 24px, weight 700, line-height 32
Heading/X-Small: Inter, Bold, 20px, weight 700, line-height 28
Label/Large: Inter, Semi Bold, 18px, weight 600, line-height 24
Label/Medium: Inter, Semi Bold, 16px, weight 600, line-height 20
Label/Small: Inter, Semi Bold, 14px, weight 600, line-height 16
Label/X-Small: Inter, Semi Bold, 12px, weight 600, line-height 16
Paragraph/Large: Inter, Regular, 18px, weight 400, line-height 28
Paragraph/Small: Inter, Regular, 14px, weight 400, line-height 20
Paragraph/X-Small: Inter, Regular, 12px, weight 400, line-height 20
```

**🎯 Tokens Semânticos (a inferir/mapear):**
- `--color-primary` → Colors/Primary/primary-500
- `--color-success` → color/green/600
- `--color-danger` → color/red/600
- `--color-info` → color/blue/600
- `--color-text-primary` → color/neutral/1100
- `--color-text-secondary` → color/neutral/500
- `--color-surface` → Colors/Surface/surface-500
- `--color-background` → Colors/Background/background-400
- `--spacing-xs` → space/8
- `--spacing-sm` → space/12
- `--spacing-md` → space/16
- `--spacing-lg` → space/24
- `--spacing-xl` → space/32

#### 3. Estrutura de Navegação

**Desktop (≥1280px):**
- Sidebar expandida (padrão)
  - Logo "Mycash+"
  - Links: Home (ativo), Cartões
  - Ícone de colapsar/expandir (setas duplas)
  - Perfil do usuário (avatar, nome, email)
- Estado collapsed: apenas ícones
- Sidebar empurra conteúdo (não sobrepõe)

**Mobile/Tablet (<1280px):**
- Sidebar não renderiza
- Header Mobile aparece
  - Botão menu (drawer/overlay)
  - Ações principais
  - Nova transação

**Transições:**
- Mudança de rota: conteúdo principal atualiza
- Sidebar expand/collapse: animação suave

#### 4. Arquitetura Proposta

```
mycash-plus/
├── src/
│   ├── components/
│   │   ├── ui/                    # Componentes base reutilizáveis
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── ProgressCircle.tsx
│   │   │
│   │   ├── layout/                # Componentes de layout
│   │   │   ├── Sidebar/
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── SidebarNav.tsx
│   │   │   │   └── SidebarUser.tsx
│   │   │   ├── Header/
│   │   │   │   ├── HeaderMobile.tsx
│   │   │   │   ├── HeaderBar.tsx
│   │   │   │   └── SearchBar.tsx
│   │   │   └── MainLayout.tsx
│   │   │
│   │   ├── dashboard/             # Componentes específicos do dashboard
│   │   │   ├── CategoryCard.tsx
│   │   │   ├── SummaryCard.tsx
│   │   │   ├── FinancialFlowChart.tsx
│   │   │   ├── CardsAccountsList.tsx
│   │   │   ├── UpcomingExpenses.tsx
│   │   │   └── DetailedStatement.tsx
│   │   │
│   │   └── shared/                # Componentes compartilhados
│   │       ├── DatePicker.tsx
│   │       └── Pagination.tsx
│   │
│   ├── pages/                     # Páginas (apenas composição)
│   │   ├── Dashboard.tsx
│   │   ├── Cards.tsx
│   │   ├── Transactions.tsx
│   │   └── Profile.tsx
│   │
│   ├── hooks/                     # Lógica reutilizável
│   │   ├── useSidebar.ts
│   │   ├── useTransactions.ts
│   │   └── useResponsive.ts
│   │
│   ├── services/                  # Integrações
│   │   └── supabase/
│   │       ├── transactions.ts
│   │       └── accounts.ts
│   │
│   ├── styles/                    # Estilos globais
│   │   ├── globals.css
│   │   ├── tokens.css             # CSS Variables
│   │   └── tailwind.config.ts
│   │
│   ├── types/                     # TypeScript
│   │   ├── transaction.ts
│   │   ├── account.ts
│   │   └── user.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

**Hierarquia de Componentes:**
1. **UI Base**: Componentes atômicos (Button, Input, Card)
2. **Layout**: Componentes estruturais (Sidebar, Header, MainLayout)
3. **Dashboard**: Componentes de domínio (CategoryCard, Chart)
4. **Pages**: Composição final (Dashboard, Cards, etc)

**Estratégia de Componentização:**
- Componentes pequenos e focados em uma responsabilidade
- Props tipadas com TypeScript
- Estilos via Tailwind + CSS Variables (tokens)
- Estado gerenciado em hooks quando necessário
- Páginas apenas compõem, sem lógica

---

### ✅ Confirmações de Entendimento

**Hierarquia de Variáveis:**
- ✅ Semântica → Primitiva → Conversão → Nunca hardcoded
- ✅ Documentar todas conversões
- ✅ Priorizar semânticas sempre

**Layout Fluido:**
- ✅ Containers: width 100%, max-width quando necessário
- ✅ Mobile-first
- ✅ Breakpoints: md (768px), lg (1280px), xl (1920px)

**Navegação:**
- ✅ Sidebar apenas desktop (≥1280px)
- ✅ Header Mobile apenas mobile/tablet (<1280px)
- ✅ Nunca renderizar ambos simultaneamente

**Build:**
- ✅ N/A (análise apenas, sem código)

**Commit:**
- ⏳ Aguardando aprovação para próximo prompt

---

### 🤔 Próximos Passos
⏭️ **PROMPT 1**: Estrutura Base do Projeto

Comandos disponíveis:
- "Próximo" → Avançar para PROMPT 1
- "Revisar [seção]" → Revisar análise específica
- "Refazer" → Refazer análise com ajustes

---

## PROMPT 1: Estrutura Base e Configuração
Status: ✅ | Data: 2025-01-XX | Build: ✅ (1 tentativa)

### 📋 Implementado
- Estrutura de pastas completa organizada por domínio
- Configuração do Vite com React + TypeScript
- Configuração do Tailwind CSS com tokens do Figma
- Tipos TypeScript para todas as entidades principais (Transaction, Goal, CreditCard, BankAccount, FamilyMember)
- React Router configurado com rotas principais
- CSS Variables com tokens semânticos e primitivos

### 🎨 Tokens
**Semânticas:** `--color-primary`, `--color-success`, `--color-danger`, `--color-info`, `--color-text-primary`, `--color-text-secondary`, `--color-surface`, `--color-background`, `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`

**Primitivas:** `primary-500`, `secondary-900`, `neutral-*`, `brand-700`, `blue-600`, `green-600`, `red-600`

**Conversões realizadas:**
- Tokens do Figma mapeados para CSS Variables
- Espaçamentos e cores configurados no Tailwind
- Tipografia configurada conforme design system

### 📁 Arquivos Criados
- `package.json` - Dependências e scripts
- `tsconfig.json` - Configuração TypeScript
- `vite.config.ts` - Configuração Vite
- `tailwind.config.js` - Tokens do Figma integrados
- `postcss.config.js` - Configuração PostCSS
- `index.html` - HTML base com Inter font
- `src/types/*` - 5 arquivos de tipos TypeScript
- `src/styles/globals.css` - CSS global com tokens
- `src/App.tsx` - App com React Router
- `src/main.tsx` - Entry point
- Estrutura de pastas completa

### 🔨 Build
✅ Sucesso (tentativas: 1)

### 💾 Commit
⏳ Aguardando aprovação

---

### 🤔 Próximos Passos
⏭️ **PROMPT 2**: Sistema de Layout e Navegação Desktop
