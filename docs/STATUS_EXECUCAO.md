# Técnico Curitiba 2026 — status de execução

**Atualizado:** 15/12/2026  
**Repositório oficial:** `hrq16000/tecnicocuritiba_2026`  
**Branch oficial:** `main`  
**HEAD main de referência atual (após checkpoint documental):** `65fe76dd39b55b00dab97aa14ca4af1644b0f68d`  
**HEAD main auditado antes deste checkpoint:** `119b3120b94b0858f1bec831a89c2da3a28e9a2c`  
**HEAD main de partida histórico:** `e5cd7b782b6e31e09cc52478f161f1819bfe1f5d`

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


## Atualização — retomada pós-merge da PR #10 e TC-FILA-ZERO-R1 (15/12/2026)

### 1. Baseline Git reconciliada

- **MAIN atual consultada:** `119b3120b94b0858f1bec831a89c2da3a28e9a2c`.
- A comparação de `b131f7d68c8f650986003e869f37bd30961290b2...main` confirma que a MAIN contém o merge da PR #10 e está 15 commits à frente, sem divergência para trás.
- **PR #10:** fechada e MERGED. Branch `security/remove-versioned-env-20260929`; HEAD final `40cd186fa84423cf5cfd360f901cb60d6bfae8b7`; merge commit `b131f7d68c8f650986003e869f37bd30961290b2`. Não reabrir nem reaplicar.
- O último commit da PR, `40cd186`, corrigiu a sequência do E2E da seção “Como funciona”: o teste agora ativa primeiro o limite lazy externo da Home e só então procura o placeholder interno. A causa era o componente interno ainda não existir no DOM antes da montagem do contêiner pai.
- O tree testado pelo CI (`c191243f040d897258a13c57d9b5f81958866ebd`) coincide com o tree do merge commit da PR #10.
- **Run final da PR #10:** [45741958795](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/45741958795) — conclusão `success`. E2E: **336 testes, 334 passed, 2 skipped, 0 failed**. Build, Lighthouse, Lighthouse heavy posts, JSON-LD audit local, GA4/UTMs, imagens, a11y, performance local, E2E e resumo da PR concluídos com sucesso. IndexNow e SEO deploy hook ficaram `skipped`, conforme o gate manual; isso não é evidência de publicação.
- PR #11 e PR #13 continuam fechadas sem merge. Não reabrir sem demonstrar regressão ou delta não coberto.
- **PR aberta não relacionada:** [#38 — atualização automática do baseline Lighthouse](https://github.com/hrq16000/tecnicocuritiba_2026/pull/38), branch `chore/lh-baseline-auto`, HEAD `288c450692d7c3529d12f3f641c1c6269ced53b2`, dois arquivos alterados. Preservar e não misturar com as frentes desta fila.

### 2. Evidências atuais da MAIN e dos workflows agendados

**Workflows de push no HEAD MAIN `119b3120` (10/12):**
- CI [48597389969](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/48597389969): success.
- Security [48597389931](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/48597389931): success.
- Internal links [48597389889](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/48597389889): success.
- Lighthouse Production [48597389853](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/48597389853): success.

**Execuções agendadas mais recentes consultadas em 15/12:**
- Security [49432503896](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/49432503896): workflow success, mas o relatório não está limpo:
  - Bun Audit: **57 vulnerabilidades — 1 critical e 56 high**.
  - Gitleaks na árvore atual: **0 findings**.
  - Semgrep: **5 findings blocking** da regra `react-dangerouslysetinnerhtml`, nos arquivos `src/components/CasosReaisSection.tsx`, `src/components/GeoSpecificFAQs.tsx`, `src/components/LocalFAQSection.tsx`, `src/pages/bairros/BairroTemplate.tsx` e `src/pages/cftv/CFTVCityTemplate.tsx`.
  - O job terminou success, mas a etapa de enforcement do Bun Audit foi skipped nesta execução agendada; o relatório Semgrep ainda registrou os cinco achados. **Não classificar segurança como resolvida nem interpretar workflow verde como zero vulnerabilidades.** Os achados Semgrep exigem triagem da origem dos dados e da serialização JSON-LD/FAQ; não presumir XSS confirmado nem suprimir a regra sem evidência.
- JSON-LD Rich Results [49192328808](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/49192328808): failure no job `validate`. O log registra auditoria planejada de 27/27 rotas e `page.waitForFunction: Timeout 15000ms exceeded` em `scripts/validate-jsonld.mjs:89`. Isso comprova falha do mecanismo de espera/auditoria, **não** 27 schemas inválidos.
- Sitemap health [49388175031](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/49388175031): success.
- Validação do pool de imagens do blog [49404544668](https://github.com/hrq16000/tecnicocuritiba_2026/actions/runs/49404544668): success.
- O workflow diário de JSON-LD gerou alertas repetidos: issues [#34](https://github.com/hrq16000/tecnicocuritiba_2026/issues/34), [#35](https://github.com/hrq16000/tecnicocuritiba_2026/issues/35), [#36](https://github.com/hrq16000/tecnicocuritiba_2026/issues/36) e [#37](https://github.com/hrq16000/tecnicocuritiba_2026/issues/37). Consolidar a causa na issue-mestra #33; não criar outra issue diária manualmente nem fechar os alertas em massa sem reconciliação.

### 3. Continuidade — ordem de execução

A issue [#33 — TC-FILA-ZERO-R1](https://github.com/hrq16000/tecnicocuritiba_2026/issues/33) permanece aberta e é o ponto único de coordenação. O trabalho concluído na PR #10 não deve ser repetido.

- [x] **F1 — Governança / reconciliação:** baseline atualizada; PR #10, merge SHA, run E2E, estado da MAIN, PR #38 e alertas agendados reconciliados neste checkpoint.
- [ ] **F2 — Segurança (prioridade imediata):** mapear as 57 ocorrências Bun Audit por pacote, versão, severidade e dependência direta/transitiva; separar produção de desenvolvimento; planejar atualizações seletivas e revisar o lockfile. Corrigir e validar os cinco achados Semgrep nos contextos de JSON-LD/FAQ, verificando procedência dos dados e serialização segura. Não executar `bun audit fix --latest` indiscriminadamente, não reduzir severidade, não mascarar relatórios. Reexecutar frozen install, build, E2E e Security; critério: zero High/Critical confirmado e enforcement efetivamente bloqueante nos eventos aplicáveis.
- [ ] **F3 — JSON-LD em produção:** reproduzir o timeout de 15 s; identificar a primeira rota e a condição exata de espera; comparar HTML HTTP inicial, hidratação/DOM e dados estruturados. Corrigir a causa sem apenas ampliar timeout ou enfraquecer o gate. Executar auditoria completa 27/27 e distinguir erro de carregamento de erro de schema. Reconciliar os alertas #14, #17, #20, #21, #24–#32 e #34–#37 após a causa ser resolvida.
- [ ] **F4 — Produção e rollback:** identificar host/projeto efetivamente autorizado, vínculo domínio/repositório, SHA servido e release anterior; comprovar rollback. Os workflows de CI/Lighthouse não comprovam sozinhos o host nem o SHA publicado. Preservar o gate manual e não alterar DNS/infra.
- [ ] **F5 — Homologação final:** depois dos bloqueios de segurança e JSON-LD, executar CI integral no candidato; homologar visual em 390/768/1440 e os fluxos de pop-up, triagem, funil, WhatsApp, FAQ, SEO, acessibilidade e performance. Fazer smoke de produção somente após autorização e identificação comprovada do SHA servido.

### 4. Regras de retomada e estado de release

- Executar F2 e F3 em micro-rodadas isoladas, com branches/PRs próprias e escopos sem sobreposição. Não modificar a PR #38 nem reaplicar o delta da PR #10.
- Preservar os contratos e o histórico de Rodada 2.9/3.1, PRs #11/#13 fechadas sem merge e Evolução Viva 360° R1–R5. Não declarar fila zero apenas por ausência de PRs.
- Não publicar, não disparar IndexNow/SEO deploy hook manualmente, não alterar DNS, banco ou credenciais. Manter o gate `production_release_confirmed=true` e a variável de confirmação do proprietário.
- **Estado executivo em 15/12/2026: NO-GO para nova release.** PR #10 integrada e homologada no CI; segurança ainda apresenta vulnerabilidades/achados a triar; auditoria JSON-LD de produção continua falhando por timeout; host/SHA de produção e rollback ainda não comprovados. O checkpoint é documental e não autoriza publicação.
