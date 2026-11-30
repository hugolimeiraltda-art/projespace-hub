import { describe, it, expect } from 'bun:test';
import { parseEapProposal, eapImportRows } from './eap-import.ts';

describe('Importação de Orçamento IA na EAP', () => {
  it('preserva nome, funcionamento e equipamentos do ambiente sem trazer conclusão da execução', () => {
    const [env] = parseEapProposal(JSON.stringify({ itens: { ambientes: [{ nome: 'Portaria', descricao_funcionamento: 'Entrada pelo facial.', equipamentos: ['Leitor facial', { nome: 'Câmera', qtd: 2, instalado: true }] }] } }));
    expect(env.nome).toBe('Portaria');
    expect(env.descricao).toBe('Entrada pelo facial.');
    expect(env.equipamentos).toEqual([{ nome: 'Leitor facial', instalado: false }, { nome: 'Câmera', qtd: 2, instalado: false }]);
  });
  it('acrescenta ambientes após os existentes e identifica o orçamento de origem', () => {
    const envs = parseEapProposal(JSON.stringify({ itens: { ambientes: [{ nome: 'Portaria' }, { nome: 'Garagem' }] } }));
    const rows = eapImportRows(envs, 'obra', 'orcamento', [0, 7]);
    expect(rows.map(row => row.ordem)).toEqual([8, 9]);
    expect(rows.map(row => row.origem_ambiente_indice)).toEqual([0, 1]);
    expect(rows[0].origem_sessao_id).toBe('orcamento');
  });
  it('não cria um ambiente fictício para proposta vazia ou inválida', () => {
    expect(() => parseEapProposal('{}')).toThrow('A proposta não tem ambientes nem equipamentos.');
    expect(() => parseEapProposal('texto sem JSON')).toThrow('proposta estruturada válida');
  });
  it('mantém quantidades dos equipamentos avulsos nas propostas sem ambientes', () => {
    const [env] = parseEapProposal(JSON.stringify({ itens: { avulsos: [{ nome: 'Câmera', qtd: 3 }] } }));
    expect(env.equipamentos[0]).toEqual({ nome: 'Câmera', qtd: 3, instalado: false });
  });
  it('importa apenas fotos identificadas e mantém o limite de 15', () => {
    const [env] = parseEapProposal(JSON.stringify({ itens: { ambientes: [{ fotos: ['foto.webp', 'ausente', ...Array(20).fill('https://example.org/foto.webp')] }] } }), { 'foto.webp': 'orc:foto.webp' });
    expect(env.fotos_antes.length).toBe(15);
    expect(env.fotos_antes[0]).toBe('orc:foto.webp');
    expect(env.fotos_antes.includes('ausente')).toBe(false);
  });
});