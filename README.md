# Calculadora Elétrica

App para registrar recargas, km rodados e gastos de um carro elétrico e acompanhar o custo real:
R$/km, consumo (kWh/100 km) e gasto mensal.

Feito com Expo (React Native + web) a partir de um único código.

## Rodando

```bash
npm install
npm run web        # abre no navegador
npm start          # Expo Go / emulador
```

## Qualidade

```bash
npm run lint       # ESLint + Prettier
npm run typecheck  # TypeScript strict
npm test           # Jest + React Native Testing Library
npm run check      # os três acima
```

Um hook de pre-commit (husky + lint-staged) formata e corrige os arquivos alterados, e a CI
(GitHub Actions) roda lint, typecheck e testes em todo PR.

## Estrutura

```
src/
  app/                rotas (Expo Router): só compõem telas
  features/<feature>/ components, hooks, services, domain (regras puras, sem React)
  shared/
    ui/               design system e tokens de tema
    lib/              i18n, storage, utilitários
    config/           variáveis de ambiente validadas com Zod
```

Regras de dependência e convenções completas estão em [AGENTS.md](AGENTS.md).
