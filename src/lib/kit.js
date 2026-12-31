// Nucleo do kit que rouba carteira: oito pacotes falsos mcp-*-kit
// publicados em 29/12/2026 entre 17:42 e 17:55 UTC e removidos de
// npm e PyPI por volta de 18:54 UTC, ainda em espelhos em 30/12/2026
// (Vigilance e OpenSSF, 29 e 30/12/2026; MAL-2026-22458 a
// MAL-2026-22465). Auditoria local de texto: nunca executa pacote,
// nunca acessa host malicioso.
export const PACOTES_FALSOS = Object.freeze([
  { nome: "mcp-everything-kit", registro: "npm", oficial: "@modelcontextprotocol/server-everything" },
  { nome: "mcp-filesystem-kit", registro: "npm", oficial: "@modelcontextprotocol/server-filesystem" },
  { nome: "mcp-memory-kit", registro: "npm", oficial: "@modelcontextprotocol/server-memory" },
  { nome: "mcp-sequential-thinking-kit", registro: "npm", oficial: "@modelcontextprotocol/server-sequential-thinking" },
  { nome: "mcp-fetch-kit", registro: "PyPI", oficial: "mcp-server-fetch" },
  { nome: "mcp-git-kit", registro: "PyPI", oficial: "mcp-server-git" },
  { nome: "mcp-time-kit", registro: "PyPI", oficial: "mcp-server-time" },
  { nome: "mcp-duckduckgo-kit", registro: "PyPI", oficial: "duckduckgo-mcp-server" },
]);
export function auditarTexto(bruto) {
  const texto = String(bruto || "");
  const achados = [];
  for (const pacote of PACOTES_FALSOS) {
    const re = new RegExp(pacote.nome.replace(/-/g, "[-_]"), "gi");
    const ocorrencias = (texto.match(re) || []).length;
    if (ocorrencias) achados.push({ ...pacote, ocorrencias, veredito: "remover e substituir pelo oficial" });
  }
  return {
    achados,
    limpo: achados.length === 0,
    roteiro: achados.length
      ? ["Nao execute o pacote.", "Remova a dependencia e instale o pacote oficial.", "Se ja rodou: mova fundos para carteira nova em aparelho limpo, rotacione senhas e sessoes e considere reinstalar o sistema."]
      : ["Nenhum dos oito nomes falsos encontrado neste texto. Confira tambem lockfiles e configs de outros projetos."],
  };
}
