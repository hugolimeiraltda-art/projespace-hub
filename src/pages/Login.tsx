import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, Shield, Mail, Lock, Loader2, Activity, Eye, ShieldCheck } from 'lucide-react';

const ALLOWED_DOMAINS = ['emive.com.br', 'graberalarmes.com.br'];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const domain = email.trim().toLowerCase().split('@')[1] || '';
    if (!ALLOWED_DOMAINS.includes(domain)) {
      setError('Use seu e-mail institucional (@emive.com.br ou @graberalarmes.com.br).');
      return;
    }
    setIsLoading(true);
    try {
      const result = await login(email.trim(), password);
      if (result.success) navigate('/dashboard');
      else setError(result.error || 'Email ou senha inválidos');
    } catch {
      setError('Erro ao fazer login. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const highlights = [
    { icon: Activity, title: 'Monitoramento 24/7', text: 'Operação contínua de portarias e alarmes.' },
    { icon: ShieldCheck, title: 'Acesso controlado', text: 'Contas liberadas apenas por gestores.' },
    { icon: Eye, title: 'Rastreabilidade', text: 'Histórico completo de cada ação.' },
  ];

  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-2 bg-slate-950 text-slate-100">
      <aside className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-slate-900 via-slate-950 to-black border-r border-slate-800">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary/15 flex items-center justify-center">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <span className="text-xl font-semibold tracking-tight">Eixo PCI</span>
        </div>
        <div className="space-y-8">
          <h1 className="text-4xl font-bold leading-tight">Plataforma de gestão de segurança eletrônica</h1>
          <ul className="space-y-5">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-slate-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-slate-500">Emive · Graber — uso restrito a colaboradores autorizados.</p>
      </aside>

      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl animate-fade-in">
          <div className="flex lg:hidden items-center gap-2 mb-6">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-semibold">Eixo PCI</span>
          </div>
          <h2 className="text-2xl font-semibold mb-1">Entrar</h2>
          <p className="text-sm text-slate-400 mb-6">Acesse com seu e-mail institucional.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 text-sm text-red-300 bg-red-500/10 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300">E-mail</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <Input id="email" type="email" placeholder="nome@emive.com.br" value={email}
                  onChange={(e) => setEmail(e.target.value)} required
                  className="pl-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-300">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <Input id="password" type="password" placeholder="••••••••" value={password}
                  onChange={(e) => setPassword(e.target.value)} required
                  className="pl-10 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600" />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Entrando...</>) : 'Entrar'}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">Esqueceu a senha? Solicite a redefinição ao seu gestor.</p>
        </div>
      </main>
    </div>
  );
}
