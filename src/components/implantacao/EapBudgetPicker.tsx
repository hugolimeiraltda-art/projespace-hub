import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Loader2, Search, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { parseEapProposal, type EapImportEnvironment } from '@/lib/eap-import';

type Budget = { id: string; nome_cliente: string; filial: string | null; created_at: string; vendedor_nome: string | null };
const PAGE_SIZE = 20;

export function EapBudgetPicker({ open, onOpenChange, onImport, importing }: {
  open: boolean; onOpenChange: (open: boolean) => void; onImport: (id: string) => Promise<void>; importing: boolean;
}) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasNext, setHasNext] = useState(false);
  const [selected, setSelected] = useState<Budget | null>(null);
  const [preview, setPreview] = useState<EapImportEnvironment[]>([]);
  const [previewLoading, setPreviewLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    const timer = window.setTimeout(async () => {
      let query = supabase.from('orcamento_sessoes').select('id,nome_cliente,filial,created_at,vendedor_nome').not('proposta_gerada', 'is', null).order('created_at', { ascending: false }).order('id').range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
      if (search.trim()) query = query.ilike('nome_cliente', `%${search.trim().replace(/[%_]/g, '')}%`);
      const { data, error } = await query;
      if (!active) return;
      setError(error ? 'Não foi possível consultar os orçamentos.' : '');
      setBudgets((data || []).slice(0, PAGE_SIZE));
      setHasNext((data?.length || 0) > PAGE_SIZE);
      setLoading(false);
    }, 300);
    return () => { active = false; window.clearTimeout(timer); };
  }, [open, search, page]);

  useEffect(() => {
    if (!open) { setSelected(null); setPreview([]); }
  }, [open]);

  useEffect(() => {
    if (!selected || !open) return;
    let active = true;
    setPreviewLoading(true);
    setPreview([]);
    setError('');
    supabase.from('orcamento_sessoes').select('proposta_gerada').eq('id', selected.id).single().then(({ data, error }) => {
      if (!active) return;
      try {
        if (error) throw error;
        setPreview(parseEapProposal(data?.proposta_gerada || ''));
      } catch (e) { setError(e instanceof Error ? e.message : 'Não foi possível abrir a proposta.'); }
      setPreviewLoading(false);
    });
    return () => { active = false; };
  }, [selected, open]);

  return <Dialog open={open} onOpenChange={value => { if (!importing) onOpenChange(value); }}>
    <DialogContent className="max-w-2xl max-h-[90dvh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Importar Orçamento IA</DialogTitle>
        <DialogDescription>Ambientes existentes serão preservados. Os novos ambientes serão adicionados ao final da EAP.</DialogDescription>
      </DialogHeader>
      <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input aria-label="Buscar orçamento por cliente" placeholder="Buscar cliente" className="pl-9" value={search} onChange={e => { setSearch(e.target.value); setPage(0); setSelected(null); setPreview([]); }} disabled={importing} /></div>
      {loading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : <div className="max-h-60 overflow-y-auto divide-y border rounded-md">
        {!budgets.length && <p className="p-4 text-sm text-muted-foreground">Nenhum orçamento encontrado.</p>}
        {budgets.map(budget => <Button key={budget.id} variant={selected?.id === budget.id ? 'secondary' : 'ghost'} className="w-full h-auto rounded-none justify-start text-left py-3 whitespace-normal" disabled={importing} onClick={() => setSelected(budget)}>
          <span className="min-w-0"><span className="block font-medium break-words">{budget.nome_cliente}</span><span className="block text-xs text-muted-foreground">{budget.filial || 'Sem praça'} · {new Date(budget.created_at).toLocaleDateString('pt-BR')} · {budget.vendedor_nome || 'Sem vendedor'}</span></span>
        </Button>)}
      </div>}
      <div className="flex items-center justify-between"><Button size="icon" variant="outline" aria-label="Página anterior" disabled={page === 0 || loading || importing} onClick={() => setPage(p => p - 1)}><ChevronLeft className="h-4 w-4" /></Button><span className="text-sm text-muted-foreground">Página {page + 1}</span><Button size="icon" variant="outline" aria-label="Próxima página" disabled={!hasNext || loading || importing} onClick={() => setPage(p => p + 1)}><ChevronRight className="h-4 w-4" /></Button></div>
      {previewLoading && <Loader2 className="h-5 w-5 animate-spin mx-auto" />}
      {preview.length > 0 && <div className="space-y-2"><p className="text-sm font-medium">{preview.length} ambientes · {preview.reduce((sum, env) => sum + env.equipamentos.length, 0)} equipamentos</p><ul className="max-h-40 overflow-y-auto text-sm list-disc pl-5">{preview.map((env, index) => <li key={index}>{env.nome} · {env.equipamentos.length} equipamentos</li>)}</ul></div>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button disabled={!selected || !preview.length || previewLoading || importing} onClick={async () => { if (selected) await onImport(selected.id); }}>
        {importing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}Importar ambientes e equipamentos
      </Button>
    </DialogContent>
  </Dialog>;
}