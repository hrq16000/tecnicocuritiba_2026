# Técnico Curitiba 2026 — status de execução

**Atualizado:** 10/12/2026  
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


## Atualização pós-merge — PR #23 (30/11/2026)

- **PR #23 — progressive motion na descoberta de problemas:** MERGED.
- Merge commit / novo HEAD de `main`: `4d887ea53bd83e948842e49397df9c4ea4eb2cc8`.
- HEAD validado antes do merge: `0b5d0b8de9ca78be7983c88b2a5a072cea8b6077`.
- CI pré-merge aprovado: Build, E2E, Lighthouse desktop/mobile, Lighthouse heavy posts, performance local, a11y, JSON-LD, imagens, Security/secret scan, GA4/UTMs e gates de integridade.
- PR passou de Draft para Ready após todos os checks aplicáveis. Jobs externos de indexação/publicação ficaram SKIPPED por serem efeitos manuais de release.
- **Pós-merge:** os workflows da main foram disparados no merge SHA e estavam em andamento na última consulta: CI `46497412040`, Lighthouse Production `46497411963`, Security `46497412075`, Internal links `46497412116`. Confirmar conclusão antes de qualquer release.
- **Publicação não executada:** o workflow exige dispatch manual com `production_release_confirmed=true` e a variável de proprietário `TECNICOCURITIBA_PRODUCTION_RELEASE_CONFIRMED_20261125=true`. Não contornar nem alterar esse gate. A publicação e smoke do domínio `https://tecnicocuritiba.com.br` continuam pendentes.
- **R1 Home:** primeira micro-rodada integrada; permanecem pendentes a conferência visual manual 390/768/1440 no host autorizado e a evolução das demais seções. Fallback sem JS/IntersectionObserver e `prefers-reduced-motion` preservados.
- **Próximo passo:** concluir os quatro workflows pós-merge; conferir produção atual e fluxo Lovable/host autorizado sem publicar automaticamente; depois iniciar a próxima micro-rodada R1 em outra seção da Home, sem alterar o que já foi integrado.

**Estado executivo:** R1 micro-rodada 1 integrada à main; CI pré-merge aprovado; CI pós-merge em andamento; publicação não executada; R1 Home global e R2–R5 ainda pendentes.


## Atualização — TC-FILA-ZERO-R1 (10/12/2026)

**Mandato operacional:** [issue #33 — TC-FILA-ZERO-R1](https://github.com/hrq16000/tecnicocuritiba_2026/issues/33). Aguardando retomada; esta atualização documental não autoriza implementação ou publicação.

**Baseline inspecionada:** main `34ef1bb6d33b3e1f6a341c8b99d89e6f37ff5aba`, sem PR aberta na consulta. Os registros acima são históricos; este checkpoint os sucede.

- Rodadas 2.9/3.1 preservadas nos comentários [7152959318](https://github.com/hrq16000/tecnicocuritiba_2026/pull/10#issuecomment-7152959318) e [7154291314](https://github.com/hrq16000/tecnicocuritiba_2026/pull/10#issuecomment-7154291314). #10 integrada em `b131f7d68c8f650986003e869f37bd30961290b2`, HEAD final `40cd186fa84423cf5cfd360f901cb60d6bfae8b7`; #11/#13 fechadas sem merge, reconciliação de deltas registrada. Run final [45741958795](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/45741958795): E2E direcionado e FAQ aprovados. Não retomar o HEAD antigo.
- #23 integrada; três workflows no merge SHA cancelados, Lighthouse Production aprovado. No HEAD inspecionado, os quatro runs substitutos 46497521008 (CI), 46497521083 (Security), 46497521004 (Internal links), 46497521058 (Lighthouse Production) concluíram com success. Ações externas de release/indexação skipped.
- **Segurança residual:** log do job 142126305186 em 30/11 registra 51 High, exit 1 e enforcement skipped; Gitleaks current tree 0. Auditar novamente antes de fixar a contagem corrente; corrigir dependências e lockfile, não só o relatório.
- **SEO produção:** 13 issues abertas (#14, #17, #20, #21, #24–#32). Run [48440811348](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/48440811348), job 148791677275, timeout 15000ms em scripts/validate-jsonld.mjs:89. A falha interrompeu a auditoria de 27 rotas; não comprova 27 schemas inválidos.
- **Produção:** hospedagem oficial, SHA publicado, rollback e smoke não comprovados. Manter gate manual e autorização do proprietário.
- **Evolução Viva 360°:** primeira micro-rodada R1 integrada; restante da R1 e R2–R5 ainda pendentes.

### Retomada — cinco frentes
- [ ] F1: governança, reconciliação e evidências.
- [ ] F2: segurança, audit atualizado, zero High/Critical e gate bloqueante.
- [ ] F3: diagnóstico causal do JSON-LD público, validação 27/27 e reconciliação das 13 issues.
- [ ] F4: comprovação de host oficial, release, SHA e rollback.
- [ ] F5: homologação integral, visual 390/768/1440 e funcional (triagem, pop-up, funil, WhatsApp, SEO).

Critérios e restrições completos na issue #33. Não reabrir entregas aprovadas sem regressão comprovada; não usar Lovable Max, banco ou credenciais, não reduzir gates, não reescrever histórico e não publicar automaticamente.

**Estado executivo:** integração histórica concluída; fila residual aberta; NO-GO para nova release até saneamento e comprovação. O commit deste registro é exclusivamente documental; os resultados acima pertencem ao HEAD inspecionado e não constituem homologação de commits posteriores.
