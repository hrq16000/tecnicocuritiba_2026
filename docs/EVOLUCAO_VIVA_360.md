# Evolução Viva 360° — Técnico Curitiba 2026

**Atualizado:** 30/11/2026  
**Status:** diretriz universal obrigatória, aditiva e Home-first.  
**Escopo:** todas as páginas e superfícies deste projeto, não somente a Home.

## 1. Regra obrigatória

A experiência deve ser dinâmica, interativa, responsiva e visualmente memorável. Em cada página, explorar ativamente o máximo de recursos relevantes de Design Engineering, Motion Design, UX/UI e engenharia de interação. O uso precisa ser **visível no produto e comprovável no código** — não basta citar uma skill ou instalar uma dependência.

“Máximo” significa máxima utilização pertinente, não ligar indiscriminadamente todos os efeitos. Preservar a identidade deste projeto; não uniformizar os sites do ecossistema nem copiar marcas, layouts ou ativos de terceiros.

## 2. Repertório a explorar

- **Emil Kowalski Skills:** emil-design-eng, animate, choreograph, find-animation-opportunities, improve-animations, review-animations, animation-performance, gestures, mobile-native, apple-design, prototype, break-ui e remove-animations.
- **Reanimate:** estudar referências, capturar sequências e reconstruir movimentos específicos quando a ferramenta for compatível. Não presumir instalação nem adicionar Reanimate como dependência de runtime.
- **React Bits, GSAP/ScrollTrigger, Transitions.dev, TasteSkill e bibliotecas locais:** explorar componentes, timelines, scroll, transições e direção de arte conforme necessidade, licença, SSR, bundle e arquitetura.
- **Recursos existentes:** priorizar tokens, componentes e bibliotecas já presentes antes de instalar outro motor de animação.

Para cada página, registrar capacidades como `REQUIRED`, `OPTIONAL` ou `NOT_APPLICABLE`, com evidência. Anotar recursos utilizados, rejeitados, bloqueados ou não aplicáveis e a justificativa. Não declarar indisponibilidade sem verificar.

## 3. Implantação progressiva — Home primeiro

### R1 — Home completa
**Ponto inicial específico:** FastHeroSection, ProblemSignals, LazyOnVisible e HomeDeferredSections; auditar o uso real das 56 keyframes, ampliar a cobertura de reduced-motion e reduzir decoração/blur dispendiosos antes de acrescentar efeitos.

Evoluir a Home como jornada completa: hero e primeira dobra, hierarquia editorial, entrada coreografada, fundos e mídia contextuais, scroll/reveal, profundidade, cards, feedback dos controles, prova real e CTA principal. O CTA e o conteúdo essencial devem estar disponíveis imediatamente, sem esperar animações ou hidratação.

### R2 — Navegação e estrutura global
Header, menus, submenus, navegação mobile, transições de rota, estados ativos, foco, carregamento, skeletons e feedback de navegação.

### R3 — Páginas principais
Aplicar progressivamente às páginas de serviços/categorias, busca/resultados/listagens, perfis ou produtos, detalhes, comparadores, galerias, artigos, guias, FAQ e páginas locais. Cada tipo de página recebe composição e movimento próprios.

### R4 — Conversão e operação
Formulários, filtros, autocomplete, modais/sheets, funis, checkout, confirmações, estados de loading/sucesso/erro, painéis e administração. Priorizar resposta funcional e feedback; evitar animações em listas ou ações de alta frequência.

### R5 — Refinamento global
Harmonizar tokens e componentes, eliminar efeitos redundantes, revisar conteúdo, navegação, responsividade, acessibilidade, SEO/SSR e performance. Não considerar a Home como conclusão do projeto.

## 4. Contrato técnico e visual

- Motion com propósito: orientar hierarquia, explicar transição, confirmar ação ou comunicar estado.
- Priorizar `transform` e `opacity`; evitar layout thrashing, `transition: all`, loops constantes e animações que atrasem conversão.
- Respeitar `prefers-reduced-motion`; conteúdo e funcionalidade permanecem completos sem movimento.
- Desktop, tablet e mobile: 1440, 768 e 390 px; toque e teclado são cidadãos de primeira classe.
- Preservar identidade, marca, dados reais, privacidade, SEO, SSR, indexabilidade, estabilidade visual e arquitetura local.
- 3D, WebGL, Canvas, partículas, parallax e scroll storytelling devem ser avaliados explicitamente; usar quando melhorarem a compreensão ou a experiência, com fallback estático.
- Não instalar todas as bibliotecas. Verificar versão, licença, compatibilidade e custo antes de reutilizar código.
- Verificações proporcionais ao risco; não repetir suítes completas sem motivo nem ignorar falhas críticas.

