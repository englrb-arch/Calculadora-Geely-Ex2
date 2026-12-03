# Calculadora Elétrica

App para registrar recargas, km rodados e gastos de um carro elétrico e acompanhar o custo real:
R$/km, consumo (kWh/100 km), gasto mensal e quanto você economiza em relação a um carro a combustão.

Feito com Expo (React Native + web) a partir de um único código. Os dados ficam salvos no próprio
aparelho (ou no navegador, na versão web).

**Versão web:** https://englrb-arch.github.io/calculadora-eletrica/

## Funcionalidades

- **Ajustes:** veículo (bateria e odômetro inicial), comparação com carro a combustão (R$/L e km/L)
  e exportação de recargas e gastos em CSV (Excel / Google Planilhas).
- **Recargas:** data, local (casa, posto, trabalho, grátis), kWh, valor total ou preço por kWh,
  odômetro e % da bateria antes/depois.
- **Gastos:** manutenção, seguro, IPVA e taxas, pneus e outros.
- **Painel:** custo total e de energia por km, consumo médio, km rodados, gasto por mês e economia
  em relação a um carro a combustão.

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

npm run build:web  # gera a versão web em dist/
npm run e2e        # testes de ponta a ponta (Playwright) contra dist/
```

Um hook de pre-commit (husky + lint-staged) formata e corrige os arquivos alterados. A CI
(GitHub Actions) roda lint, typecheck, testes e os testes de ponta a ponta em todo PR.

## Publicação (GitHub Pages)

Todo push no `main` roda as verificações e publica a versão web no GitHub Pages
(`.github/workflows/deploy.yml`). Para funcionar, o repositório precisa ser público e, em
**Settings → Pages → Build and deployment**, a origem deve ser **GitHub Actions**.

## Estrutura

```
src/
  app/                rotas (Expo Router): só compõem telas
  bootstrap/          composition root: escolhe as implementações concretas
  features/<feature>/ components, hooks, services, domain (regras puras, sem React)
  shared/
    ui/               design system e tokens de tema
    lib/              i18n, storage, formatação, exportação de arquivos
    config/           variáveis de ambiente validadas com Zod
e2e/                  testes de ponta a ponta (Playwright)
```

Regras de dependência e convenções completas estão em [AGENTS.md](AGENTS.md).
