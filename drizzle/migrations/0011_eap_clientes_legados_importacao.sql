ALTER TABLE public.implantacao_eap_ambientes ADD COLUMN origem_sessao_id uuid REFERENCES public.orcamento_sessoes(id), ADD COLUMN origem_ambiente_indice integer;
CREATE UNIQUE INDEX eap_importacao_origem_unica ON public.implantacao_eap_ambientes (project_id, origem_sessao_id, origem_ambiente_indice) WHERE origem_sessao_id IS NOT NULL;
CREATE POLICY "Implantacao can read budgets for EAP" ON public.orcamento_sessoes FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'implantacao') AND NOT public.has_data_scope(auth.uid(), 'ppe_only'));
CREATE OR REPLACE FUNCTION public.iniciar_eap_cliente(_customer_id uuid, _ppe boolean DEFAULT false) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $function$
DECLARE c record; pid uuid; nome_usuario text; email_usuario text;
BEGIN
 IF auth.uid() IS NULL OR NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'implantacao')) THEN RAISE EXCEPTION 'Somente administradores e Implantação podem iniciar a EAP.' USING ERRCODE='42501'; END IF;
 IF _ppe THEN
  SELECT id, project_id, razao_social, contrato, endereco, unidades FROM public.ppe_customers WHERE id=_customer_id FOR UPDATE INTO c;
 ELSE
  SELECT id, project_id, razao_social, contrato, endereco, unidades, tipo_carteira FROM public.customer_portfolio WHERE id=_customer_id FOR UPDATE INTO c;
 END IF;
 IF NOT FOUND THEN RAISE EXCEPTION 'Cliente não encontrado.'; END IF;
 IF public.has_data_scope(auth.uid(),'ppe_only') AND NOT _ppe THEN
  IF c.tipo_carteira <> 'PPE' THEN RAISE EXCEPTION 'Cliente fora do escopo permitido.' USING ERRCODE='42501'; END IF;
 END IF;
 IF c.project_id IS NOT NULL THEN RETURN c.project_id; END IF;
 SELECT nome, email INTO nome_usuario,email_usuario FROM public.profiles WHERE id=auth.uid();
 INSERT INTO public.projects (created_by_user_id,vendedor_nome,vendedor_email,cliente_condominio_nome,endereco_condominio,numero_unidades,status,sale_status,tipo_implantacao,observacoes)
 VALUES (auth.uid(),COALESCE(nome_usuario,'Equipe'),COALESCE(email_usuario,''),c.razao_social,c.endereco,c.unidades,'APROVADO_PROJETO','CONCLUIDO',CASE WHEN _ppe THEN 'PPE' ELSE c.tipo_carteira END,'Vínculo técnico criado para EAP de cliente legado (' || c.contrato || ')') RETURNING id INTO pid;
 IF _ppe THEN UPDATE public.ppe_customers SET project_id=pid WHERE id=_customer_id;
 ELSE UPDATE public.customer_portfolio SET project_id=pid WHERE id=_customer_id; END IF;
 RETURN pid;
END;
$function$;
REVOKE ALL ON FUNCTION public.iniciar_eap_cliente(uuid,boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.iniciar_eap_cliente(uuid,boolean) TO authenticated, service_role;