## 5. Registro e conciliação

Antes de cada mudança: consultar `AGENTS.md`, skills, documentação, `main`, PRs, branches e commits; reutilizar contribuições existentes e não abrir PR concorrente.

A cada micro-rodada, documentar:
1. páginas e componentes evoluídos;
2. skills/recursos realmente utilizados e evidência;
3. recursos avaliados e rejeitados, com motivo;
4. arquivos e decisões alterados;
5. commit, branch/PR, integração e publicação, distinguindo cada estado;
6. pendências e próximo checkpoint.

**Fluxo:** consultar → conciliar → implementar → documentar → commit/push → integrar pelo fluxo local → publicar quando autorizado e seguro → confirmar o SHA efetivamente publicado.

Esta diretriz não autoriza mudanças de banco, pagamentos, DNS, segredos, infraestrutura, contratos comerciais ou produção fora do escopo específico aprovado.

## 6. Primeiro checkpoint

Concluir a Home como primeira superfície visual, sem limitar a evolução a ela. Depois avançar R2–R5, reaproveitando os recursos e decisões da própria aplicação. Manter o histórico cumulativo para que outros chats e agentes continuem sem reiniciar trabalho.


## R1 — primeira micro-rodada de motion contextual (30/11/2026)

- **Implementado na branch** `feat/tc-r1-home-reveal-20261130`: a área de descoberta de sintomas recebe scroll reveal progressivo usando as classes já existentes `anim-fade-up`, `anim-ready` e `anim-visible`; os links de sintomas reaproveitam `hover-soft` para elevação e feedback.
- O observer é local à Home, observa apenas `[data-home-reveal]` abaixo da primeira dobra e revela uma única vez. Hero, H1 e CTA principal permanecem visíveis imediatamente; não há ocultação de conteúdo crítico.
- **Fallback:** sem JavaScript, sem IntersectionObserver ou com `prefers-reduced-motion: reduce`, o conteúdo permanece visível e estático. Nenhuma biblioteca, dependência, keyframe novo ou script externo foi instalado.
- **Arquivos runtime:** `src/pages/Index.tsx` e `src/components/ProblemSignals.tsx`. Commits: `dbc00cf93ec4ab24bb7622e70ae1d992e9e58d76`, `a91d863111a4e05713cfbad12813bc72998347a1`.
- **Recursos existentes efetivamente reutilizados:** IntersectionObserver nativo, tokens de easing, sistema CSS de scroll reveal e `hover-soft`. Reanimate continua como referência metodológica, não como dependência.
- **Não concluído:** R1 da Home completa. Ainda faltam coreografia de demais seções, auditoria das 56 keyframes/blur, revisão de mídia e validação responsiva/teclado. R2–R5 não iniciadas.
- **Gate:** CI pré-merge da PR #23 aprovado integralmente (Build, E2E, Lighthouse, Lighthouse heavy posts, performance local, a11y, JSON-LD, imagens, segurança e GA4/UTMs). PR #23 integrada à main no merge SHA `4d887ea53bd83e948842e49397df9c4ea4eb2cc8`. Workflows pós-merge ainda em execução; publicação e QA visual manual no host autorizado permanecem pendentes.


### Estado de integração — 30/11/2026
- PR #23 integrada à `main`, SHA `4d887ea53bd83e948842e49397df9c4ea4eb2cc8`. O delta da primeira micro-rodada R1 já não está isolado em branch.
- CI pré-merge aprovado; workflows pós-merge ainda em execução na última consulta. Não confundir com publicação.
- O release permanece protegido por dispatch manual e confirmação do proprietário; não executar sem confirmação e sem verificar host/rollback.
- R1 continua parcial: a Home inteira e as superfícies R2–R5 ainda precisam de evolução progressiva.
