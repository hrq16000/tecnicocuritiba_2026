# AGENTS.md — tecnicocuritiba_2026

Instruções incrementais para referências visuais. Consultar antes o README e os contratos locais.

## Adoção controlada de referências visuais (17/11/2026)

- **TasteSkill** (https://www.tasteskill.dev/): adotar método de direção visual, originalidade, tipografia e revisão responsiva; não importar um template universal.
- **Transitions.dev** (https://transitions.dev/): preferir CSS para microtransições com propósito; respeitar `prefers-reduced-motion`, foco visível, teclado e touch.
- **React Bits** (https://reactbits.dev/): reutilizar componente gratuito apenas se compatível, sob análise MIT + Commons Clause, dependências, LCP e hidratação; sem Pro sem licença.
- **RiseClub** (https://riseclub.tech/): observar ideias de comunidade, cursos e notícias; produzir conteúdo original, nunca copiar marca, interface, imagens ou base de usuários.
- Escopo: Portal técnico: destacar decisão do visitante, comparação de serviços e mobilidade; proteger SEO local, links, preços e WhatsApp existentes.
- Implementar mudanças funcionais só em PRs pequenas com gates existentes, QA em 390/1440 quando houver UI e fallback sem animação. Preservar SEO, privacidade, dados, integrações e produção.
- Não instalar CLIs, skills, pacotes externos ou serviços pagos de forma automática. Regras existentes do projeto têm precedência.

## Padrão anti-site genérico — R8/10
- Para trabalho visual autorizado, ler `docs/skills/ANTI_GENERIC_EXPERIENCE.md` antes do código. A diretriz integra TasteSkill, Transitions.dev, React Bits e Emil Kowalski; não substitui as regras específicas deste repositório.

## Design engineering premium — Emil Kowalski (27/11/2026)

- Para qualquer trabalho visual autorizado, ler `docs/skills/EMIL_DESIGN_ENGINEERING.md` antes de editar runtime. Aplicar diagnóstico, direção de arte autoral, decisão de motion por frequência/propósito, performance, reduced motion e QA 390/768/1440; reaproveitar tokens e bibliotecas existentes.
- Referência oficial: https://github.com/emilkowalski/skills. As regras específicas deste repositório permanecem prioritárias. Esta documentação não autoriza execução automática de scripts, instalações, mudanças de código ou deploy.

## Padrão universal de contato e seleção contextual (27/11/2026)

- **Privacidade e identidade:** não publicar faixas decorativas de “Informações de contato” com e-mail operacional, cidade/endereço da operação, nome institucional antigo (Ping Soluções) ou cartões redundantes. Usar a marca própria do projeto e o canal/funil oficial existente. Não substituir a razão social por um nome inventado: aguardar a nova identidade confirmada. Distinguir informação promocional de identificação legal obrigatória, requisitos do comércio, privacidade/LGPD, endereço de cliente/loja autorizado e área geográfica de atendimento/SEO; preservar contratos e dados privados, sem alterar CNPJ, termos, integrações ou dados de terceiros por inferência.
- **Funil contextual em popup:** em CTAs de atendimento, orçamento, suporte, indicação ou cadastro, abrir o fluxo canônico sobre a página de origem (dialog/modal acessível, sheet no mobile quando adequado). Não navegar para uma página de contato como caminho comum. Preservar a rota e posição de scroll e capturar origem/posicionamento, especialidade, problema, objetivo, cidade/UF/bairro, modalidade/urgência apenas quando realmente conhecidos pela rota/ação ou selecionados pelo visitante. Reaproveitar contexto existente; não perguntar novamente nem obrigar a selecionar o que já foi confirmado. Permitir revisar/corrigir antes do envio. Manter link direto existente como fallback SSR/sem JS ou entrada deliberada, sem duplicar funil. Foco inicial e retorno ao gatilho, Escape, scroll interno, acessibilidade/teclado e reduced-motion; não perder rascunho por fechamento acidental.
- **Seleção inteligente universal:** para campos de escolha pesquisáveis (objetivo, especialidade, categoria, município, UF/bairro, serviço/produto, filtros e seletores administrativos compatíveis), permitir digitação + sugestões/autocomplete + seleção; não exigir percorrer catálogos extensos. Preferir componente combobox acessível já existente ou nativo comprovado; busca tolerante a caixa/acentos e sinônimos do catálogo, resultados priorizados e limitados, grupos quando úteis, estados vazio/loading/erro, navegação ↑/↓/Enter/Escape, toque e foco. Escolha automática somente quando correspondência inequívoca e confirmável, sem fingir decisão do visitante; guardar IDs canônicos, texto livre apenas onde permitido, e opção “Outro”/manual. Para escolhas pequenas, priorizar clareza e interação simples; quando compatível, permitir digitar. Preservar validação no servidor, catálogos, permissões, consentimento e contratos de checkout.
- **Contexto e dados:** prioridade = escolha explícita do visitante > contexto inequívoco da página/gatilho > defaults seguros; nunca sobrescrever edição ou inferir cidade/especialidade desconhecida. Origem imutável da abertura, UTM/atribuição sanitizadas; não incluir respostas, endereço, e-mail, telefone, dados privados, tokens ou texto livre em URL, analytics ou logs. Não armazenar ou enviar automaticamente; preservar as regras locais existentes de persistência autorizada, preços, revisão, consentimento e canal oficial.
- **QA/GO:** 390/768/1440 + teclado, reduced-motion, texto longo, lista de 100+ itens, pesquisa com/sem acento, vazio, seleção/auto-preenchimento explícito, edição/retorno, abrir/fechar na origem, contexto de serviço/cidade/problema e quatro intenções aplicáveis; nenhum envio real em QA. Preservar SSR, canonical, sitemap, SEO, LCP, acessibilidade, segurança, regras comerciais e isolamento por marca.
- **Execução:** norma permanente, não implementação estrutural automática. Inventariar os seletores/CTAs existentes, reutilizar a triagem/modal/combobox realmente compatível, integrar em micro-PR própria por projeto na futura rodada dedicada e publicar só com gates locais e confirmação. Não instalar dependências nem rodar agente/fila/Max do Lovable para esta documentação.

## Contrato de evolução do motor de atendimento e CRM (28/11/2026)

- Norma permanente e plano pós-ciclo visual: [docs/CONTRATO_MOTOR_ATENDIMENTO_E_CRM.md](docs/CONTRATO_MOTOR_ATENDIMENTO_E_CRM.md). Regras de cidade/bairro/UF contextual, classificação de modalidade, evidência necessária, persistência privada antes do WhatsApp, Google Sheets/CRM e CTA acessível. Respeitar o perfil local e os contratos vigentes. Registro documental; execução somente após concluir o ciclo visual atual.

## Contrato de SEO, descoberta por IA e inteligência comercial — Rodadas 21–30 (28/11/2026)

- Norma permanente: [docs/CONTRATO_SEO_CONHECIMENTO_IA.md](docs/CONTRATO_SEO_CONHECIMENTO_IA.md). Executar em micro-rodadas, começando por imagens sociais/metadata; depois Schema.org com auditoria, SEO técnico, conhecimento, preços reais, recomendações, simulador, analytics, autoridade temática e consolidação. Respeitar a aderência local, privacidade, dados reais, gates atuais e autorização específica de custos. Documentação não equivale a alteração funcional, merge, deploy, indexação ou recomendação por IA.

## Continuidade operacional — feito, em andamento e pendente (29/11/2026)

- Regra permanente: antes de cada intervenção, conferir AGENTS.md, documentação/roadmap local, HEAD da branch oficial, PRs/commits/checks e estado de publicação, conciliando as frentes paralelas. Respeitar escopo reservado, particularidades e infraestrutura deste projeto; não misturar dados, código ou credenciais de outros projetos.
- Atualizar o registro de evolução existente ao iniciar, durante mudanças de estado, ao pausar e ao finalizar cada micro-rodada: **feito** (evidências), **em andamento** (frente/responsável quando identificado, base/branch/PR, escopo/arquivos e próxima validação), **pendente** (prioridade e próxima ação), **bloqueado** (causa e pré-requisito). Se não houver registro equivalente, adotar `docs/STATUS_EXECUCAO.md`. Preservar histórico e decisões; não duplicar roadmaps ou criar painéis paralelos.
- Separar planejado, implementado, validado, integrado à branch oficial, sincronizado quando aplicável, publicado e homologado. Registrar SHA/PR, gates e resultados, evidência de produção, rollback seguro, pendências e contagem real de rodadas; não presumir sucesso nem inventar evidência. Ao retomar, usar esse checkpoint e atualizar somente o delta.
- Não repetir auditorias/implementações homologadas, não interromper trabalho alheio nem sobrescrever arquivos de outra frente; reconciliar diffs e contratos antes de merge. Micro-rodadas e QA proporcional; publication gate vigente e host autorizado de cada projeto. Documentação não equivale a release; sem credenciais/PII e sem fila/Max Mode Lovable ou gasto adicional presumido.


- Status operacional: consultar [docs/STATUS_EXECUCAO.md](docs/STATUS_EXECUCAO.md) antes de retomar branches/PRs. Evolução visual e fases R1–R5: [docs/EVOLUCAO_VIVA_360.md](docs/EVOLUCAO_VIVA_360.md). Atualizar somente o delta e confirmar HEAD/CI/publicação.
