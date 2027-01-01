# Runbook do auditor de pacotes falsos MCP

## Subida
Vitrine pelo Pages e CLI local a partir do mesmo nucleo `src/lib/auditor.js`.
Antes de publicar, `npm test` e o exemplo pronto precisam apontar os oito
pacotes mcp-*-kit conhecidos sem buscar nenhuma URL e sem executar o material
colado. Lista nova de pacote falso entra com fonte e data, nunca por boato.

## Saude
Uptime horario da pagina e do security.txt. Saude do auditor e a lista
continuar valendo: pacote removido do registro continua em espelho, entao
achado antigo nao some so porque o registro limpou. Frescor vencido pede
reconferencia da fonte antes de qualquer texto de tudo limpo.

## Diagnostico de achado errado
Falso positivo: confira se o nome casa por semelhanca ou se e o pacote
legitimo com escopo diferente. Falso negativo: o lockfile pode trazer o nome
com versao travada em outro caminho; reproduza com o trecho minimo em teste,
sem instalar o pacote suspeito em maquina nenhuma.

## Rollback
Reverter o commit da lista ou da regra e republicar a vitrine anterior. Se um
pacote sair da lista por engano, o rollback restaura o alerta no mesmo dia e
o CHANGELOG registra o intervalo em que a pagina ficou sem aquele nome.

## Escalacao e contatos
Mantenedor: Manoel Victor Duarte. Carteira possivelmente exposta nao espera
fila: o roteiro de resposta manda revogar chaves e mover fundos de carteira
limpa antes de qualquer investigacao fina, e o contato de seguranca e o do
SECURITY.md.
