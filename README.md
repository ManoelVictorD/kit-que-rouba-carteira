# Kit Que Rouba Carteira

Auditor local de configuracoes e lockfiles contra os oito pacotes falsos mcp-*-kit que baixam roubador de carteira, com lista, fontes e roteiro de resposta.

**Demo:** https://manoelvictord.github.io/kit-que-rouba-carteira/

## A dor

Oito pacotes falsos mcp-*-kit publicados em 29/12/2026 baixam roubador de carteira e seguem em espelhos apos a remocao dos registros.

Fonte e data: Vigilance e OpenSSF MAL-2026-22458 a MAL-2026-22465, 29 e 30/12/2026: 20 versoes de oito pacotes npm e PyPI removidas em cerca de uma hora, espelhos ainda servindo em 30/12/2026.

## O que faz

Automacao local: cole ou carregue configuracao de cliente MCP, package.json, lockfile ou requirements e receba achados dos oito nomes e versoes, substituicao oficial sugerida e roteiro de resposta se o pacote rodou. Nada sai do aparelho e nenhum pacote e executado.

## Como usar

Abra a demo, cole a configuracao ou o lockfile e leia os achados antes de iniciar qualquer servidor MCP.

## Limites honestos

Nao prova que a maquina esta limpa: se o pacote rodou, mova fundos para carteira nova em aparelho limpo, rotacione senhas e considere reinstalar o sistema, conforme as fontes.

Ferramenta educativa e gratuita, sem vinculo com orgao publico ou empresa citada. Nao coleta dados, nao pede senha e nao substitui orientacao profissional do caso concreto. Fatos conferidos em 31/12/2026; frescor dos dados ate 28/02/2027, com gate que falha ao vencer.

## Seguranca

Baseline de seguranca do programa aplicada integralmente: CSP restritiva, sem innerHTML com dado externo, testes unitarios, de integracao, fuzz, mutacao quando aplicavel, gate visual com console silencioso e axe, CodeQL, Semgrep, gitleaks, trufflehog, Scorecard, SBOM e protecao da branch main com checks obrigatorios. Modelo de ameacas em `THREAT-MODEL.md`.

Tripwire de deteccao (A49): https://canarytokens.com/tags/articles/images/6qfyly9qczpy7e867j9wy9iib/index.html

## Licenca

MIT. Autor: Manoel Victor Duarte.

Matriz de testes: docs/MATRIZ-TESTES.md
