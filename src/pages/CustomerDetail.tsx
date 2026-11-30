import { formatBRLInput, parseBRLNumber } from '@/lib/currency';
import { EapObra } from '@/components/implantacao/EapObra';
import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useMenuPermissions } from '@/hooks/useMenuPermissions';
import { ArrowLeft, Save, Loader2, Upload, Trash2, FileText, Image, Video, File, Calendar, Eye, Download } from 'lucide-react';
import { format, addMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { AdministradoresCondominio } from '@/components/AdministradoresCondominio';
import { TotensImplantacao } from '@/components/TotensImplantacao';
import { ImplantacaoHistoricoPPE } from '@/components/ImplantacaoHistoricoPPE';
import { DocumentacaoRede } from '@/components/DocumentacaoRede';
import { TapVendaResumo } from '@/components/TapVendaResumo';
import { OperacaoAssistidaResumo } from '@/components/OperacaoAssistidaResumo';
import { HistoricoImplantacao } from '@/components/HistoricoImplantacao';
import { EngineeringDeliverablesView } from '@/components/EngineeringDeliverablesView';
import { parseRedePlanilha, isPlanilhaRede } from '@/lib/redeImport';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const NOC_STATUS_OPTIONS = [
  { value: 'ATIVADO', label: 'Ativado no NOC' },
  { value: 'NAO_ATIVADO', label: 'Não ativado no NOC' },
];

const TELEFONIA_OPTIONS = [
  'APP + Apto + Celular',
  'APP + Celular',
  'Apto + Celular',
  'Apto',
  'Celular',
];


interface Customer {
  id: string;
  tipo_carteira?: 'PCI' | 'PPE' | string | null;
  contrato: string;
  alarme_codigo: string | null;
  razao_social: string;
  endereco: string | null;
  contato_nome: string | null;
  contato_telefone: string | null;
  mensalidade: number | null;
  taxa_ativacao: number | null;
  leitores: string | null;
  quantidade_leitores: number | null;
  filial: string | null;
  unidades: number | null;
  tipo: string | null;
  data_ativacao: string | null;
  data_termino: string | null;
  noc: string | null;
  sistema: string | null;
  app: string | null;
  transbordo: boolean;
  gateway: boolean;
  portoes: number;
  portas: number;
  dvr_nvr: number;
  cameras: number;
  zonas_perimetro: number;
  cancelas: number;
  totem_simples: number;
  totem_duplo: number;
  catracas: number;
  faciais_hik: number;
  faciais_avicam: number;
  faciais_outros: number;
  created_at: string;
}

interface CustomerDocument {
  id: string;
  nome_arquivo: string;
  arquivo_url: string;
  tipo_arquivo: string | null;
  tamanho: number | null;
  created_at: string;
}

export default function CustomerDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { getAccess } = useMenuPermissions();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const basePath = window.location.pathname.startsWith('/carteira-clientes-ppe') ? '/carteira-clientes-ppe' : '/carteira-clientes';
  const isPPE = basePath === '/carteira-clientes-ppe';
  const dataTable = isPPE ? 'ppe_customers' : 'customer_portfolio';

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'cadastro' | 'implantacao'>('cadastro');
  const [documents, setDocuments] = useState<CustomerDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [redeRefresh, setRedeRefresh] = useState(0);
  const [startingEap, setStartingEap] = useState(false);

  const [form, setForm] = useState({
    contrato: '',
    alarme_codigo: '',
    razao_social: '',
    endereco: '',
    contato_nome: '',
    contato_telefone: '',
    mensalidade: '',
    taxa_ativacao: '',
    leitores: '',
    quantidade_leitores: '',
    filial: '',
    unidades: '',
    tipo: '',
    data_ativacao: '',
    data_termino: '',
    noc: '',
    sistema: '',
    app: '',
    empresa: '',
    telefonia_funcionamento: '',

    portoes: '0',
    portas: '0',
    dvr_nvr: '0',
    cameras: '0',
    zonas_perimetro: '0',
    cancelas: '0',
    totem_simples: '0',
    totem_duplo: '0',
    catracas: '0',
    faciais_hik: '0',
    faciais_avicam: '0',
    faciais_outros: '0',
  });

  const menuAccess = getAccess(isPPE ? 'carteira-clientes-ppe' : 'carteira-clientes');
  const canEdit = user?.role === 'admin' || user?.role === 'implantacao' || menuAccess === 'completo';
  const canStartEap = user?.role === 'admin' || user?.role === 'implantacao' || (!isPPE && user?.role === 'projetos');

  const iniciarEap = async () => {
    if (!id || !canStartEap || startingEap) return;
    setStartingEap(true);
    try {
      const { data, error } = await supabase.rpc('iniciar_eap_cliente', { _customer_id: id, _ppe: isPPE });
      if (error) throw error;
      if (!data) throw new Error('Não foi possível vincular a EAP ao cliente.');
      setProjectId(data);
      toast({ title: 'EAP disponível para preenchimento' });
    } catch (error) {
      toast({ title: 'Não foi possível iniciar a EAP', description: error instanceof Error ? error.message : 'Tente novamente.', variant: 'destructive' });
    } finally { setStartingEap(false); }
  };

  useEffect(() => {
    if (id) {
      fetchCustomer();
      fetchDocuments();
    }
  }, [id]);

  const fetchCustomer = async () => {
    try {
      const { data, error } = await (supabase
        .from(dataTable as any) as any)
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setProjectId((data as any).project_id || null);
      const normalizedData = {
        ...data,
        tipo_carteira: isPPE ? 'PPE' : data.tipo_carteira,
        leitores: data.leitores || data.observacoes || null,
        quantidade_leitores: data.quantidade_leitores || null,
        unidades: data.unidades || null,
        transbordo: data.transbordo || false,
        gateway: data.gateway || false,
        portoes: data.portoes || 0,
        portas: data.portas || 0,
        dvr_nvr: data.dvr_nvr || 0,
        cameras: data.cameras || 0,
        zonas_perimetro: data.zonas_perimetro || 0,
        cancelas: data.cancelas || 0,
        totem_simples: data.totem_simples || 0,
        totem_duplo: data.totem_duplo || 0,
        catracas: data.catracas || 0,
        faciais_hik: data.faciais_hik || 0,
        faciais_avicam: data.faciais_avicam || 0,
        faciais_outros: data.faciais_outros || 0,
      };
      setCustomer(normalizedData);
      setForm({
        contrato: normalizedData.contrato,
        alarme_codigo: normalizedData.alarme_codigo || '',
        razao_social: normalizedData.razao_social,
        endereco: normalizedData.endereco || '',
        contato_nome: normalizedData.contato_nome || '',
        contato_telefone: normalizedData.contato_telefone || '',
        mensalidade: normalizedData.mensalidade?.toString() || '',
        taxa_ativacao: normalizedData.taxa_ativacao?.toString() || '',
        leitores: normalizedData.leitores || '',
        quantidade_leitores: normalizedData.quantidade_leitores?.toString() || '',
        filial: normalizedData.filial || '',
        unidades: normalizedData.unidades?.toString() || '',
        tipo: normalizedData.tipo || '',
        data_ativacao: normalizedData.data_ativacao || '',
        data_termino: normalizedData.data_termino || '',
        noc: normalizedData.noc || '',
        sistema: normalizedData.sistema || '',
        app: normalizedData.app || '',
        empresa: (data as any).empresa || '',
        telefonia_funcionamento: (data as any).telefonia_funcionamento || '',

        portoes: data.portoes?.toString() || '0',
        portas: data.portas?.toString() || '0',
        dvr_nvr: data.dvr_nvr?.toString() || '0',
        cameras: data.cameras?.toString() || '0',
        zonas_perimetro: data.zonas_perimetro?.toString() || '0',
        cancelas: data.cancelas?.toString() || '0',
        totem_simples: data.totem_simples?.toString() || '0',
        totem_duplo: data.totem_duplo?.toString() || '0',
        catracas: data.catracas?.toString() || '0',
        faciais_hik: data.faciais_hik?.toString() || '0',
        faciais_avicam: data.faciais_avicam?.toString() || '0',
        faciais_outros: data.faciais_outros?.toString() || '0',
      });
    } catch (error) {
      console.error('Error fetching customer:', error);
      toast({
        title: 'Erro ao carregar cliente',
        description: 'Não foi possível carregar os dados do cliente.',
        variant: 'destructive',
      });
      navigate(basePath);
    } finally {
      setLoading(false);
    }
  };

  const fetchDocuments = async () => {
    try {
      const { data, error } = await supabase
        .from('customer_documents')
        .select('*')
        .eq('customer_id', id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDocuments(data || []);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };

  const handleSave = async () => {
    if (!canEdit) return;

    setSaving(true);
    try {
      const payload = isPPE ? {
        contrato: form.contrato,
        alarme_codigo: form.alarme_codigo || null,
        razao_social: form.razao_social,
        endereco: form.endereco || null,
        contato_nome: form.contato_nome || null,
        contato_telefone: form.contato_telefone || null,
        mensalidade: form.mensalidade ? parseBRLNumber(form.mensalidade) : null,
        taxa_ativacao: form.taxa_ativacao ? parseBRLNumber(form.taxa_ativacao) : null,
        filial: form.filial || null,
        tipo: form.tipo || null,
        data_ativacao: form.data_ativacao || null,
        data_termino: form.data_termino || null,
        noc: form.noc || null,
        sistema: form.sistema || null,
        app: form.app || null,
        cameras: parseInt(form.cameras) || 0,
        observacoes: form.leitores || null,
      } : {
        contrato: form.contrato,
        alarme_codigo: form.alarme_codigo || null,
        razao_social: form.razao_social,
        endereco: form.endereco || null,
        contato_nome: form.contato_nome || null,
        contato_telefone: form.contato_telefone || null,
        mensalidade: form.mensalidade ? parseBRLNumber(form.mensalidade) : null,
        taxa_ativacao: form.taxa_ativacao ? parseBRLNumber(form.taxa_ativacao) : null,
        leitores: form.leitores || null,
        quantidade_leitores: form.quantidade_leitores ? parseInt(form.quantidade_leitores) : null,
        filial: form.filial || null,
        unidades: form.unidades ? parseInt(form.unidades) : null,
        tipo: form.tipo || null,
        data_ativacao: form.data_ativacao || null,
        data_termino: form.data_termino || null,
        noc: form.noc || null,
        sistema: form.sistema || null,
        app: form.app || null,
        empresa: form.empresa || null,
        telefonia_funcionamento: form.telefonia_funcionamento || null,

        portoes: parseInt(form.portoes) || 0,
        portas: parseInt(form.portas) || 0,
        dvr_nvr: parseInt(form.dvr_nvr) || 0,
        cameras: parseInt(form.cameras) || 0,
        zonas_perimetro: parseInt(form.zonas_perimetro) || 0,
        cancelas: parseInt(form.cancelas) || 0,
        totem_simples: parseInt(form.totem_simples) || 0,
        totem_duplo: parseInt(form.totem_duplo) || 0,
        catracas: parseInt(form.catracas) || 0,
        faciais_hik: parseInt(form.faciais_hik) || 0,
        faciais_avicam: parseInt(form.faciais_avicam) || 0,
        faciais_outros: parseInt(form.faciais_outros) || 0,
      };

      const { error } = await supabase
        .from(dataTable as any)
        .update(payload)
        .eq('id', id);

      if (error) throw error;
      toast({ title: 'Cliente atualizado!', description: 'Os dados foram salvos com sucesso.' });
      const returnToObra = new URLSearchParams(window.location.search).get('returnToObra');
      if (returnToObra) {
        navigate(`/startup-projetos?tab=${returnToObra}&newObraCustomerId=${id}`);
        return;
      }
      fetchCustomer();
    } catch (error: any) {
      console.error('Error saving customer:', error);
      toast({
        title: 'Erro ao salvar',
        description: error.message || 'Não foi possível salvar as alterações.',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!canEdit || !event.target.files?.length) return;

    const files = Array.from(event.target.files);
    setUploading(true);

    try {
      for (const file of files) {
        const fileExt = file.name.split('.').pop();
        const filePath = `${id}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('customer-documents')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        // Store the file path, not the public URL (bucket is private)
        const { error: insertError } = await supabase
          .from('customer_documents')
          .insert({
            customer_id: id,
            nome_arquivo: file.name,
            arquivo_url: filePath, // Store path instead of full URL
            tipo_arquivo: file.type,
            tamanho: file.size,
          });

        if (insertError) throw insertError;

        // Se for planilha de documentação de rede (clientes PCI), importa automaticamente
        if (!isPPE && isPlanilhaRede(file.name)) {
          try {
            const { eqRows, lkRows } = parseRedePlanilha(await file.arrayBuffer());
            if (eqRows.length) {
              await supabase
                .from('customer_rede_equipamentos')
                .insert(eqRows.map((r, i) => ({ ...r, customer_id: id, ordem: i })) as never);
            }
            if (lkRows.length) {
              await supabase
                .from('customer_rede_links')
                .insert(lkRows.map((r, i) => ({ ...r, customer_id: id, ordem: i })) as never);
            }
            if (eqRows.length || lkRows.length) {
              setRedeRefresh((v) => v + 1);
              toast({
                title: 'Documentação de Rede atualizada',
                description: `${eqRows.length} equipamento(s) e ${lkRows.length} link(s) importados de ${file.name}.`,
              });
            }
          } catch (e) {
            console.error('Erro ao importar planilha de rede:', e);
          }
        }
      }

      toast({ title: 'Upload concluído!', description: `${files.length} arquivo(s) enviado(s) com sucesso.` });
      fetchDocuments();
    } catch (error: any) {
      console.error('Error uploading file:', error);
      toast({
        title: 'Erro no upload',
        description: error.message || 'Não foi possível enviar o arquivo.',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const getSignedUrl = async (filePath: string): Promise<string | null> => {
    try {
      // Check if it's already a full URL (old records)
      if (filePath.startsWith('http')) {
        // Extract the path from old URLs
        const pathMatch = filePath.match(/customer-documents\/(.+)/);
        if (pathMatch) {
          const { data, error } = await supabase.storage
            .from('customer-documents')
            .createSignedUrl(pathMatch[1], 3600); // 1 hour expiry
          if (error) throw error;
          return data.signedUrl;
        }
        return filePath;
      }
      
      const { data, error } = await supabase.storage
        .from('customer-documents')
        .createSignedUrl(filePath, 3600); // 1 hour expiry
      if (error) throw error;
      return data.signedUrl;
    } catch (error) {
      console.error('Error getting signed URL:', error);
      return null;
    }
  };

  const handleOpenDocument = async (doc: CustomerDocument) => {
    const url = await getSignedUrl(doc.arquivo_url);
    if (url) {
      window.open(url, '_blank');
    } else {
      toast({
        title: 'Erro ao abrir arquivo',
        description: 'Não foi possível gerar o link de acesso.',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteDocument = async (doc: CustomerDocument) => {
    if (!canEdit) return;
    if (!confirm(`Excluir o arquivo "${doc.nome_arquivo}"?`)) return;

    try {
      // Get the file path - either direct path or extracted from URL
      let filePath = doc.arquivo_url;
      if (filePath.startsWith('http')) {
        const pathMatch = filePath.match(/customer-documents\/(.+)/);
        if (pathMatch) {
          filePath = pathMatch[1];
        }
      }
      
      await supabase.storage.from('customer-documents').remove([filePath]);

      const { error } = await supabase
        .from('customer_documents')
        .delete()
        .eq('id', doc.id);

      if (error) throw error;
      toast({ title: 'Arquivo excluído!' });
      fetchDocuments();
    } catch (error: any) {
      console.error('Error deleting document:', error);
      toast({
        title: 'Erro ao excluir',
        description: error.message || 'Não foi possível excluir o arquivo.',
        variant: 'destructive',
      });
    }
  };

  const getFileIcon = (tipo: string | null) => {
    if (!tipo) return <File className="w-4 h-4" />;
    if (tipo.startsWith('image/')) return <Image className="w-4 h-4" />;
    if (tipo.startsWith('video/')) return <Video className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const calculateTermino = (inicio: string | null) => {
    if (!inicio) return '-';
    try {
      const dataInicio = new Date(inicio);
      const dataTermino = addMonths(dataInicio, 36);
      return format(dataTermino, 'dd/MM/yyyy', { locale: ptBR });
    } catch {
      return '-';
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  if (!customer) {
    return (
      <Layout>
        <div className="p-6">
          <p className="text-muted-foreground">Cliente não encontrado.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(basePath)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{customer.razao_social}</h1>
              <p className="text-muted-foreground">Contrato: {customer.contrato}</p>
            </div>
          </div>
          {canEdit && (
            <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              Salvar Alterações
            </Button>
          )}
        </div>

        {!canEdit && (
          <div className="mb-4 p-3 bg-muted rounded-lg text-sm text-muted-foreground">
            Você tem permissão apenas para visualização. Solicite acesso completo para editar esta carteira.
          </div>
        )}

        {isPPE && (
          <Tabs value={activeSection} onValueChange={(v) => setActiveSection(v as any)} className="mb-4">
            <TabsList>
              <TabsTrigger value="cadastro">Cadastro</TabsTrigger>
              <TabsTrigger value="implantacao">Implantação</TabsTrigger>
            </TabsList>
          </Tabs>
        )}

        {isPPE && activeSection === 'implantacao' && (
          <ImplantacaoHistoricoPPE projectId={projectId} />
        )}

        {(!isPPE || activeSection === 'cadastro') && (<>
        {/* Dados do Cliente */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Dados do Cliente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {/* Identificação */}
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <Label>Contrato</Label>
                  <Input value={form.contrato} onChange={(e) => setForm({ ...form, contrato: e.target.value })} disabled={!canEdit} />
                </div>
                <div>
                  <Label>Código Alarme</Label>
                  <Input value={form.alarme_codigo} onChange={(e) => setForm({ ...form, alarme_codigo: e.target.value })} disabled={!canEdit} />
                </div>
                <div>
                  <Label>Filial</Label>
                  <Select value={form.filial} onValueChange={(v) => setForm({ ...form, filial: v })} disabled={!canEdit}>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BHZ">BHZ</SelectItem>
                      <SelectItem value="RIO">RIO</SelectItem>
                      <SelectItem value="VIX">VIX</SelectItem>
                      <SelectItem value="SP">SP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {!isPPE && (
                <div>
                  <Label>Sistema</Label>
                  <Select value={form.sistema} onValueChange={(v) => setForm({ ...form, sistema: v })} disabled={!canEdit}>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GEAR">GEAR</SelectItem>
                      <SelectItem value="SITUATOR">SITUATOR</SelectItem>
                      <SelectItem value="Outro">Outro</SelectItem>
                      <SelectItem value="Nenhum">Nenhum</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                )}
                {!isPPE && (
                <div>
                  <Label>APP</Label>
                  <Select value={form.app || ''} onValueChange={(v) => setForm({ ...form, app: v })} disabled={!canEdit}>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GEAR">GEAR</SelectItem>
                      <SelectItem value="WINKER">WINKER</SelectItem>
                      <SelectItem value="Nenhum">Nenhum</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                )}
                <div>
                  <Label>Empresa</Label>
                  <Select value={form.empresa || ''} onValueChange={(v) => setForm({ ...form, empresa: v })} disabled={!canEdit}>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Emive">Emive</SelectItem>
                      <SelectItem value="Graber">Graber</SelectItem>
                      <SelectItem value="Minha Portaria">Minha Portaria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Razão Social</Label>
                <Input value={form.razao_social} onChange={(e) => setForm({ ...form, razao_social: e.target.value.toUpperCase() })} className="uppercase" disabled={!canEdit} />
              </div>

              <div>
                <Label>Endereço Completo</Label>
                <Input 
                  value={form.endereco} 
                  onChange={(e) => setForm({ ...form, endereco: e.target.value })} 
                  disabled={!canEdit}
                  placeholder="Rua, número, bairro, cidade - UF, CEP"
                />
              </div>

              {/* Contato do Responsável */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Nome do Responsável</Label>
                  <Input 
                    value={form.contato_nome} 
                    onChange={(e) => setForm({ ...form, contato_nome: e.target.value })} 
                    disabled={!canEdit}
                    placeholder="Nome completo"
                  />
                </div>
                <div>
                  <Label>Telefone do Responsável</Label>
                  <Input 
                    value={form.contato_telefone} 
                    onChange={(e) => setForm({ ...form, contato_telefone: e.target.value })} 
                    disabled={!canEdit}
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              {/* Financeiro e Tipo */}
              <div className={`grid gap-4 ${isPPE ? 'grid-cols-2' : 'grid-cols-4'}`}>
                <div>
                  <Label>Mensalidade (R$)</Label>
                  <Input value={form.mensalidade} onChange={(e) => setForm({ ...form, mensalidade: e.target.value })} onBlur={(e) => setForm({ ...form, mensalidade: formatBRLInput(e.target.value) })} disabled={!canEdit} />
                </div>
                <div>
                  <Label>Taxa de Ativação (R$)</Label>
                  <Input value={form.taxa_ativacao} onChange={(e) => setForm({ ...form, taxa_ativacao: e.target.value })} onBlur={(e) => setForm({ ...form, taxa_ativacao: formatBRLInput(e.target.value) })} disabled={!canEdit} />
                </div>
                {!isPPE && (
                  <>
                    <div>
                      <Label>Unidades</Label>
                      <Input type="number" value={form.unidades} onChange={(e) => setForm({ ...form, unidades: e.target.value })} disabled={!canEdit} />
                    </div>
                    <div>
                      <Label>Tipo de Produto</Label>
                      <Select value={form.tipo} onValueChange={(v) => setForm({ ...form, tipo: v })} disabled={!canEdit}>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="360">360</SelectItem>
                          <SelectItem value="MINI">MINI</SelectItem>
                          <SelectItem value="GRABER VISION">GRABER VISION</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
              </div>

              {/* Datas e NOC */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Início (Ativação)</Label>
                  <Input type="date" value={form.data_ativacao} onChange={(e) => setForm({ ...form, data_ativacao: e.target.value })} disabled={!canEdit} />
                </div>
                <div>
                  <Label className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Término (36 meses)</Label>
                  <Input 
                    type="date" 
                    value={form.data_termino} 
                    onChange={(e) => setForm({ ...form, data_termino: e.target.value })} 
                    disabled={!canEdit}
                    placeholder={calculateTermino(form.data_ativacao)}
                  />
                </div>
                <div>
                  <Label>NOC</Label>
                  <Select value={form.noc || ''} onValueChange={(v) => setForm({ ...form, noc: v })} disabled={!canEdit}>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      {NOC_STATUS_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {!isPPE && (
                <>
                  {/* Leitores */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Leitores</Label>
                      <Input value={form.leitores} onChange={(e) => setForm({ ...form, leitores: e.target.value })} disabled={!canEdit} />
                    </div>
                    <div>
                      <Label>Qtd Leitores</Label>
                      <Input type="number" value={form.quantidade_leitores} onChange={(e) => setForm({ ...form, quantidade_leitores: e.target.value })} disabled={!canEdit} />
                    </div>
                    <div>
                      <Label>Telefonia</Label>
                      <Select
                        value={form.telefonia_funcionamento || ''}
                        onValueChange={(v) => setForm({ ...form, telefonia_funcionamento: v })}
                        disabled={!canEdit}
                      >
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          {TELEFONIA_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                  </div>
                </>
              )}

              {/* Equipamentos */}
              {isPPE && (
                <div className="border-t pt-4 mt-2 space-y-4">
                  <h3 className="font-semibold mb-1">Dados PPE</h3>

                  <div className="border rounded-md p-3 bg-muted/10">
                    <h4 className="text-sm font-medium mb-2">Totens {(customer as any)?.project_id ? 'da Implantação' : 'do Cliente'}</h4>
                    {(customer as any)?.project_id ? (
                      <TotensImplantacao
                        projectId={(customer as any).project_id}
                        onTotalsChange={(_totens, cameras) => {
                          setForm((prev) => (prev.cameras === String(cameras) ? prev : { ...prev, cameras: String(cameras) }));
                        }}
                      />
                    ) : (
                      <>
                        <p className="text-xs text-muted-foreground mb-2 italic">
                          Cliente sem projeto de implantação vinculado — cadastre os totens manualmente abaixo.
                        </p>
                        <TotensImplantacao
                          customerId={customer!.id}
                          onTotalsChange={(_totens, cameras) => {
                            setForm((prev) => (prev.cameras === String(cameras) ? prev : { ...prev, cameras: String(cameras) }));
                          }}
                        />
                      </>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      O total de câmeras abaixo é atualizado automaticamente a partir dos totens cadastrados.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>Total de Câmeras</Label>
                      <Input
                        type="number"
                        value={form.cameras}
                        onChange={(e) => setForm({ ...form, cameras: e.target.value })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              )}

              {!isPPE && <div className="border-t pt-4 mt-2">
                <h3 className="font-semibold mb-3">Equipamentos</h3>
                <div className="grid grid-cols-5 gap-4">
                  <div>
                    <Label>Portões</Label>
                    <Input type="number" value={form.portoes} onChange={(e) => setForm({ ...form, portoes: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>Portas</Label>
                    <Input type="number" value={form.portas} onChange={(e) => setForm({ ...form, portas: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>DVR/NVR</Label>
                    <Input type="number" value={form.dvr_nvr} onChange={(e) => setForm({ ...form, dvr_nvr: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>Câmeras</Label>
                    <Input type="number" value={form.cameras} onChange={(e) => setForm({ ...form, cameras: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>Zonas Perímetro</Label>
                    <Input type="number" value={form.zonas_perimetro} onChange={(e) => setForm({ ...form, zonas_perimetro: e.target.value })} disabled={!canEdit} />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div>
                    <Label>Cancelas</Label>
                    <Input type="number" value={form.cancelas} onChange={(e) => setForm({ ...form, cancelas: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>Totem Simples</Label>
                    <Input type="number" value={form.totem_simples} onChange={(e) => setForm({ ...form, totem_simples: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>Totem Duplo</Label>
                    <Input type="number" value={form.totem_duplo} onChange={(e) => setForm({ ...form, totem_duplo: e.target.value })} disabled={!canEdit} />
                  </div>
                  <div>
                    <Label>Catracas</Label>
                    <Input type="number" value={form.catracas} onChange={(e) => setForm({ ...form, catracas: e.target.value })} disabled={!canEdit} />
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="text-sm font-medium mb-2">Faciais por Marca</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Hik (Hikvision)</Label>
                      <Input type="number" value={form.faciais_hik} onChange={(e) => setForm({ ...form, faciais_hik: e.target.value })} disabled={!canEdit} />
                    </div>
                    <div>
                      <Label>Avicam</Label>
                      <Input type="number" value={form.faciais_avicam} onChange={(e) => setForm({ ...form, faciais_avicam: e.target.value })} disabled={!canEdit} />
                    </div>
                    <div>
                      <Label>Outros</Label>
                      <Input type="number" value={form.faciais_outros} onChange={(e) => setForm({ ...form, faciais_outros: e.target.value })} disabled={!canEdit} />
                    </div>
                  </div>
                </div>
              </div>}
            </div>
          </CardContent>
        </Card>

        {/* Resumo do Projeto (TAP + Venda) */}
        {projectId && <OperacaoAssistidaResumo projectId={projectId} />}
        {projectId && <HistoricoImplantacao projectId={projectId} />}
        {projectId && <EapObra projectId={projectId} mode={canEdit ? "backoffice" : "leitura"} titled />}
        {!projectId && canStartEap && <Card>
          <CardHeader><CardTitle>EAP da Obra · Antes e Depois por Ambiente</CardTitle></CardHeader>
          <CardContent><Button onClick={iniciarEap} disabled={startingEap}>{startingEap ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <FileText className="h-4 w-4 mr-2" />}Iniciar EAP</Button></CardContent>
        </Card>}
        {!isPPE && projectId && <TapVendaResumo projectId={projectId} />}

        {/* Devolução do Projeto (Engenharia) */}
        {!isPPE && projectId && <EngineeringDeliverablesView projectId={projectId} />}

        {/* Administradores */}
        {!isPPE && <AdministradoresCondominio customerId={id!} canEdit={canEdit} />}

        {/* Documentação de Rede */}
        {!isPPE && <DocumentacaoRede key={redeRefresh} customerId={id!} canEdit={canEdit} />}


        {/* Documentação */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Documentação</CardTitle>
            {canEdit && (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileUpload}
                  accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt"
                />
                <Button onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                  {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
                  Enviar Arquivo
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {documents.length === 0 ? (
              <p className="text-muted-foreground text-sm">Nenhum documento anexado.</p>
            ) : (
              <div className="space-y-2">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {getFileIcon(doc.tipo_arquivo)}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{doc.nome_arquivo}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(doc.tamanho)} • {format(new Date(doc.created_at), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Visualizar"
                        onClick={() => handleOpenDocument(doc)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Download"
                        onClick={async () => {
                          const url = await getSignedUrl(doc.arquivo_url);
                          if (url) {
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = doc.nome_arquivo;
                            a.target = '_blank';
                            a.click();
                          } else {
                            toast({ title: 'Erro', description: 'Não foi possível gerar o link.', variant: 'destructive' });
                          }
                        }}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      {canEdit && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDeleteDocument(doc)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        </>)}
      </div>
    </Layout>
  );
}
