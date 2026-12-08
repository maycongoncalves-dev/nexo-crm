# NEXO CRM

Sistema web de CRM demonstrativo desenvolvido para o portfólio da **KRYTHOS Technologies**.

Aplicação completa de gerenciamento de relacionamento com clientes, com módulos de Dashboard, Clientes, Negociações (Kanban), Tarefas, Agenda, Relatórios e Configurações.

## Características

- Interface SaaS premium (tema claro e escuro)
- Persistência local via `localStorage`
- Dados demonstrativos inclusos + opção de restaurar
- Funil comercial com drag-and-drop
- Gráficos interativos (Recharts)
- Totalmente responsivo
- Pronto para deploy na Vercel

## Tecnologias

- React 18
- Vite
- React Router
- Recharts
- Lucide React (ícones)
- date-fns
- @dnd-kit (drag-and-drop)

## Como executar

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview
```

## Deploy na Vercel

1. Faça push do repositório para o GitHub
2. Importe o projeto na Vercel
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`

Ou use a CLI:

```bash
npx vercel
```

## Observação

Este é um **projeto demonstrativo de portfólio**. Não representa um produto comercial lançado nem possui clientes reais. Todos os dados são fictícios e armazenados apenas no navegador.

Desenvolvido por [KRYTHOS Technologies](https://krythostechnologies.vercel.app/)
