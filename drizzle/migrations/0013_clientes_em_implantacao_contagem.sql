-- Contador de clientes em implantação (usado nos cartões da Carteira de Clientes)
-- "Em implantação" = cliente com obra vinculada cuja implantação ainda não foi
-- concluída e que ainda não possui data de ativação.
CREATE OR REPLACE FUNCTION public.clientes_em_implantacao(_is_ppe boolean DEFAULT false)
 RETURNS TABLE(em_implantacao bigint, obras_abertas bigint)
 LANGUAGE sql
 STABLE
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  WITH obras_abertas AS (
    SELECT p.id
    FROM public.projects p
    WHERE p.sale_status = 'CONCLUIDO'
      AND p.implantacao_status IS DISTINCT FROM 'CONCLUIDO_IMPLANTACAO'
  ),
  clientes AS (
    SELECT cp.data_ativacao
    FROM public.customer_portfolio cp
    JOIN obras_abertas o ON o.id = cp.project_id
    WHERE NOT _is_ppe
      AND cp.tipo_carteira = 'PCI'
      AND cp.contrato NOT LIKE 'TEMP-%'
      AND NOT EXISTS (
        SELECT 1 FROM public.customer_cancelamentos cc WHERE cc.customer_id = cp.id
      )
    UNION ALL
    SELECT pc.data_ativacao
    FROM public.ppe_customers pc
    JOIN obras_abertas o ON o.id = pc.project_id
    WHERE _is_ppe
  )
  SELECT
    count(*) FILTER (WHERE c.data_ativacao IS NULL),
    count(*)
  FROM clientes c;
$function$;

REVOKE ALL ON FUNCTION public.clientes_em_implantacao(boolean) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.clientes_em_implantacao(boolean) FROM anon;
GRANT EXECUTE ON FUNCTION public.clientes_em_implantacao(boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.clientes_em_implantacao(boolean) TO service_role;
