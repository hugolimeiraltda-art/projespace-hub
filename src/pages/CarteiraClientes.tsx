import { formatBRLInput, parseBRLNumber } from '@/lib/currency';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { Plus, Users, Building2, Camera, DoorOpen, Loader2, CalendarClock, AlertTriangle, DollarSign, HardHat } from 'lucide-react';
import { useMenuPermissions } from '@/hooks/useMenuPermissions';
import { format, addMonths, isBefore, isAfter, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CarteiraClientesTable } from '@/components/CarteiraClientesTable';

interface Customer {
  id: string;
  tipo_carteira?: 'PCI' | 'PPE' | string | null;
  contrato: string;
  alarme_codigo: string | null;
  razao_social: string;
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

interface CarteiraClientesProps {
  tipoCarteira?: 'PCI' | 'PPE';
}

const EMPTY_FORM = {
  contrato: '',
  alarme_codigo: '',
  razao_social: '',
  mensalidade: '',
  taxa_ativacao: '',
  leitores: '',
  quantidade_leitores: '',
  filial: '',
  unidades: '',
  tipo: '',
  data_ativacao: '',
  noc: '',
  sistema: '',
  transbordo: false,
  gateway: false,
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
};

export default function CarteiraClientes({ tipoCarteira = 'PCI' }: CarteiraClientesProps) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [totensByModel, setTotensByModel] = useState<Record<string, { totens: number; cameras: number }>>({});
  const [totensCountMap, setTotensCountMap] = useState<Record<string, number>>({});
  const [camerasCountMap, setCamerasCountMap] = useState<Record<string, number>>({});
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [expiringDialogOpen, setExpiringDialogOpen] = useState(false);
  const [expiringDialogData, setExpiringDialogData] = useState<{ title: string; customers: Customer[] }>({ title: '', customers: [] });
  const [faciaisDialogOpen, setFaciaisDialogOpen] = useState(false);
  const [implantacaoResumo, setImplantacaoResumo] = useState<{ emImplantacao: number; obrasAbertas: number } | null>(null);

  const { canAccess } = useMenuPermissions();
  const implantacaoMenuKey = tipoCarteira === 'PPE' ? 'implantacao/ppe' : 'implantacao/em-implantacao';
  const implantacaoRoute = tipoCarteira === 'PPE'
    ? '/startup-projetos?tab=ppe'
    : '/startup-projetos?tab=em-implantacao';

  const canCreate = user?.role === 'admin' || user?.role === 'implantacao';
  const basePath = tipoCarteira === 'PPE' ? '/carteira-clientes-ppe' : '/carteira-clientes';
  const dataTable = tipoCarteira === 'PPE' ? 'ppe_customers' : 'customer_portfolio';
  const pageTitle = `Carteira de Clientes ${tipoCarteira}`;

  useEffect(() => {
    fetchCustomers();
    fetchImplantacaoResumo();
    if (tipoCarteira === 'PPE') fetchTotensSummary();
  }, [tipoCarteira]);

  const fetchImplantacaoResumo = async () => {
    try {
      const { data, error } = await supabase.rpc('clientes_em_implantacao', {
        _is_ppe: tipoCarteira === 'PPE',
      });
      if (error) throw error;
      const row = (data || [])[0] as { em_implantacao: number; obras_abertas: number } | undefined;
      setImplantacaoResumo({
        emImplantacao: Number(row?.em_implantacao ?? 0),
        obrasAbertas: Number(row?.obras_abertas ?? 0),
      });
    } catch (e) {
      console.error('Error fetching implantation summary', e);
      setImplantacaoResumo(null);
    }
  };

  const fetchTotensSummary = async () => {
    try {
      const { data, error } = await (supabase.from('implantacao_totens' as any) as any)
        .select('modelo, cameras, customer_id');
      if (error) throw error;
      const agg: Record<string, { totens: number; cameras: number }> = {};
      const perCustomer: Record<string, number> = {};
      const perCustomerCameras: Record<string, number> = {};
      (data || []).forEach((t: any) => {
        const key = t.modelo || 'Sem modelo';
        if (!agg[key]) agg[key] = { totens: 0, cameras: 0 };
        agg[key].totens += 1;
        agg[key].cameras += Number(t.cameras) || 0;
        if (t.customer_id) {
          perCustomer[t.customer_id] = (perCustomer[t.customer_id] || 0) + 1;
          perCustomerCameras[t.customer_id] = (perCustomerCameras[t.customer_id] || 0) + (Number(t.cameras) || 0);
        }
      });
      setTotensByModel(agg);
      setTotensCountMap(perCustomer);
      setCamerasCountMap(perCustomerCameras);
    } catch (e) {
      console.error('Error fetching totens summary', e);
    }
  };

