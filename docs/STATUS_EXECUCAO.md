# Técnico Curitiba 2026 — status de execução

**Atualizado:** 30/11/2026  
**Repositório oficial:** `hrq16000/tecnicocuritiba_2026`  
**Branch oficial:** `main`  
**HEAD main de partida:** `e5cd7b782b6e31e09cc52478f161f1819bfe1f5d`

## Feito / evidências
- PR #10 — Security: remover `.env` versionado — MERGED em `b131f7d68c8f650986003e869f37bd30961290b2`. O arquivo `.env` não existe na main atual.
- Não há PRs abertas na main consultada. PR #11 (validação JSON-LD de /atendimento) e PR #13 (retry de contexto Playwright) foram fechadas sem merge em 25/11; não reabrir sem comparar com a implementação atual.
- `scripts/check-atendimento-seo.mjs` e o gate SEO local existem na main. Não há evidência de workflow recente no HEAD atual; não presumir CI aprovado.
- Norma Evolução Viva 360° já existe em `docs/EVOLUCAO_VIVA_360.md`, com Home-first e fases R1–R5.

## Em andamento — R1 Home
- Branch: `feat/tc-r1-home-reveal-20261130`, baseada no HEAD main `e5cd7b782b6e31e09cc52478f161f1819bfe1f5d`.
- Commits runtime: `dbc00cf93ec4ab24bb7622e70ae1d992e9e58d76` e `a91d863111a4e05713cfbad12813bc72998347a1`.
- `src/pages/Index.tsx`: observer local e progressivo; anima apenas alvos secundários abaixo da primeira dobra.
- `src/components/ProblemSignals.tsx`: reveal da descoberta de sintomas e hover contextual dos links.
- Reutiliza CSS/IntersectionObserver já existentes; não adiciona dependências, não altera rotas, preços, SEO, dados ou CTAs.
- Fallback visível para ausência de JS/IntersectionObserver e para reduced-motion. Hero/H1/CTA permanecem disponíveis sem espera.

## Pendente / gates
1. Atualizar documentação da R1 na branch e abrir PR Draft para CI.
2. Aguardar o Build/CI da PR; depois conferir preview autorizado em 390/768/1440, teclado, toque, reduced-motion e fallback sem JS.
3. Continuar R1 com motion nas demais seções somente após QA da primeira micro-rodada.
4. Avançar R2 navegação, R3 páginas principais, R4 conversão/operação e R5 refinamento global.
5. Confirmar publicação no domínio `https://tecnicocuritiba.com.br` apenas após integração e evidência do SHA publicado.

## Fora de escopo / preservação
- PR #11 e #13 fechadas sem merge; verificar se os seus deltas já estão cobertos antes de qualquer reaplicação.
- Não reintroduzir segredos, não usar Vercel/Neon como alternativa sem autorização específica, não alterar DNS, banco, preços ou contratos.
- Não instalar GSAP, Three.js, Reanimate CLI ou outras dependências automaticamente. Não copiar identidade/ativos de referências.
- Não declarar publicação ou homologação com base em commit, CI ou documentação isoladamente.

**Estado:** R1 em andamento na branch; sem PR criada ainda, sem merge, sem preview e sem publicação. Próxima micro-rodada: abrir PR Draft e homologar o delta focal.
