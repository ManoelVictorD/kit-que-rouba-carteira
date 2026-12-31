# Design: Kit Que Rouba Carteira

Identidade de raio-x de bagagem: fundo escuro azulado, contorno neon contido, selo de achado e lista de conferencia. Diferente do modelo.

Dor: Oito pacotes falsos mcp-*-kit publicados em 29/12/2026 baixam roubador de carteira e seguem em espelhos apos a remocao dos registros.

Fonte e data: Vigilance e OpenSSF MAL-2026-22458 a MAL-2026-22465, 29 e 30/12/2026: 20 versoes de oito pacotes npm e PyPI removidas em cerca de uma hora, espelhos ainda servindo em 30/12/2026.

Limites: Nao prova que a maquina esta limpa: se o pacote rodou, mova fundos para carteira nova em aparelho limpo, rotacione senhas e considere reinstalar o sistema, conforme as fontes.

## Jornada da tarefa principal
Blueprint de serviço, Percurso cognitivo, Divulgação progressiva e tree testing como praticas de UX da jornada. Estados vazio, erro, carregando e sucesso, foco visivel e movimento reduzido.


## Arsenal aplicado (referencia, decisao, evidencia)

- Referencia estudada: Zipstack/unstract (A104). Decisao sustentada: extracao estruturada de texto de configuracao. Evidencia no produto: auditor local de config, package e lockfile sem executar pacote.
- Referencia estudada: phpstan/phpstan (A109). Decisao sustentada: regra estatica nomeada por achado. Evidencia no produto: kit.js com veredito e substituicao oficial por pacote.