  const fetchCustomers = async () => {
    try {
      let query = (supabase.from(dataTable as any) as any)
        .select('*')
        .order('contrato', { ascending: true });

      if (tipoCarteira !== 'PPE') {
        query = query.eq('tipo_carteira', tipoCarteira);
        // Hide TEMP- draft contracts — they belong to projects in implantation, not the customer portfolio
        query = query.not('contrato', 'like', 'TEMP-%');
      }

      const { data, error } = await query;

      if (error) throw error;

      // Exclude customers that were cancelled by Customer Success
      let filteredData = data || [];
      if (tipoCarteira !== 'PPE' && filteredData.length > 0) {
        const { data: cancelados } = await supabase
          .from('customer_cancelamentos')
          .select('customer_id');
        const canceladosIds = new Set((cancelados || []).map((c: any) => c.customer_id));
        filteredData = filteredData.filter((c: any) => !canceladosIds.has(c.id));
      }

      setCustomers((filteredData).map((customer: any) => ({
        ...customer,
        tipo_carteira: tipoCarteira,
        unidades: customer.unidades || 0,
        quantidade_leitores: customer.quantidade_leitores || 0,
        leitores: customer.leitores || customer.observacoes || null,
        transbordo: customer.transbordo || false,
        gateway: customer.gateway || false,
        portoes: customer.portoes || 0,
        portas: customer.portas || 0,
        dvr_nvr: customer.dvr_nvr || 0,
        cameras: customer.cameras || 0,
        zonas_perimetro: customer.zonas_perimetro || 0,
        cancelas: customer.cancelas || 0,
        totem_simples: customer.totem_simples || 0,
        totem_duplo: customer.totem_duplo || 0,
        catracas: customer.catracas || 0,
        faciais_hik: customer.faciais_hik || 0,
        faciais_avicam: customer.faciais_avicam || 0,
        faciais_outros: customer.faciais_outros || 0,
      })));
    } catch (error) {
      console.error('Error fetching customers:', error);
      toast({
        title: 'Erro ao carregar clientes',
        description: `Não foi possível carregar a carteira de clientes ${tipoCarteira}.`,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenNew = () => {
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.contrato || !form.razao_social) {
      toast({
        title: 'Campos obrigatórios',
        description: 'Preencha o contrato e a razão social.',
        variant: 'destructive',
      });
      return;
    }

    setSaving(true);
    try {
      const payload = tipoCarteira === 'PPE' ? {
        contrato: form.contrato,
        alarme_codigo: form.alarme_codigo || null,
        razao_social: form.razao_social,
        mensalidade: form.mensalidade ? parseBRLNumber(form.mensalidade) : null,
        taxa_ativacao: form.taxa_ativacao ? parseBRLNumber(form.taxa_ativacao) : null,
        filial: form.filial || null,
        tipo: form.tipo || null,
        data_ativacao: form.data_ativacao || null,
        noc: form.noc || null,
        sistema: form.sistema || null,
        cameras: parseInt(form.cameras) || 0,
        observacoes: form.leitores || null,
      } : {
        tipo_carteira: tipoCarteira,
        contrato: form.contrato,
        alarme_codigo: form.alarme_codigo || null,
        razao_social: form.razao_social,
        mensalidade: form.mensalidade ? parseBRLNumber(form.mensalidade) : null,
        taxa_ativacao: form.taxa_ativacao ? parseBRLNumber(form.taxa_ativacao) : null,
        leitores: form.leitores || null,
        quantidade_leitores: form.quantidade_leitores ? parseInt(form.quantidade_leitores) : null,
        filial: form.filial || null,
        unidades: form.unidades ? parseInt(form.unidades) : null,
        tipo: form.tipo || null,
        data_ativacao: form.data_ativacao || null,
        noc: form.noc || null,
        sistema: form.sistema || null,
        transbordo: form.transbordo,
        gateway: form.gateway,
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

      console.log('[CarteiraClientes] Salvando cliente', {
        tipoCarteira,
        dataTable,
        contrato: form.contrato,
        razao_social: form.razao_social,
      });

      const { error } = await supabase
        .from(dataTable as any)
        .insert(payload as any);

      if (error) throw error;
      toast({
        title: `Cliente cadastrado em ${tipoCarteira}!`,
        description: `Gravado na tabela ${dataTable}.`,
      });

      setDialogOpen(false);
      fetchCustomers();
    } catch (error: any) {
      console.error('Error saving customer:', error);
      toast({
        title: 'Erro ao salvar',
        description: error.message || 'Não foi possível salvar o cliente.',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleRowClick = (customerId: string) => {
    navigate(`${basePath}/${customerId}`);
  };


  // Calculate totals
  const totals = customers.reduce((acc, c) => ({
    unidades: acc.unidades + (c.unidades || 0),
    cameras: acc.cameras + (c.cameras || 0),
    portas: acc.portas + (c.portas || 0),
    mensalidade: acc.mensalidade + (c.mensalidade || 0),
    faciais_hik: acc.faciais_hik + (c.faciais_hik || 0),
    faciais_avicam: acc.faciais_avicam + (c.faciais_avicam || 0),
    faciais_outros: acc.faciais_outros + (c.faciais_outros || 0),
  }), { unidades: 0, cameras: 0, portas: 0, mensalidade: 0, faciais_hik: 0, faciais_avicam: 0, faciais_outros: 0 });

  const totalFaciais = totals.faciais_hik + totals.faciais_avicam + totals.faciais_outros;

  const ticketMedioStats = useMemo(() => {
    const isAtivado = (c: Customer) => !!c.data_ativacao && new Date(c.data_ativacao).getFullYear() >= 2020;
    const ativados = customers.filter(isAtivado);
    const naoAtivados = customers.filter(c => !isAtivado(c));

    const sum = (list: Customer[]) => list.reduce((s, c) => s + (c.mensalidade || 0), 0);
    const withValue = (list: Customer[]) => list.filter(c => c.mensalidade && c.mensalidade > 0);
    const avg = (list: Customer[]) => {
      const wv = withValue(list);
      return wv.length > 0 ? sum(list) / wv.length : 0;
    };

    return {
      ativados: { count: ativados.length, withValue: withValue(ativados).length, avg: avg(ativados), sum: sum(ativados) },
      naoAtivados: { count: naoAtivados.length, withValue: withValue(naoAtivados).length, avg: avg(naoAtivados), sum: sum(naoAtivados) },
      total: { count: customers.length, withValue: withValue(customers).length, avg: avg(customers), sum: sum(customers) },
    };
  }, [customers]);

  const filialContracts = customers.reduce((acc, c) => {
    const filial = (c.filial || 'Sem filial').trim().toUpperCase() || 'Sem filial';
    acc[filial] = (acc[filial] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const filialContractEntries = Object.entries(filialContracts).sort(([a], [b]) => a.localeCompare(b));

  const productContractCounts = customers.reduce((acc, c) => {
    const tipo = (c.tipo || '').trim().toLowerCase();
    if (tipo.includes('mini')) acc.mini += 1;
    else if (tipo.includes('parede')) acc.parede += 1;
    else if (tipo.includes('360')) acc['360'] += 1;
    return acc;
  }, { mini: 0, parede: 0, '360': 0 });

  // Calculate contracts expiring
  const now = new Date();
  const in3Months = addMonths(now, 3);
  const in6Months = addMonths(now, 6);
  const in1Year = addMonths(now, 12);

  const getContractEndDate = (customer: Customer): Date | null => {
    // Use data_termino if available, otherwise calculate from data_ativacao + 36 months
    if (customer.data_termino) {
      return parseISO(customer.data_termino);
    }
    if (customer.data_ativacao) {
      return addMonths(parseISO(customer.data_ativacao), 36);
    }
    return null;
  };

  const contractsExpiring3Months = customers.filter(c => {
    const endDate = getContractEndDate(c);
    return endDate && isAfter(endDate, now) && isBefore(endDate, in3Months);
  });

  const contractsExpiring6Months = customers.filter(c => {
    const endDate = getContractEndDate(c);
    return endDate && isAfter(endDate, in3Months) && isBefore(endDate, in6Months);
  });

  const contractsExpiring1Year = customers.filter(c => {
    const endDate = getContractEndDate(c);
    return endDate && isAfter(endDate, in6Months) && isBefore(endDate, in1Year);
  });

  // Active clients by praça (data_ativacao preenchida)
  const activeByPraca = customers.reduce((acc, c) => {
    if (c.data_ativacao && new Date(c.data_ativacao).getFullYear() >= 2020) {
      const praca = c.filial || 'Sem Praça';
      acc[praca] = (acc[praca] || 0) + 1;
      acc._total = (acc._total || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
  const PRACAS_ORDER = ['SPO', 'BHZ', 'VIX', 'RJO'];
  const pracaEntries = [
    ...PRACAS_ORDER.filter(p => activeByPraca[p]).map(p => ({ praca: p, count: activeByPraca[p] })),
    ...Object.keys(activeByPraca).filter(p => p !== '_total' && !PRACAS_ORDER.includes(p)).sort().map(p => ({ praca: p, count: activeByPraca[p] })),
  ];

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    try {
      return format(new Date(dateString), 'dd/MM/yyyy', { locale: ptBR });
    } catch {
      return '-';
    }
  };

  const calculateTermino = (customer: Customer) => {
    if (customer.data_termino) {
      return formatDate(customer.data_termino);
    }
    if (!customer.data_ativacao) return '-';
    try {
      const dataInicio = new Date(customer.data_ativacao);
      const dataTermino = addMonths(dataInicio, 36);
      return format(dataTermino, 'dd/MM/yyyy', { locale: ptBR });
    } catch {
      return '-';
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{pageTitle}</h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  tipoCarteira === 'PPE'
                    ? 'bg-blue-100 text-blue-800 border border-blue-300'
                    : 'bg-orange-100 text-orange-800 border border-orange-300'
                }`}
              >
                Carteira {tipoCarteira} · {dataTable}
              </span>
            </div>
            <p className="text-muted-foreground">Gerencie a carteira de clientes ativos {tipoCarteira}</p>
          </div>
          {canCreate && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleOpenNew}>
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Cliente
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Novo Cliente {tipoCarteira}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  {/* Identificação */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="contrato">Contrato *</Label>
                      <Input
                        id="contrato"
                        value={form.contrato}
                        onChange={(e) => setForm({ ...form, contrato: e.target.value })}
                        placeholder="SP01"
                      />
                    </div>
                    <div>
                      <Label htmlFor="alarme_codigo">Código Alarme</Label>
                      <Input
                        id="alarme_codigo"
                        value={form.alarme_codigo}
                        onChange={(e) => setForm({ ...form, alarme_codigo: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="filial">Filial</Label>
                      <Input
                        id="filial"
                        value={form.filial}
                        onChange={(e) => setForm({ ...form, filial: e.target.value })}
                        placeholder="BHZ"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="razao_social">Razão Social *</Label>
                    <Input
                      id="razao_social"
                      value={form.razao_social}
                      onChange={(e) => setForm({ ...form, razao_social: e.target.value })}
                    />
                  </div>

                  <div className={`grid gap-4 ${tipoCarteira === 'PPE' ? 'grid-cols-3' : 'grid-cols-4'}`}>
                    <div>
                      <Label htmlFor="mensalidade">Mensalidade (R$)</Label>
                      <Input
                        id="mensalidade"
                        value={form.mensalidade}
                        onChange={(e) => setForm({ ...form, mensalidade: e.target.value })}
                        onBlur={(e) => setForm({ ...form, mensalidade: formatBRLInput(e.target.value) })}
                        placeholder="5.000,00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="taxa_ativacao">Taxa de Ativação (R$)</Label>
                      <Input
                        id="taxa_ativacao"
                        value={form.taxa_ativacao}
                        onChange={(e) => setForm({ ...form, taxa_ativacao: e.target.value })}
                        onBlur={(e) => setForm({ ...form, taxa_ativacao: formatBRLInput(e.target.value) })}
                        placeholder="0,00"
                      />
                    </div>
                    {tipoCarteira !== 'PPE' && (
                      <div>
                        <Label htmlFor="unidades">Unidades</Label>
                        <Input
                          id="unidades"
                          type="number"
                          value={form.unidades}
                          onChange={(e) => setForm({ ...form, unidades: e.target.value })}
                        />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="data_ativacao">Data Ativação (Início)</Label>
                      <Input
                        id="data_ativacao"
                        type="date"
                        value={form.data_ativacao}
                        onChange={(e) => setForm({ ...form, data_ativacao: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className={`grid gap-4 ${tipoCarteira === 'PPE' ? 'grid-cols-2' : 'grid-cols-3'}`}>
                    {tipoCarteira !== 'PPE' && (
                      <div>
                        <Label htmlFor="tipo">Tipo de Produto</Label>
                        <Select value={form.tipo} onValueChange={(v) => setForm({ ...form, tipo: v })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="360">360</SelectItem>
                            <SelectItem value="MINI">MINI</SelectItem>
                            <SelectItem value="GRABER VISION">GRABER VISION</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    {tipoCarteira !== 'PPE' && (
                    <div>
                      <Label htmlFor="sistema">Sistema</Label>
                      <Select value={form.sistema} onValueChange={(v) => setForm({ ...form, sistema: v })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="GEAR">GEAR</SelectItem>
                          <SelectItem value="SIAM">SIAM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    )}
                    <div>
                      <Label htmlFor="leitores">Leitores</Label>
                      <Input
                        id="leitores"
                        value={form.leitores}
                        onChange={(e) => setForm({ ...form, leitores: e.target.value })}
                        placeholder="Avicam"
                      />
                    </div>
                  </div>

                  {/* Switches */}
                  <div className="flex gap-8">
                    <div className="flex items-center gap-2">
                      <Switch
                        id="transbordo"
                        checked={form.transbordo}
                        onCheckedChange={(v) => setForm({ ...form, transbordo: v })}
                      />
                      <Label htmlFor="transbordo">Transbordo</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        id="gateway"
                        checked={form.gateway}
                        onCheckedChange={(v) => setForm({ ...form, gateway: v })}
                      />
                      <Label htmlFor="gateway">Gateway</Label>
                    </div>
                  </div>

                  {/* Equipamentos */}
                  {tipoCarteira !== 'PPE' && <div className="border-t pt-4">
                    <h3 className="font-semibold mb-3">Equipamentos</h3>
                    <div className="grid grid-cols-5 gap-4">
                      <div>
                        <Label htmlFor="portoes">Portões</Label>
                        <Input
                          id="portoes"
                          type="number"
                          value={form.portoes}
                          onChange={(e) => setForm({ ...form, portoes: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="portas">Portas</Label>
                        <Input
                          id="portas"
                          type="number"
                          value={form.portas}
                          onChange={(e) => setForm({ ...form, portas: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="dvr_nvr">DVR/NVR</Label>
                        <Input
                          id="dvr_nvr"
                          type="number"
                          value={form.dvr_nvr}
                          onChange={(e) => setForm({ ...form, dvr_nvr: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cameras">Câmeras</Label>
                        <Input
                          id="cameras"
                          type="number"
                          value={form.cameras}
                          onChange={(e) => setForm({ ...form, cameras: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="zonas_perimetro">Zonas</Label>
                        <Input
                          id="zonas_perimetro"
                          type="number"
                          value={form.zonas_perimetro}
                          onChange={(e) => setForm({ ...form, zonas_perimetro: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 mt-4">
                      <div>
                        <Label htmlFor="cancelas">Cancelas</Label>
                        <Input
                          id="cancelas"
                          type="number"
                          value={form.cancelas}
                          onChange={(e) => setForm({ ...form, cancelas: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="totem_simples">Totem Simples</Label>
                        <Input
                          id="totem_simples"
                          type="number"
                          value={form.totem_simples}
                          onChange={(e) => setForm({ ...form, totem_simples: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="totem_duplo">Totem Duplo</Label>
                        <Input
                          id="totem_duplo"
                          type="number"
                          value={form.totem_duplo}
                          onChange={(e) => setForm({ ...form, totem_duplo: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="catracas">Catracas</Label>
                        <Input
                          id="catracas"
                          type="number"
                          value={form.catracas}
                          onChange={(e) => setForm({ ...form, catracas: e.target.value })}
                        />
                      </div>
                    </div>
                    
                    {/* Faciais por marca */}
                    <div className="mt-4">
                      <h4 className="text-sm font-medium mb-2">Faciais por Marca</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="faciais_hik">Hik (Hikvision)</Label>
                          <Input
                            id="faciais_hik"
                            type="number"
                            value={form.faciais_hik}
                            onChange={(e) => setForm({ ...form, faciais_hik: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="faciais_avicam">Avicam</Label>
                          <Input
                            id="faciais_avicam"
                            type="number"
                            value={form.faciais_avicam}
                            onChange={(e) => setForm({ ...form, faciais_avicam: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="faciais_outros">Outros</Label>
                          <Input
                            id="faciais_outros"
                            type="number"
                            value={form.faciais_outros}
                            onChange={(e) => setForm({ ...form, faciais_outros: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>}

                  <div className="flex justify-end gap-2 pt-4 border-t">
                    <Button variant="outline" onClick={() => setDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleSave} disabled={saving}>
                      {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      Cadastrar
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Stats Cards */}
        {tipoCarteira === 'PPE' ? (
          <>
            {(() => {
              const totalTotens = Object.values(totensByModel).reduce((s, v) => s + v.totens, 0);
              const totalTotemCameras = Object.values(totensByModel).reduce((s, v) => s + v.cameras, 0);
              const modelEntries = Object.entries(totensByModel).sort(([a], [b]) => a.localeCompare(b));
              const fmtBRL = (n: number) => `R$ ${n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
              return (
                <div className="mb-4 grid grid-cols-12 gap-3">
                  {/* KPIs */}
                  <Card className="col-span-6 md:col-span-4">
                    <CardContent className="pt-3 pb-3 flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg"><DoorOpen className="w-4 h-4 text-primary" /></div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Totens</p>
                        <p className="text-2xl font-bold leading-tight">{totalTotens}</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-6 md:col-span-4">
                    <CardContent className="pt-3 pb-3 flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg"><Camera className="w-4 h-4 text-primary" /></div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Câmeras</p>
                        <p className="text-2xl font-bold leading-tight">{totals.cameras.toLocaleString('pt-BR')}</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-12 md:col-span-4">
                    <CardContent className="pt-3 pb-3 flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg"><Users className="w-4 h-4 text-primary" /></div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Clientes PPE</p>
                        <p className="text-2xl font-bold leading-tight">{customers.length}</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Breakdowns */}
                  <Card className="col-span-12 lg:col-span-6">
                    <CardContent className="pt-3 pb-3">
                      <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-2">Contratos por filial</p>
                      <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                        {filialContractEntries.length === 0 ? (
                          <span className="text-xs text-muted-foreground italic">Sem dados</span>
                        ) : filialContractEntries.map(([filial, count]) => (
                          <div key={filial} className="flex items-baseline gap-1.5">
                            <span className="text-xs text-muted-foreground">{filial}</span>
                            <span className="text-sm font-semibold tabular-nums">{count}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-12 lg:col-span-6">
                    <CardContent className="pt-3 pb-3">
                      <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-2">Totens por modelo</p>
                      {modelEntries.length === 0 ? (
                        <p className="text-xs text-muted-foreground italic">Nenhum totem cadastrado ainda.</p>
                      ) : (
                        <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                          {modelEntries.map(([modelo, { totens, cameras }]) => (
                            <div key={modelo} className="flex items-baseline gap-1.5">
                              <span className="text-xs text-muted-foreground">{modelo}</span>
                              <span className="text-sm font-semibold tabular-nums">{totens}</span>
                              <span className="text-[10px] text-muted-foreground">({cameras} câm.)</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Ticket split */}
                  <Card className="col-span-6 border-l-4 border-l-green-500">
                    <CardContent className="pt-3 pb-3 flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg"><DollarSign className="w-4 h-4 text-green-600" /></div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Ticket Médio Ativados</p>
                        <p className="text-lg font-bold text-green-600 leading-tight">{fmtBRL(ticketMedioStats.ativados.avg)}</p>
                        <p className="text-[10px] text-muted-foreground">{ticketMedioStats.ativados.withValue} de {ticketMedioStats.ativados.count}</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-6 border-l-4 border-l-amber-500">
                    <CardContent className="pt-3 pb-3 flex items-center gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg"><DollarSign className="w-4 h-4 text-amber-600" /></div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Ticket Médio Não Ativados</p>
                        <p className="text-lg font-bold text-amber-600 leading-tight">{fmtBRL(ticketMedioStats.naoAtivados.avg)}</p>
                        <p className="text-[10px] text-muted-foreground">{ticketMedioStats.naoAtivados.withValue} de {ticketMedioStats.naoAtivados.count}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })()}
          </>
        ) : (
        <div className="grid grid-cols-4 gap-3 mb-4">
          <Card>
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Clientes</p>
                  <p className="text-xl font-bold">{customers.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <Building2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Unidades</p>
                  <p className="text-xl font-bold">{totals.unidades.toLocaleString('pt-BR')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <Camera className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Câmeras</p>
                  <p className="text-xl font-bold">{totals.cameras.toLocaleString('pt-BR')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setFaciaisDialogOpen(true)}
          >
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <DoorOpen className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Total Portas / Faciais</p>
                  <p className="text-xl font-bold">{totals.portas.toLocaleString('pt-BR')} / {totalFaciais.toLocaleString('pt-BR')}</p>
                  {totalFaciais > 0 && (
                    <div className="mt-1 text-xs text-muted-foreground space-y-0.5">
                      {totals.faciais_hik > 0 && (
                        <p><span className="font-medium text-foreground">{totals.faciais_hik}</span> Hik</p>
                      )}
                      {totals.faciais_avicam > 0 && (
                        <p><span className="font-medium text-foreground">{totals.faciais_avicam}</span> Avicam</p>
                      )}
                      {totals.faciais_outros > 0 && (
                        <p><span className="font-medium text-foreground">{totals.faciais_outros}</span> Outros</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        )}


        {/* Ticket Médio Summary */}
        {tipoCarteira !== 'PPE' && <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-green-100 rounded-lg">
                  <DollarSign className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Ticket Médio Ativados</p>
                  <p className="text-xl font-bold text-green-600">
                    R$ {ticketMedioStats.ativados.avg.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {ticketMedioStats.ativados.withValue} de {ticketMedioStats.ativados.count} clientes
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500">
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-100 rounded-lg">
                  <DollarSign className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Ticket Médio Não Ativados</p>
                  <p className="text-xl font-bold text-amber-600">
                    R$ {ticketMedioStats.naoAtivados.avg.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {ticketMedioStats.naoAtivados.withValue} de {ticketMedioStats.naoAtivados.count} clientes
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary">
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <DollarSign className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Ticket Médio Total</p>
                  <p className="text-xl font-bold text-primary">
                    R$ {ticketMedioStats.total.avg.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {ticketMedioStats.total.withValue} de {ticketMedioStats.total.count} clientes
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>}

        {/* Clients in implantation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <Card
            className={`border-l-4 border-l-blue-500 ${canAccess(implantacaoMenuKey) ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
            onClick={canAccess(implantacaoMenuKey) ? () => navigate(implantacaoRoute) : undefined}
          >
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-100 rounded-lg">
                  <HardHat className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Em Implantação</p>
                  <p className="text-xl font-bold text-blue-600">
                    {implantacaoResumo ? implantacaoResumo.emImplantacao : '-'}
                  </p>
                  <p className="text-xs text-muted-foreground">aguardando ativação</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            className={`border-l-4 border-l-amber-500 ${canAccess(implantacaoMenuKey) ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
            onClick={canAccess(implantacaoMenuKey) ? () => navigate(implantacaoRoute) : undefined}
          >
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-100 rounded-lg">
                  <CalendarClock className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Obras Abertas</p>
                  <p className="text-xl font-bold text-amber-600">
                    {implantacaoResumo ? implantacaoResumo.obrasAbertas : '-'}
                  </p>
                  <p className="text-xs text-muted-foreground">implantação não concluída</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Clients by Praça */}
        {tipoCarteira !== 'PPE' && <div className="grid grid-cols-5 gap-3 mb-4">
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-green-100 rounded-lg">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Ativos Total</p>
                  <p className="text-xl font-bold text-green-600">{activeByPraca._total || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {pracaEntries.map(({ praca, count }) => (
            <Card key={praca} className="border-l-4 border-l-primary">
              <CardContent className="pt-3 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-primary/10 rounded-lg">
                    <Building2 className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ativos {praca}</p>
                    <p className="text-xl font-bold">{count}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>}

        {/* Expiring Contracts Dialog */}
        <Dialog open={expiringDialogOpen} onOpenChange={setExpiringDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{expiringDialogData.title}</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              {expiringDialogData.customers.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">Nenhum contrato encontrado</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contrato</TableHead>
                      <TableHead>Razão Social</TableHead>
                      <TableHead>Filial</TableHead>
                      <TableHead>Término</TableHead>
                      <TableHead className="text-right">Mensalidade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {expiringDialogData.customers.map((customer) => (
                      <TableRow 
                        key={customer.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => {
                          setExpiringDialogOpen(false);
                           navigate(`${basePath}/${customer.id}`);
                        }}
                      >
                        <TableCell className="font-medium text-primary">{customer.contrato}</TableCell>
                        <TableCell>{customer.razao_social}</TableCell>
                        <TableCell>{customer.filial || '-'}</TableCell>
                        <TableCell>{calculateTermino(customer)}</TableCell>
                        <TableCell className="text-right">
                          {customer.mensalidade
                            ? `R$ ${customer.mensalidade.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                            : '-'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                  <tfoot>
                    <TableRow className="bg-muted/50 font-semibold border-t-2">
                      <TableCell colSpan={4} className="text-right">Total ({expiringDialogData.customers.length} contratos)</TableCell>
                      <TableCell className="text-right">
                        R$ {expiringDialogData.customers.reduce((sum, c) => sum + (c.mensalidade || 0), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </TableCell>
                    </TableRow>
                  </tfoot>
                </Table>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Table with Excel-like filters */}
        <Card>
          <CardContent className="p-4">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <CarteiraClientesTable customers={customers} onDelete={fetchCustomers} basePath={basePath} tableName={dataTable} totensCountMap={totensCountMap} camerasCountMap={camerasCountMap} />
            )}
          </CardContent>
        </Card>

        {/* Faciais Dialog */}
        <Dialog open={faciaisDialogOpen} onOpenChange={setFaciaisDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Detalhamento de Faciais por Cliente</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Total Portas</p>
                  <p className="text-xl font-bold">{totals.portas}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Faciais Hik</p>
                  <p className="text-xl font-bold">{totals.faciais_hik}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Faciais Avicam</p>
                  <p className="text-xl font-bold">{totals.faciais_avicam}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Faciais Outros</p>
                  <p className="text-xl font-bold">{totals.faciais_outros}</p>
                </div>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contrato</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead className="text-right">Portas</TableHead>
                    <TableHead className="text-right">Hik</TableHead>
                    <TableHead className="text-right">Avicam</TableHead>
                    <TableHead className="text-right">Outros</TableHead>
                    <TableHead className="text-right">Total Faciais</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers
                    .filter(c => c.portas > 0 || c.faciais_hik > 0 || c.faciais_avicam > 0 || c.faciais_outros > 0)
                    .map(customer => {
                      const totalClienteFaciais = (customer.faciais_hik || 0) + (customer.faciais_avicam || 0) + (customer.faciais_outros || 0);
                      return (
                        <TableRow 
                          key={customer.id}
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => {
                            setFaciaisDialogOpen(false);
                            handleRowClick(customer.id);
                          }}
                        >
                          <TableCell className="font-medium text-primary">{customer.contrato}</TableCell>
                          <TableCell>{customer.razao_social}</TableCell>
                          <TableCell className="text-right">{customer.portas || 0}</TableCell>
                          <TableCell className="text-right">{customer.faciais_hik || 0}</TableCell>
                          <TableCell className="text-right">{customer.faciais_avicam || 0}</TableCell>
                          <TableCell className="text-right">{customer.faciais_outros || 0}</TableCell>
                          <TableCell className="text-right font-semibold">{totalClienteFaciais}</TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
