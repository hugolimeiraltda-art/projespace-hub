type RecordValue = Record<string, unknown>;
export type EapImportEquipment = { nome: string; qtd?: number; instalado: boolean };
export type EapImportEnvironment = { nome: string; tipo: string | null; descricao: string | null; equipamentos: EapImportEquipment[]; fotos_antes: string[] };
const record = (value: unknown): RecordValue => value && typeof value === 'object' && !Array.isArray(value) ? value as RecordValue : {};
const list = (value: unknown): unknown[] => Array.isArray(value) ? value : [];
const text = (value: unknown): string => typeof value === 'string' ? value.trim() : '';

function equipment(value: unknown): EapImportEquipment | null {
  if (typeof value === 'string') return value.trim() ? { nome: value.trim(), instalado: false } : null;
  const item = record(value);
  const nome = text(item.nome) || text(item.descricao);
  if (!nome) return null;
  const qty = Number(item.qtd ?? item.quantidade);
  return { nome, ...(Number.isFinite(qty) && qty > 0 ? { qtd: qty } : {}), instalado: false };
}

export function parseEapProposal(proposal: string, media: Record<string, string> = {}): EapImportEnvironment[] {
  let parsed: RecordValue;
  try { parsed = record(JSON.parse(proposal)); } catch { throw new Error('Este orçamento não possui uma proposta estruturada válida.'); }
  const itens = record(parsed.itens);
  let environments = list(itens.ambientes);
  if (!environments.length) {
    const items = [...list(itens.kits), ...list(itens.avulsos)];
    if (!items.some((item) => equipment(item))) throw new Error('A proposta não tem ambientes nem equipamentos.');
    environments = [{ nome: 'Geral', tipo: 'geral', equipamentos: items }];
  }
  return environments.map((value, index) => {
    const env = record(value);
    return {
      nome: text(env.nome) || `Ambiente ${index + 1}`,
      tipo: text(env.tipo) || null,
      descricao: text(env.descricao_funcionamento) || text(env.descricao) || null,
      equipamentos: list(env.equipamentos).map(equipment).filter((item): item is EapImportEquipment => item !== null),
      fotos_antes: list(env.fotos).map((photo) => {
        const path = text(photo);
        return /^https?:\/\//.test(path) ? path : media[path];
      }).filter((path): path is string => Boolean(path)).slice(0, 15),
    };
  });
}

export function eapImportRows(environments: EapImportEnvironment[], projectId: string, sessionId: string, existingOrders: number[]) {
  const start = existingOrders.length ? Math.max(...existingOrders) + 1 : 0;
  return environments.map((env, index) => ({ ...env, project_id: projectId, ordem: start + index, origem_sessao_id: sessionId, origem_ambiente_indice: index }));
}