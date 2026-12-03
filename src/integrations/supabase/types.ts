export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      clientes_inativos: {
        Row: {
          cidade: string | null
          cod_sp: string | null
          contrato: string
          created_at: string
          created_by: string | null
          created_by_name: string | null
          data_cancelamento: string
          data_entrada: string | null
          data_termino: string | null
          endereco: string | null
          filial: string | null
          id: string
          mensalidade: number | null
          motivo: string
          observacoes: string | null
          razao_social: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          cod_sp?: string | null
          contrato: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          data_cancelamento: string
          data_entrada?: string | null
          data_termino?: string | null
          endereco?: string | null
          filial?: string | null
          id?: string
          mensalidade?: number | null
          motivo: string
          observacoes?: string | null
          razao_social: string
          updated_at?: string
        }
        Update: {
          cidade?: string | null
          cod_sp?: string | null
          contrato?: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          data_cancelamento?: string
          data_entrada?: string | null
          data_termino?: string | null
          endereco?: string | null
          filial?: string | null
          id?: string
          mensalidade?: number | null
          motivo?: string
          observacoes?: string | null
          razao_social?: string
          updated_at?: string
        }
        Relationships: []
      }
      configuracoes_pagamento: {
        Row: {
          id: string
          updated_at: string
          updated_by: string | null
          updated_by_name: string | null
          valor_ponto: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
          valor_ponto?: number
        }
        Update: {
          id?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
          valor_ponto?: number
        }
        Relationships: []
      }
      cs_politicas: {
        Row: {
          descricao: string
          icone: string
          id: string
          itens: NonNullable<Json>
          titulo: string
          updated_at: string
          updated_by: string | null
          updated_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          descricao: string
          icone?: string
          id: string
          itens?: NonNullable<Json>
          titulo: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
        }
        Update: {
          descricao?: string
          icone?: string
          id?: string
          itens?: NonNullable<Json>
          titulo?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
        }
        Relationships: []
      }
      customer_administradores: {
        Row: {
          atende_celular: boolean | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          data_aniversario: string | null
          data_validade_mandato: string | null
          email: string | null
          endereco: string | null
          horario_trabalho: Json | null
          id: string
          nome: string
          nome_responsavel: string | null
          numero_apto: string | null
          numero_bloco: string | null
          razao_social: string | null
          telefone: string | null
          tipo: Database["public"]["Enums"]["administrador_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          atende_celular?: boolean | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          data_aniversario?: string | null
          data_validade_mandato?: string | null
          email?: string | null
          endereco?: string | null
          horario_trabalho?: Json | null
          id?: string
          nome: string
          nome_responsavel?: string | null
          numero_apto?: string | null
          numero_bloco?: string | null
          razao_social?: string | null
          telefone?: string | null
          tipo: Database["public"]["Enums"]["administrador_tipo"]
          updated_at?: string
        }
        Update: {
          atende_celular?: boolean | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          data_aniversario?: string | null
          data_validade_mandato?: string | null
          email?: string | null
          endereco?: string | null
          horario_trabalho?: Json | null
          id?: string
          nome?: string
          nome_responsavel?: string | null
          numero_apto?: string | null
          numero_bloco?: string | null
          razao_social?: string | null
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["administrador_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_administradores_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_cancelamentos: {
        Row: {
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          data_cancelamento: string
          data_visita_retirada: string | null
          id: string
          motivo: string
          observacoes: string | null
          updated_at: string
          valor_contrato: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          data_cancelamento: string
          data_visita_retirada?: string | null
          id?: string
          motivo: string
          observacoes?: string | null
          updated_at?: string
          valor_contrato?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          data_cancelamento?: string
          data_visita_retirada?: string | null
          id?: string
          motivo?: string
          observacoes?: string | null
          updated_at?: string
          valor_contrato?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_cancelamentos_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_chamados: {
        Row: {
          assunto: string
          comentarios: NonNullable<Json>
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          descricao: string | null
          id: string
          nova_data_vencimento: string | null
          novo_valor_mensalidade: number | null
          novo_valor_vigencia: string | null
          prioridade: string
          recursos_renovacao: string[]
          resolved_at: string | null
          resolved_by: string | null
          resolved_by_name: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assunto: string
          comentarios?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          descricao?: string | null
          id?: string
          nova_data_vencimento?: string | null
          novo_valor_mensalidade?: number | null
          novo_valor_vigencia?: string | null
          prioridade?: string
          recursos_renovacao?: string[]
          resolved_at?: string | null
          resolved_by?: string | null
          resolved_by_name?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          assunto?: string
          comentarios?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          descricao?: string | null
          id?: string
          nova_data_vencimento?: string | null
          novo_valor_mensalidade?: number | null
          novo_valor_vigencia?: string | null
          prioridade?: string
          recursos_renovacao?: string[]
          resolved_at?: string | null
          resolved_by?: string | null
          resolved_by_name?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_chamados_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_depoimentos: {
        Row: {
          autor: string
          cargo: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          id: string
          texto: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          autor: string
          cargo?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          id?: string
          texto: string
          tipo?: string
        }
        Update: {
          autor?: string
          cargo?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          id?: string
          texto?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_depoimentos_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_documents: {
        Row: {
          arquivo_url: string
          created_at: string
          created_by: string | null
          customer_id: string
          id: string
          nome_arquivo: string
          tamanho: number | null
          tipo_arquivo: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo_url: string
          created_at?: string
          created_by?: string | null
          customer_id: string
          id?: string
          nome_arquivo: string
          tamanho?: number | null
          tipo_arquivo?: string | null
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          created_by?: string | null
          customer_id?: string
          id?: string
          nome_arquivo?: string
          tamanho?: number | null
          tipo_arquivo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_documents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_nps: {
        Row: {
          comentario: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          id: string
          nota: number
          ponto_forte: string | null
          ponto_fraco: string | null
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          id?: string
          nota: number
          ponto_forte?: string | null
          ponto_fraco?: string | null
        }
        Update: {
          comentario?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          id?: string
          nota?: number
          ponto_forte?: string | null
          ponto_fraco?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_nps_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_portfolio: {
        Row: {
          alarme_codigo: string | null
          app: string | null
          cameras: number | null
          cancelas: number | null
          catracas: number | null
          contato_nome: string | null
          contato_telefone: string | null
          contrato: string
          created_at: string
          data_ativacao: string | null
          data_termino: string | null
          dvr_nvr: number | null
          empresa: string | null
          endereco: string | null
          faciais_avicam: number | null
          faciais_hik: number | null
          faciais_outros: number | null
          filial: string | null
          gateway: boolean | null
          id: string
          leitores: string | null
          mensalidade: number | null
          noc: string | null
          portas: number | null
          portoes: number | null
          praca: string | null
          project_id: string | null
          quantidade_leitores: number | null
          razao_social: string
          sistema: string | null
          status_implantacao: string | null
          supervisor_responsavel_id: string | null
          taxa_ativacao: number | null
          telefonia_funcionamento: string | null
          tipo: string | null
          tipo_carteira: string
          totem_duplo: number | null
          totem_simples: number | null
          transbordo: boolean | null
          unidades: number | null
          updated_at: string
          zonas_perimetro: number | null
        }
        ComputedFields: never
        Insert: {
          alarme_codigo?: string | null
          app?: string | null
          cameras?: number | null
          cancelas?: number | null
          catracas?: number | null
          contato_nome?: string | null
          contato_telefone?: string | null
          contrato: string
          created_at?: string
          data_ativacao?: string | null
          data_termino?: string | null
          dvr_nvr?: number | null
          empresa?: string | null
          endereco?: string | null
          faciais_avicam?: number | null
          faciais_hik?: number | null
          faciais_outros?: number | null
          filial?: string | null
          gateway?: boolean | null
          id?: string
          leitores?: string | null
          mensalidade?: number | null
          noc?: string | null
          portas?: number | null
          portoes?: number | null
          praca?: string | null
          project_id?: string | null
          quantidade_leitores?: number | null
          razao_social: string
          sistema?: string | null
          status_implantacao?: string | null
          supervisor_responsavel_id?: string | null
          taxa_ativacao?: number | null
          telefonia_funcionamento?: string | null
          tipo?: string | null
          tipo_carteira?: string
          totem_duplo?: number | null
          totem_simples?: number | null
          transbordo?: boolean | null
          unidades?: number | null
          updated_at?: string
          zonas_perimetro?: number | null
        }
        Update: {
          alarme_codigo?: string | null
          app?: string | null
          cameras?: number | null
          cancelas?: number | null
          catracas?: number | null
          contato_nome?: string | null
          contato_telefone?: string | null
          contrato?: string
          created_at?: string
          data_ativacao?: string | null
          data_termino?: string | null
          dvr_nvr?: number | null
          empresa?: string | null
          endereco?: string | null
          faciais_avicam?: number | null
          faciais_hik?: number | null
          faciais_outros?: number | null
          filial?: string | null
          gateway?: boolean | null
          id?: string
          leitores?: string | null
          mensalidade?: number | null
          noc?: string | null
          portas?: number | null
          portoes?: number | null
          praca?: string | null
          project_id?: string | null
          quantidade_leitores?: number | null
          razao_social?: string
          sistema?: string | null
          status_implantacao?: string | null
          supervisor_responsavel_id?: string | null
          taxa_ativacao?: number | null
          telefonia_funcionamento?: string | null
          tipo?: string | null
          tipo_carteira?: string
          totem_duplo?: number | null
          totem_simples?: number | null
          transbordo?: boolean | null
          unidades?: number | null
          updated_at?: string
          zonas_perimetro?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_portfolio_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_rede_equipamentos: {
        Row: {
          created_at: string
          customer_id: string
          ddns: string | null
          equipamento: string
          id: string
          ip: string | null
          ordem: number
          porta_rtsp: string | null
          porta_tcp: string | null
          porta_web: string | null
          ramal: string | null
          senha: string | null
          senha_ramal: string | null
          tipo_equipamento: string | null
          updated_at: string
          usuario: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          ddns?: string | null
          equipamento: string
          id?: string
          ip?: string | null
          ordem?: number
          porta_rtsp?: string | null
          porta_tcp?: string | null
          porta_web?: string | null
          ramal?: string | null
          senha?: string | null
          senha_ramal?: string | null
          tipo_equipamento?: string | null
          updated_at?: string
          usuario?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string
          ddns?: string | null
          equipamento?: string
          id?: string
          ip?: string | null
          ordem?: number
          porta_rtsp?: string | null
          porta_tcp?: string | null
          porta_web?: string | null
          ramal?: string | null
          senha?: string | null
          senha_ramal?: string | null
          tipo_equipamento?: string | null
          updated_at?: string
          usuario?: string | null
        }
        Relationships: []
      }
      customer_rede_links: {
        Row: {
          contato: string | null
          created_at: string
          customer_id: string
          dns1: string | null
          dns2: string | null
          gateway: string | null
          id: string
          ip: string | null
          ip_global: string | null
          mask: string | null
          observacoes: string | null
          ordem: number
          provedor: string
          senha: string | null
          updated_at: string
          usuario: string | null
        }
        ComputedFields: never
        Insert: {
          contato?: string | null
          created_at?: string
          customer_id: string
          dns1?: string | null
          dns2?: string | null
          gateway?: string | null
          id?: string
          ip?: string | null
          ip_global?: string | null
          mask?: string | null
          observacoes?: string | null
          ordem?: number
          provedor: string
          senha?: string | null
          updated_at?: string
          usuario?: string | null
        }
        Update: {
          contato?: string | null
          created_at?: string
          customer_id?: string
          dns1?: string | null
          dns2?: string | null
          gateway?: string | null
          id?: string
          ip?: string | null
          ip_global?: string | null
          mask?: string | null
          observacoes?: string | null
          ordem?: number
          provedor?: string
          senha?: string | null
          updated_at?: string
          usuario?: string | null
        }
        Relationships: []
      }
      customer_satisfacao: {
        Row: {
          ambiente_organizado: string | null
          comunicacao: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          expectativa_atendida: string | null
          facilidade_app: string | null
          funcionalidades_sindico: string | null
          id: string
          nota_nps: number | null
          pendencias: string | null
          tempo_implantacao: string | null
          treinamento_adequado: string | null
        }
        ComputedFields: never
        Insert: {
          ambiente_organizado?: string | null
          comunicacao?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          expectativa_atendida?: string | null
          facilidade_app?: string | null
          funcionalidades_sindico?: string | null
          id?: string
          nota_nps?: number | null
          pendencias?: string | null
          tempo_implantacao?: string | null
          treinamento_adequado?: string | null
        }
        Update: {
          ambiente_organizado?: string | null
          comunicacao?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          expectativa_atendida?: string | null
          facilidade_app?: string | null
          funcionalidades_sindico?: string | null
          id?: string
          nota_nps?: number | null
          pendencias?: string | null
          tempo_implantacao?: string | null
          treinamento_adequado?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_satisfacao_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          assunto: string
          corpo_html: string | null
          descricao: string | null
          id: string
          nome: string
          updated_at: string
          updated_by: string | null
          variaveis: string[] | null
        }
        ComputedFields: never
        Insert: {
          assunto: string
          corpo_html?: string | null
          descricao?: string | null
          id: string
          nome: string
          updated_at?: string
          updated_by?: string | null
          variaveis?: string[] | null
        }
        Update: {
          assunto?: string
          corpo_html?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          updated_at?: string
          updated_by?: string | null
          variaveis?: string[] | null
        }
        Relationships: []
      }
      estoque: {
        Row: {
          created_at: string
          estoque_atual: number
          estoque_minimo: number
          id: string
          item_id: string
          local_estoque_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          id?: string
          item_id: string
          local_estoque_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          id?: string
          item_id?: string
          local_estoque_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "estoque_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "estoque_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_local_estoque_id_fkey"
            columns: ["local_estoque_id"]
            isOneToOne: false
            referencedRelation: "locais_estoque"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_alertas: {
        Row: {
          created_at: string
          estoque_atual: number
          estoque_minimo: number
          id: string
          item_id: string
          lido: boolean
          lido_em: string | null
          lido_por: string | null
          local_estoque_id: string
          quantidade_faltante: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estoque_atual: number
          estoque_minimo: number
          id?: string
          item_id: string
          lido?: boolean
          lido_em?: string | null
          lido_por?: string | null
          local_estoque_id: string
          quantidade_faltante: number
        }
        Update: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          id?: string
          item_id?: string
          lido?: boolean
          lido_em?: string | null
          lido_por?: string | null
          local_estoque_id?: string
          quantidade_faltante?: number
        }
        Relationships: [
          {
            foreignKeyName: "estoque_alertas_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "estoque_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_alertas_local_estoque_id_fkey"
            columns: ["local_estoque_id"]
            isOneToOne: false
            referencedRelation: "locais_estoque"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_importacoes: {
        Row: {
          arquivo_nome: string
          created_at: string
          id: string
          importado_por: string
          itens_importados: number
        }
        ComputedFields: never
        Insert: {
          arquivo_nome: string
          created_at?: string
          id?: string
          importado_por: string
          itens_importados?: number
        }
        Update: {
          arquivo_nome?: string
          created_at?: string
          id?: string
          importado_por?: string
          itens_importados?: number
        }
        Relationships: []
      }
      estoque_itens: {
        Row: {
          codigo: string
          created_at: string
          id: string
          modelo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          created_at?: string
          id?: string
          modelo: string
          updated_at?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          id?: string
          modelo?: string
          updated_at?: string
        }
        Relationships: []
      }
      implantacao_checklists: {
        Row: {
          created_at: string
          created_by: string | null
          created_by_name: string | null
          dados: Json | null
          external_submitted_at: string | null
          external_submitted_by_name: string | null
          external_submitted_by_phone: string | null
          fotos: string[] | null
          id: string
          observacoes: string | null
          project_id: string
          public_token: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          dados?: Json | null
          external_submitted_at?: string | null
          external_submitted_by_name?: string | null
          external_submitted_by_phone?: string | null
          fotos?: string[] | null
          id?: string
          observacoes?: string | null
          project_id: string
          public_token?: string | null
          tipo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          dados?: Json | null
          external_submitted_at?: string | null
          external_submitted_by_name?: string | null
          external_submitted_by_phone?: string | null
          fotos?: string[] | null
          id?: string
          observacoes?: string | null
          project_id?: string
          public_token?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "implantacao_checklists_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      implantacao_eap_ambientes: {
        Row: {
          concluido: boolean
          concluido_at: string | null
          concluido_por: string | null
          created_at: string
          descricao: string | null
          equipamentos: NonNullable<Json>
          fotos_antes: string[]
          fotos_depois: string[]
          id: string
          nome: string
          ordem: number
          origem_ambiente_indice: number | null
          origem_sessao_id: string | null
          project_id: string
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          concluido?: boolean
          concluido_at?: string | null
          concluido_por?: string | null
          created_at?: string
          descricao?: string | null
          equipamentos?: NonNullable<Json>
          fotos_antes?: string[]
          fotos_depois?: string[]
          id?: string
          nome?: string
          ordem?: number
          origem_ambiente_indice?: number | null
          origem_sessao_id?: string | null
          project_id: string
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          concluido?: boolean
          concluido_at?: string | null
          concluido_por?: string | null
          created_at?: string
          descricao?: string | null
          equipamentos?: NonNullable<Json>
          fotos_antes?: string[]
          fotos_depois?: string[]
          id?: string
          nome?: string
          ordem?: number
          origem_ambiente_indice?: number | null
          origem_sessao_id?: string | null
          project_id?: string
          tipo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "implantacao_eap_ambientes_origem_sessao_id_fkey"
            columns: ["origem_sessao_id"]
            isOneToOne: false
            referencedRelation: "orcamento_sessoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "implantacao_eap_ambientes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      implantacao_etapas: {
        Row: {
          agendamento_visita_comercial: boolean | null
          agendamento_visita_comercial_at: string | null
          agendamento_visita_comercial_data: string | null
          agendamento_visita_startup: boolean | null
          agendamento_visita_startup_at: string | null
          agendamento_visita_startup_data: string | null
          cadastro_gear: boolean | null
          cadastro_gear_at: string | null
          check_programacao: boolean | null
          check_programacao_at: string | null
          check_projeto: boolean | null
          check_projeto_at: string | null
          concluido: boolean | null
          concluido_at: string | null
          conferencia_tags: boolean | null
          conferencia_tags_at: string | null
          confirmacao_ativacao_financeira: boolean | null
          confirmacao_ativacao_financeira_at: string | null
          contrato_assinado: boolean | null
          contrato_assinado_at: string | null
          contrato_cadastrado: boolean | null
          contrato_cadastrado_at: string | null
          created_at: string
          data_ativacao_realizada: string | null
          data_vencimento_primeiro_boleto: string | null
          etapa_atual: number | null
          id: string
          laudo_conclusao_supervisor: boolean | null
          laudo_conclusao_supervisor_at: string | null
          laudo_instalador: boolean | null
          laudo_instalador_at: string | null
          laudo_serralheiro: boolean | null
          laudo_serralheiro_at: string | null
          laudo_vidraceiro: boolean | null
          laudo_vidraceiro_at: string | null
          laudo_visita_comercial: boolean | null
          laudo_visita_comercial_at: string | null
          laudo_visita_comercial_texto: string | null
          laudo_visita_startup: boolean | null
          laudo_visita_startup_at: string | null
          ligacao_boas_vindas: boolean | null
          ligacao_boas_vindas_at: string | null
          observacoes_manutencao: string | null
          operacao_assistida_encerrada_at: string | null
          operacao_assistida_encerrada_por: string | null
          operacao_assistida_fim: string | null
          operacao_assistida_inicio: string | null
          operacao_assistida_interacoes: Json | null
          pagamento_instalacao_conferido: boolean | null
          pagamento_instalacao_conferido_at: string | null
          pagamento_instalacao_deslocamento: number | null
          pagamento_instalacao_deslocamento_auferido: number | null
          pagamento_instalacao_diaria: number | null
          pagamento_instalacao_diaria_auferido: number | null
          pagamento_instalacao_divergencia_justificativa: string | null
          pagamento_instalacao_infra: number | null
          pagamento_instalacao_infra_auferido: number | null
          pagamento_instalacao_pedagio: number | null
          pagamento_instalacao_pedagio_auferido: number | null
          pagamento_instalacao_pontuacao: number | null
          pagamento_instalacao_pontuacao_auferido: number | null
          pagamento_instalacao_sapata: number | null
          pagamento_instalacao_sapata_auferido: number | null
          pagamento_instalacao_totem: number | null
          pagamento_instalacao_totem_auferido: number | null
          pesquisa_satisfacao_comentario: string | null
          pesquisa_satisfacao_nota: number | null
          pesquisa_satisfacao_pontos_negativos: string | null
          pesquisa_satisfacao_pontos_positivos: string | null
          pesquisa_satisfacao_realizada: boolean | null
          pesquisa_satisfacao_realizada_at: string | null
          pesquisa_satisfacao_recomendaria: boolean | null
          ppe_agendamento_base_data: string | null
          ppe_boas_vindas: boolean
          ppe_boas_vindas_at: string | null
          ppe_confirmar_endereco: boolean
          ppe_confirmar_endereco_at: string | null
          ppe_confirmar_internet: boolean
          ppe_confirmar_internet_at: string | null
          ppe_confirmar_ponto_eletrico: boolean
          ppe_confirmar_ponto_eletrico_at: string | null
          ppe_equipe_prestador_id: string | null
          ppe_execucao_base_data: string | null
          ppe_observacao_instalacao: string | null
          ppe_observacao_onboarding: string | null
          ppe_totem_360_cameras: number
          ppe_totem_360_qtd: number
          ppe_totem_mini_cameras: number
          ppe_totem_mini_qtd: number
          ppe_totem_parede_cameras: number
          ppe_totem_parede_qtd: number
          ppe_validar_material: boolean
          ppe_validar_material_at: string | null
          project_id: string
          sindico_app: boolean | null
          sindico_app_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agendamento_visita_comercial?: boolean | null
          agendamento_visita_comercial_at?: string | null
          agendamento_visita_comercial_data?: string | null
          agendamento_visita_startup?: boolean | null
          agendamento_visita_startup_at?: string | null
          agendamento_visita_startup_data?: string | null
          cadastro_gear?: boolean | null
          cadastro_gear_at?: string | null
          check_programacao?: boolean | null
          check_programacao_at?: string | null
          check_projeto?: boolean | null
          check_projeto_at?: string | null
          concluido?: boolean | null
          concluido_at?: string | null
          conferencia_tags?: boolean | null
          conferencia_tags_at?: string | null
          confirmacao_ativacao_financeira?: boolean | null
          confirmacao_ativacao_financeira_at?: string | null
          contrato_assinado?: boolean | null
          contrato_assinado_at?: string | null
          contrato_cadastrado?: boolean | null
          contrato_cadastrado_at?: string | null
          created_at?: string
          data_ativacao_realizada?: string | null
          data_vencimento_primeiro_boleto?: string | null
          etapa_atual?: number | null
          id?: string
          laudo_conclusao_supervisor?: boolean | null
          laudo_conclusao_supervisor_at?: string | null
          laudo_instalador?: boolean | null
          laudo_instalador_at?: string | null
          laudo_serralheiro?: boolean | null
          laudo_serralheiro_at?: string | null
          laudo_vidraceiro?: boolean | null
          laudo_vidraceiro_at?: string | null
          laudo_visita_comercial?: boolean | null
          laudo_visita_comercial_at?: string | null
          laudo_visita_comercial_texto?: string | null
          laudo_visita_startup?: boolean | null
          laudo_visita_startup_at?: string | null
          ligacao_boas_vindas?: boolean | null
          ligacao_boas_vindas_at?: string | null
          observacoes_manutencao?: string | null
          operacao_assistida_encerrada_at?: string | null
          operacao_assistida_encerrada_por?: string | null
          operacao_assistida_fim?: string | null
          operacao_assistida_inicio?: string | null
          operacao_assistida_interacoes?: Json | null
          pagamento_instalacao_conferido?: boolean | null
          pagamento_instalacao_conferido_at?: string | null
          pagamento_instalacao_deslocamento?: number | null
          pagamento_instalacao_deslocamento_auferido?: number | null
          pagamento_instalacao_diaria?: number | null
          pagamento_instalacao_diaria_auferido?: number | null
          pagamento_instalacao_divergencia_justificativa?: string | null
          pagamento_instalacao_infra?: number | null
          pagamento_instalacao_infra_auferido?: number | null
          pagamento_instalacao_pedagio?: number | null
          pagamento_instalacao_pedagio_auferido?: number | null
          pagamento_instalacao_pontuacao?: number | null
          pagamento_instalacao_pontuacao_auferido?: number | null
          pagamento_instalacao_sapata?: number | null
          pagamento_instalacao_sapata_auferido?: number | null
          pagamento_instalacao_totem?: number | null
          pagamento_instalacao_totem_auferido?: number | null
          pesquisa_satisfacao_comentario?: string | null
          pesquisa_satisfacao_nota?: number | null
          pesquisa_satisfacao_pontos_negativos?: string | null
          pesquisa_satisfacao_pontos_positivos?: string | null
          pesquisa_satisfacao_realizada?: boolean | null
          pesquisa_satisfacao_realizada_at?: string | null
          pesquisa_satisfacao_recomendaria?: boolean | null
          ppe_agendamento_base_data?: string | null
          ppe_boas_vindas?: boolean
          ppe_boas_vindas_at?: string | null
          ppe_confirmar_endereco?: boolean
          ppe_confirmar_endereco_at?: string | null
          ppe_confirmar_internet?: boolean
          ppe_confirmar_internet_at?: string | null
          ppe_confirmar_ponto_eletrico?: boolean
          ppe_confirmar_ponto_eletrico_at?: string | null
          ppe_equipe_prestador_id?: string | null
          ppe_execucao_base_data?: string | null
          ppe_observacao_instalacao?: string | null
          ppe_observacao_onboarding?: string | null
          ppe_totem_360_cameras?: number
          ppe_totem_360_qtd?: number
          ppe_totem_mini_cameras?: number
          ppe_totem_mini_qtd?: number
          ppe_totem_parede_cameras?: number
          ppe_totem_parede_qtd?: number
          ppe_validar_material?: boolean
          ppe_validar_material_at?: string | null
          project_id: string
          sindico_app?: boolean | null
          sindico_app_at?: string | null
          updated_at?: string
        }
        Update: {
          agendamento_visita_comercial?: boolean | null
          agendamento_visita_comercial_at?: string | null
          agendamento_visita_comercial_data?: string | null
          agendamento_visita_startup?: boolean | null
          agendamento_visita_startup_at?: string | null
          agendamento_visita_startup_data?: string | null
          cadastro_gear?: boolean | null
          cadastro_gear_at?: string | null
          check_programacao?: boolean | null
          check_programacao_at?: string | null
          check_projeto?: boolean | null
          check_projeto_at?: string | null
          concluido?: boolean | null
          concluido_at?: string | null
          conferencia_tags?: boolean | null
          conferencia_tags_at?: string | null
          confirmacao_ativacao_financeira?: boolean | null
          confirmacao_ativacao_financeira_at?: string | null
          contrato_assinado?: boolean | null
          contrato_assinado_at?: string | null
          contrato_cadastrado?: boolean | null
          contrato_cadastrado_at?: string | null
          created_at?: string
          data_ativacao_realizada?: string | null
          data_vencimento_primeiro_boleto?: string | null
          etapa_atual?: number | null
          id?: string
          laudo_conclusao_supervisor?: boolean | null
          laudo_conclusao_supervisor_at?: string | null
          laudo_instalador?: boolean | null
          laudo_instalador_at?: string | null
          laudo_serralheiro?: boolean | null
          laudo_serralheiro_at?: string | null
          laudo_vidraceiro?: boolean | null
          laudo_vidraceiro_at?: string | null
          laudo_visita_comercial?: boolean | null
          laudo_visita_comercial_at?: string | null
          laudo_visita_comercial_texto?: string | null
          laudo_visita_startup?: boolean | null
          laudo_visita_startup_at?: string | null
          ligacao_boas_vindas?: boolean | null
          ligacao_boas_vindas_at?: string | null
          observacoes_manutencao?: string | null
          operacao_assistida_encerrada_at?: string | null
          operacao_assistida_encerrada_por?: string | null
          operacao_assistida_fim?: string | null
          operacao_assistida_inicio?: string | null
          operacao_assistida_interacoes?: Json | null
          pagamento_instalacao_conferido?: boolean | null
          pagamento_instalacao_conferido_at?: string | null
          pagamento_instalacao_deslocamento?: number | null
          pagamento_instalacao_deslocamento_auferido?: number | null
          pagamento_instalacao_diaria?: number | null
          pagamento_instalacao_diaria_auferido?: number | null
          pagamento_instalacao_divergencia_justificativa?: string | null
          pagamento_instalacao_infra?: number | null
          pagamento_instalacao_infra_auferido?: number | null
          pagamento_instalacao_pedagio?: number | null
          pagamento_instalacao_pedagio_auferido?: number | null
          pagamento_instalacao_pontuacao?: number | null
          pagamento_instalacao_pontuacao_auferido?: number | null
          pagamento_instalacao_sapata?: number | null
          pagamento_instalacao_sapata_auferido?: number | null
          pagamento_instalacao_totem?: number | null
          pagamento_instalacao_totem_auferido?: number | null
          pesquisa_satisfacao_comentario?: string | null
          pesquisa_satisfacao_nota?: number | null
          pesquisa_satisfacao_pontos_negativos?: string | null
          pesquisa_satisfacao_pontos_positivos?: string | null
          pesquisa_satisfacao_realizada?: boolean | null
          pesquisa_satisfacao_realizada_at?: string | null
          pesquisa_satisfacao_recomendaria?: boolean | null
          ppe_agendamento_base_data?: string | null
          ppe_boas_vindas?: boolean
          ppe_boas_vindas_at?: string | null
          ppe_confirmar_endereco?: boolean
          ppe_confirmar_endereco_at?: string | null
          ppe_confirmar_internet?: boolean
          ppe_confirmar_internet_at?: string | null
          ppe_confirmar_ponto_eletrico?: boolean
          ppe_confirmar_ponto_eletrico_at?: string | null
          ppe_equipe_prestador_id?: string | null
          ppe_execucao_base_data?: string | null
          ppe_observacao_instalacao?: string | null
          ppe_observacao_onboarding?: string | null
          ppe_totem_360_cameras?: number
          ppe_totem_360_qtd?: number
          ppe_totem_mini_cameras?: number
          ppe_totem_mini_qtd?: number
          ppe_totem_parede_cameras?: number
          ppe_totem_parede_qtd?: number
          ppe_validar_material?: boolean
          ppe_validar_material_at?: string | null
          project_id?: string
          sindico_app?: boolean | null
          sindico_app_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "implantacao_etapas_ppe_equipe_prestador_id_fkey"
            columns: ["ppe_equipe_prestador_id"]
            isOneToOne: false
            referencedRelation: "prestadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "implantacao_etapas_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      implantacao_noc_chamados: {
        Row: {
          chamado_id: string | null
          chamado_numero: string | null
          chamado_url: string | null
          created_at: string
          id: string
          implantacao_id: string
          integration_message: string | null
          integration_status: string
          item_6_1_status: string
          item_6_2_status: string
          item_6_3_status: string
          opened_at: string | null
          opened_by: string | null
          opened_by_name: string | null
          payload_snapshot: Json | null
          project_id: string
          request_id: string | null
          response_snapshot: Json | null
          transicao_noc: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chamado_id?: string | null
          chamado_numero?: string | null
          chamado_url?: string | null
          created_at?: string
          id?: string
          implantacao_id: string
          integration_message?: string | null
          integration_status?: string
          item_6_1_status?: string
          item_6_2_status?: string
          item_6_3_status?: string
          opened_at?: string | null
          opened_by?: string | null
          opened_by_name?: string | null
          payload_snapshot?: Json | null
          project_id: string
          request_id?: string | null
          response_snapshot?: Json | null
          transicao_noc?: string
          updated_at?: string
        }
        Update: {
          chamado_id?: string | null
          chamado_numero?: string | null
          chamado_url?: string | null
          created_at?: string
          id?: string
          implantacao_id?: string
          integration_message?: string | null
          integration_status?: string
          item_6_1_status?: string
          item_6_2_status?: string
          item_6_3_status?: string
          opened_at?: string | null
          opened_by?: string | null
          opened_by_name?: string | null
          payload_snapshot?: Json | null
          project_id?: string
          request_id?: string | null
          response_snapshot?: Json | null
          transicao_noc?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "implantacao_noc_chamados_implantacao_id_fkey"
            columns: ["implantacao_id"]
            isOneToOne: false
            referencedRelation: "implantacao_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "implantacao_noc_chamados_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      implantacao_orcamento_setor: {
        Row: {
          ano: number
          categoria: string
          created_at: string
          created_by: string | null
          created_by_name: string | null
          id: string
          mes: number
          observacoes: string | null
          updated_at: string
          valor_executado: number
          valor_planejado: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          categoria: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          mes: number
          observacoes?: string | null
          updated_at?: string
          valor_executado?: number
          valor_planejado?: number
        }
        Update: {
          ano?: number
          categoria?: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          mes?: number
          observacoes?: string | null
          updated_at?: string
          valor_executado?: number
          valor_planejado?: number
        }
        Relationships: []
      }
      implantacao_planejamento_ativacoes: {
        Row: {
          ano: number
          created_at: string
          created_by: string | null
          created_by_name: string | null
          id: string
          mes: number
          praca: string | null
          qtd_churn: number | null
          qtd_contratos: number
          ticket_medio: number | null
          updated_at: string
          valor_total: number
          valor_venda: number | null
        }
        ComputedFields: never
        Insert: {
          ano: number
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          mes: number
          praca?: string | null
          qtd_churn?: number | null
          qtd_contratos?: number
          ticket_medio?: number | null
          updated_at?: string
          valor_total?: number
          valor_venda?: number | null
        }
        Update: {
          ano?: number
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          mes?: number
          praca?: string | null
          qtd_churn?: number | null
          qtd_contratos?: number
          ticket_medio?: number | null
          updated_at?: string
          valor_total?: number
          valor_venda?: number | null
        }
        Relationships: []
      }
      implantacao_totens: {
        Row: {
          cameras: number
          codigo_alarme: string | null
          created_at: string
          customer_id: string | null
          id: string
          modelo: string
          project_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cameras?: number
          codigo_alarme?: string | null
          created_at?: string
          customer_id?: string | null
          id?: string
          modelo: string
          project_id?: string | null
          updated_at?: string
        }
        Update: {
          cameras?: number
          codigo_alarme?: string | null
          created_at?: string
          customer_id?: string | null
          id?: string
          modelo?: string
          project_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "implantacao_totens_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      locais_estoque: {
        Row: {
          cidade: string
          created_at: string
          id: string
          nome_local: string
          tipo: Database["public"]["Enums"]["estoque_tipo"]
        }
        ComputedFields: never
        Insert: {
          cidade: string
          created_at?: string
          id?: string
          nome_local: string
          tipo: Database["public"]["Enums"]["estoque_tipo"]
        }
        Update: {
          cidade?: string
          created_at?: string
          id?: string
          nome_local?: string
          tipo?: Database["public"]["Enums"]["estoque_tipo"]
        }
        Relationships: []
      }
      manutencao_agendas_preventivas: {
        Row: {
          ativo: boolean
          contrato: string
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string
          descricao: string
          equipamentos: string | null
          frequencia: Database["public"]["Enums"]["recorrencia_frequencia"]
          id: string
          notificacao_enviada: boolean | null
          notificacao_enviada_at: string | null
          praca: string | null
          proxima_execucao: string
          razao_social: string
          supervisor_responsavel_id: string | null
          supervisor_responsavel_nome: string | null
          tecnico_responsavel: string | null
          ultima_execucao: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          contrato: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id: string
          descricao: string
          equipamentos?: string | null
          frequencia: Database["public"]["Enums"]["recorrencia_frequencia"]
          id?: string
          notificacao_enviada?: boolean | null
          notificacao_enviada_at?: string | null
          praca?: string | null
          proxima_execucao: string
          razao_social: string
          supervisor_responsavel_id?: string | null
          supervisor_responsavel_nome?: string | null
          tecnico_responsavel?: string | null
          ultima_execucao?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          contrato?: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string
          descricao?: string
          equipamentos?: string | null
          frequencia?: Database["public"]["Enums"]["recorrencia_frequencia"]
          id?: string
          notificacao_enviada?: boolean | null
          notificacao_enviada_at?: string | null
          praca?: string | null
          proxima_execucao?: string
          razao_social?: string
          supervisor_responsavel_id?: string | null
          supervisor_responsavel_nome?: string | null
          tecnico_responsavel?: string | null
          ultima_execucao?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "manutencao_agendas_preventivas_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      manutencao_chamados: {
        Row: {
          cliente_acompanhante: string | null
          contrato: string
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string | null
          data_agendada: string
          data_conclusao: string | null
          data_inicio: string | null
          data_previsao_conclusao: string | null
          descricao: string | null
          equipamentos: string | null
          historico: Json | null
          id: string
          is_auditoria: boolean | null
          laudo_fotos: string[] | null
          laudo_texto: string | null
          observacoes_conclusao: string | null
          praca: string | null
          razao_social: string
          status: Database["public"]["Enums"]["manutencao_chamado_status"]
          tecnico_executor: string | null
          tecnico_responsavel: string | null
          tipo: Database["public"]["Enums"]["manutencao_chamado_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_acompanhante?: string | null
          contrato: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string | null
          data_agendada: string
          data_conclusao?: string | null
          data_inicio?: string | null
          data_previsao_conclusao?: string | null
          descricao?: string | null
          equipamentos?: string | null
          historico?: Json | null
          id?: string
          is_auditoria?: boolean | null
          laudo_fotos?: string[] | null
          laudo_texto?: string | null
          observacoes_conclusao?: string | null
          praca?: string | null
          razao_social: string
          status?: Database["public"]["Enums"]["manutencao_chamado_status"]
          tecnico_executor?: string | null
          tecnico_responsavel?: string | null
          tipo: Database["public"]["Enums"]["manutencao_chamado_tipo"]
          updated_at?: string
        }
        Update: {
          cliente_acompanhante?: string | null
          contrato?: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string | null
          data_agendada?: string
          data_conclusao?: string | null
          data_inicio?: string | null
          data_previsao_conclusao?: string | null
          descricao?: string | null
          equipamentos?: string | null
          historico?: Json | null
          id?: string
          is_auditoria?: boolean | null
          laudo_fotos?: string[] | null
          laudo_texto?: string | null
          observacoes_conclusao?: string | null
          praca?: string | null
          razao_social?: string
          status?: Database["public"]["Enums"]["manutencao_chamado_status"]
          tecnico_executor?: string | null
          tecnico_responsavel?: string | null
          tipo?: Database["public"]["Enums"]["manutencao_chamado_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "manutencao_chamados_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      manutencao_notificacoes: {
        Row: {
          agenda_id: string | null
          chamado_id: string | null
          created_at: string
          for_role: string | null
          for_user_id: string | null
          id: string
          mensagem: string
          read: boolean | null
          tipo: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          agenda_id?: string | null
          chamado_id?: string | null
          created_at?: string
          for_role?: string | null
          for_user_id?: string | null
          id?: string
          mensagem: string
          read?: boolean | null
          tipo: string
          titulo: string
        }
        Update: {
          agenda_id?: string | null
          chamado_id?: string | null
          created_at?: string
          for_role?: string | null
          for_user_id?: string | null
          id?: string
          mensagem?: string
          read?: boolean | null
          tipo?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "manutencao_notificacoes_agenda_id_fkey"
            columns: ["agenda_id"]
            isOneToOne: false
            referencedRelation: "manutencao_agendas_preventivas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manutencao_notificacoes_chamado_id_fkey"
            columns: ["chamado_id"]
            isOneToOne: false
            referencedRelation: "manutencao_chamados"
            referencedColumns: ["id"]
          },
        ]
      }
      manutencao_pendencias: {
        Row: {
          comentario_sucesso_cliente: string | null
          comentario_sucesso_cliente_at: string | null
          comentario_sucesso_cliente_by: string | null
          contrato: string
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_id: string | null
          data_abertura: string
          data_conclusao: string | null
          data_prazo: string
          descricao: string | null
          id: string
          numero_os: string
          numero_ticket: string | null
          razao_social: string
          setor: string
          sla_dias: number
          status: Database["public"]["Enums"]["pendencia_status"]
          tipo: Database["public"]["Enums"]["pendencia_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comentario_sucesso_cliente?: string | null
          comentario_sucesso_cliente_at?: string | null
          comentario_sucesso_cliente_by?: string | null
          contrato: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string | null
          data_abertura?: string
          data_conclusao?: string | null
          data_prazo: string
          descricao?: string | null
          id?: string
          numero_os: string
          numero_ticket?: string | null
          razao_social: string
          setor: string
          sla_dias?: number
          status?: Database["public"]["Enums"]["pendencia_status"]
          tipo: Database["public"]["Enums"]["pendencia_tipo"]
          updated_at?: string
        }
        Update: {
          comentario_sucesso_cliente?: string | null
          comentario_sucesso_cliente_at?: string | null
          comentario_sucesso_cliente_by?: string | null
          contrato?: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_id?: string | null
          data_abertura?: string
          data_conclusao?: string | null
          data_prazo?: string
          descricao?: string | null
          id?: string
          numero_os?: string
          numero_ticket?: string | null
          razao_social?: string
          setor?: string
          sla_dias?: number
          status?: Database["public"]["Enums"]["pendencia_status"]
          tipo?: Database["public"]["Enums"]["pendencia_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "manutencao_pendencias_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      manutencao_pendencias_comentarios: {
        Row: {
          comentario: string
          created_at: string
          created_by: string | null
          created_by_name: string | null
          id: string
          pendencia_id: string
        }
        ComputedFields: never
        Insert: {
          comentario: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          pendencia_id: string
        }
        Update: {
          comentario?: string
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          pendencia_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "manutencao_pendencias_comentarios_pendencia_id_fkey"
            columns: ["pendencia_id"]
            isOneToOne: false
            referencedRelation: "manutencao_pendencias"
            referencedColumns: ["id"]
          },
        ]
      }
      manutencao_tecnico_documentos: {
        Row: {
          arquivo_url: string
          created_at: string
          id: string
          nome_arquivo: string
          tamanho: number | null
          tecnico_id: string
          tipo_documento: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo_url: string
          created_at?: string
          id?: string
          nome_arquivo: string
          tamanho?: number | null
          tecnico_id: string
          tipo_documento?: string | null
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          id?: string
          nome_arquivo?: string
          tamanho?: number | null
          tecnico_id?: string
          tipo_documento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manutencao_tecnico_documentos_tecnico_id_fkey"
            columns: ["tecnico_id"]
            isOneToOne: false
            referencedRelation: "manutencao_tecnicos"
            referencedColumns: ["id"]
          },
        ]
      }
      manutencao_tecnicos: {
        Row: {
          agencia: string | null
          ativo: boolean
          banco: string | null
          cargo: string | null
          cep: string | null
          cidade: string | null
          conta: string | null
          cpf_cnpj: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          ctps: string | null
          data_admissao: string | null
          data_nascimento: string | null
          email: string | null
          empresa: string[] | null
          endereco: string | null
          especialidade: string | null
          estado: string | null
          id: string
          inscricao_estadual: string | null
          inscricao_municipal: string | null
          nome: string
          nome_fantasia: string | null
          observacoes: string | null
          pis: string | null
          pix: string | null
          praca: string[] | null
          razao_social: string | null
          rg: string | null
          telefone: string | null
          telefone2: string | null
          tipo_conta: string | null
          tipo_pessoa: string
          tipo_vinculo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          cargo?: string | null
          cep?: string | null
          cidade?: string | null
          conta?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          ctps?: string | null
          data_admissao?: string | null
          data_nascimento?: string | null
          email?: string | null
          empresa?: string[] | null
          endereco?: string | null
          especialidade?: string | null
          estado?: string | null
          id?: string
          inscricao_estadual?: string | null
          inscricao_municipal?: string | null
          nome: string
          nome_fantasia?: string | null
          observacoes?: string | null
          pis?: string | null
          pix?: string | null
          praca?: string[] | null
          razao_social?: string | null
          rg?: string | null
          telefone?: string | null
          telefone2?: string | null
          tipo_conta?: string | null
          tipo_pessoa?: string
          tipo_vinculo?: string
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          cargo?: string | null
          cep?: string | null
          cidade?: string | null
          conta?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          ctps?: string | null
          data_admissao?: string | null
          data_nascimento?: string | null
          email?: string | null
          empresa?: string[] | null
          endereco?: string | null
          especialidade?: string | null
          estado?: string | null
          id?: string
          inscricao_estadual?: string | null
          inscricao_municipal?: string | null
          nome?: string
          nome_fantasia?: string | null
          observacoes?: string | null
          pis?: string | null
          pix?: string | null
          praca?: string[] | null
          razao_social?: string | null
          rg?: string | null
          telefone?: string | null
          telefone2?: string | null
          tipo_conta?: string | null
          tipo_pessoa?: string
          tipo_vinculo?: string
          updated_at?: string
        }
        Relationships: []
      }
      noc_alertas_reincidencia: {
        Row: {
          categoria: string | null
          contrato: string
          created_at: string
          customer_id: string | null
          dados_extras: Json | null
          descricao: string | null
          id: string
          notificado: boolean
          origem: string | null
          periodo_referencia: string | null
          quantidade_ocorrencias: number | null
          razao_social: string
          resolvido: boolean
          resolvido_at: string | null
          resolvido_por: string | null
          severidade: string
          tipo_alerta: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          contrato: string
          created_at?: string
          customer_id?: string | null
          dados_extras?: Json | null
          descricao?: string | null
          id?: string
          notificado?: boolean
          origem?: string | null
          periodo_referencia?: string | null
          quantidade_ocorrencias?: number | null
          razao_social: string
          resolvido?: boolean
          resolvido_at?: string | null
          resolvido_por?: string | null
          severidade?: string
          tipo_alerta?: string
          updated_at?: string
        }
        Update: {
          categoria?: string | null
          contrato?: string
          created_at?: string
          customer_id?: string | null
          dados_extras?: Json | null
          descricao?: string | null
          id?: string
          notificado?: boolean
          origem?: string | null
          periodo_referencia?: string | null
          quantidade_ocorrencias?: number | null
          razao_social?: string
          resolvido?: boolean
          resolvido_at?: string | null
          resolvido_por?: string | null
          severidade?: string
          tipo_alerta?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "noc_alertas_reincidencia_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_portfolio"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_encaminhamentos_engenharia: {
        Row: {
          created_at: string
          gatilhos_disparados: NonNullable<Json>
          id: string
          itens_alterados: Json | null
          mensalidade_total: number | null
          observacoes_engenharia: string | null
          respondido_at: string | null
          respondido_por: string | null
          respondido_por_nome: string | null
          sessao_id: string
          sla_prazo: string | null
          status: string
          taxa_conexao_total: number | null
          total_acessos: number | null
          total_cameras: number | null
          total_unidades: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gatilhos_disparados?: NonNullable<Json>
          id?: string
          itens_alterados?: Json | null
          mensalidade_total?: number | null
          observacoes_engenharia?: string | null
          respondido_at?: string | null
          respondido_por?: string | null
          respondido_por_nome?: string | null
          sessao_id: string
          sla_prazo?: string | null
          status?: string
          taxa_conexao_total?: number | null
          total_acessos?: number | null
          total_cameras?: number | null
          total_unidades?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          gatilhos_disparados?: NonNullable<Json>
          id?: string
          itens_alterados?: Json | null
          mensalidade_total?: number | null
          observacoes_engenharia?: string | null
          respondido_at?: string | null
          respondido_por?: string | null
          respondido_por_nome?: string | null
          sessao_id?: string
          sla_prazo?: string | null
          status?: string
          taxa_conexao_total?: number | null
          total_acessos?: number | null
          total_cameras?: number | null
          total_unidades?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_encaminhamentos_engenharia_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "orcamento_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_kit_itens: {
        Row: {
          created_at: string
          id: string
          kit_id: string
          produto_id: string
          quantidade: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kit_id: string
          produto_id: string
          quantidade?: number
        }
        Update: {
          created_at?: string
          id?: string
          kit_id?: string
          produto_id?: string
          quantidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_kit_itens_kit_id_fkey"
            columns: ["kit_id"]
            isOneToOne: false
            referencedRelation: "orcamento_kits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_kit_itens_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "orcamento_produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_kits: {
        Row: {
          ativo: boolean
          categoria: string
          codigo: string | null
          codigo_srv: string | null
          created_at: string
          descricao: string | null
          descricao_uso: string | null
          disponibilidade: string
          historico_alteracoes: Json | null
          id: string
          id_kit: number | null
          nome: string
          palavras_chave: string[] | null
          pontuacao: number | null
          preco_kit: number
          regras_condicionais: Json | null
          updated_at: string
          valor_instalacao: number | null
          valor_locacao: number | null
          valor_locacao_graber: number | null
          valor_minimo: number | null
          valor_minimo_locacao: number | null
          valor_venda_graber: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria: string
          codigo?: string | null
          codigo_srv?: string | null
          created_at?: string
          descricao?: string | null
          descricao_uso?: string | null
          disponibilidade?: string
          historico_alteracoes?: Json | null
          id?: string
          id_kit?: number | null
          nome: string
          palavras_chave?: string[] | null
          pontuacao?: number | null
          preco_kit?: number
          regras_condicionais?: Json | null
          updated_at?: string
          valor_instalacao?: number | null
          valor_locacao?: number | null
          valor_locacao_graber?: number | null
          valor_minimo?: number | null
          valor_minimo_locacao?: number | null
          valor_venda_graber?: number | null
        }
        Update: {
          ativo?: boolean
          categoria?: string
          codigo?: string | null
          codigo_srv?: string | null
          created_at?: string
          descricao?: string | null
          descricao_uso?: string | null
          disponibilidade?: string
          historico_alteracoes?: Json | null
          id?: string
          id_kit?: number | null
          nome?: string
          palavras_chave?: string[] | null
          pontuacao?: number | null
          preco_kit?: number
          regras_condicionais?: Json | null
          updated_at?: string
          valor_instalacao?: number | null
          valor_locacao?: number | null
          valor_locacao_graber?: number | null
          valor_minimo?: number | null
          valor_minimo_locacao?: number | null
          valor_venda_graber?: number | null
        }
        Relationships: []
      }
      orcamento_mensagens: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          sessao_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          sessao_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          sessao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_mensagens_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "orcamento_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_midias: {
        Row: {
          arquivo_url: string
          created_at: string
          descricao: string | null
          id: string
          mensagem_id: string | null
          nome_arquivo: string
          sessao_id: string
          tamanho: number | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          arquivo_url: string
          created_at?: string
          descricao?: string | null
          id?: string
          mensagem_id?: string | null
          nome_arquivo: string
          sessao_id: string
          tamanho?: number | null
          tipo: string
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          descricao?: string | null
          id?: string
          mensagem_id?: string | null
          nome_arquivo?: string
          sessao_id?: string
          tamanho?: number | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_midias_mensagem_id_fkey"
            columns: ["mensagem_id"]
            isOneToOne: false
            referencedRelation: "orcamento_mensagens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_midias_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "orcamento_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_produtos: {
        Row: {
          adicional: boolean | null
          ativo: boolean
          categoria: string
          codigo: string | null
          codigo_srv: string | null
          created_at: string
          descricao: string | null
          disponibilidade: string
          historico_alteracoes: Json | null
          id: string
          id_produto: number | null
          nome: string
          pontuacao: number | null
          preco_unitario: number
          qtd_max: number | null
          subgrupo: string | null
          unidade: string
          updated_at: string
          updated_by: string | null
          updated_by_name: string | null
          valor_instalacao: number | null
          valor_locacao: number | null
          valor_locacao_graber: number | null
          valor_minimo: number | null
          valor_minimo_locacao: number | null
          valor_venda_graber: number | null
        }
        ComputedFields: never
        Insert: {
          adicional?: boolean | null
          ativo?: boolean
          categoria: string
          codigo?: string | null
          codigo_srv?: string | null
          created_at?: string
          descricao?: string | null
          disponibilidade?: string
          historico_alteracoes?: Json | null
          id?: string
          id_produto?: number | null
          nome: string
          pontuacao?: number | null
          preco_unitario?: number
          qtd_max?: number | null
          subgrupo?: string | null
          unidade?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
          valor_instalacao?: number | null
          valor_locacao?: number | null
          valor_locacao_graber?: number | null
          valor_minimo?: number | null
          valor_minimo_locacao?: number | null
          valor_venda_graber?: number | null
        }
        Update: {
          adicional?: boolean | null
          ativo?: boolean
          categoria?: string
          codigo?: string | null
          codigo_srv?: string | null
          created_at?: string
          descricao?: string | null
          disponibilidade?: string
          historico_alteracoes?: Json | null
          id?: string
          id_produto?: number | null
          nome?: string
          pontuacao?: number | null
          preco_unitario?: number
          qtd_max?: number | null
          subgrupo?: string | null
          unidade?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
          valor_instalacao?: number | null
          valor_locacao?: number | null
          valor_locacao_graber?: number | null
          valor_minimo?: number | null
          valor_minimo_locacao?: number | null
          valor_venda_graber?: number | null
        }
        Relationships: []
      }
      orcamento_proposta_feedbacks: {
        Row: {
          acertos: string | null
          created_at: string
          created_by: string
          created_by_name: string
          erros: string | null
          id: string
          nota_precisao: number | null
          proposta_adequada: string
          sessao_id: string
          sugestoes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acertos?: string | null
          created_at?: string
          created_by: string
          created_by_name: string
          erros?: string | null
          id?: string
          nota_precisao?: number | null
          proposta_adequada: string
          sessao_id: string
          sugestoes?: string | null
          updated_at?: string
        }
        Update: {
          acertos?: string | null
          created_at?: string
          created_by?: string
          created_by_name?: string
          erros?: string | null
          id?: string
          nota_precisao?: number | null
          proposta_adequada?: string
          sessao_id?: string
          sugestoes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_proposta_feedbacks_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "orcamento_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_regras_engenharia: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          historico_alteracoes: Json | null
          id: string
          keywords: string[] | null
          nome: string
          tipo_regra: string
          updated_at: string
          valor_limite: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          historico_alteracoes?: Json | null
          id?: string
          keywords?: string[] | null
          nome: string
          tipo_regra: string
          updated_at?: string
          valor_limite?: number | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          historico_alteracoes?: Json | null
          id?: string
          keywords?: string[] | null
          nome?: string
          tipo_regra?: string
          updated_at?: string
          valor_limite?: number | null
        }
        Relationships: []
      }
      orcamento_regras_precificacao: {
        Row: {
          base_campo: string
          campo: string
          created_at: string
          descricao: string | null
          id: string
          percentual: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_campo?: string
          campo: string
          created_at?: string
          descricao?: string | null
          id?: string
          percentual: number
          updated_at?: string
        }
        Update: {
          base_campo?: string
          campo?: string
          created_at?: string
          descricao?: string | null
          id?: string
          percentual?: number
          updated_at?: string
        }
        Relationships: []
      }
      orcamento_sessoes: {
        Row: {
          created_at: string
          created_by: string
          created_by_name: string | null
          email_cliente: string | null
          encaminhado_engenharia: boolean | null
          endereco_condominio: string | null
          filial: string | null
          id: string
          nome_cliente: string
          proposta_gerada: string | null
          proposta_gerada_at: string | null
          status: string
          telefone_cliente: string | null
          token: string
          updated_at: string
          vendedor_id: string | null
          vendedor_nome: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          created_by_name?: string | null
          email_cliente?: string | null
          encaminhado_engenharia?: boolean | null
          endereco_condominio?: string | null
          filial?: string | null
          id?: string
          nome_cliente: string
          proposta_gerada?: string | null
          proposta_gerada_at?: string | null
          status?: string
          telefone_cliente?: string | null
          token?: string
          updated_at?: string
          vendedor_id?: string | null
          vendedor_nome?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          email_cliente?: string | null
          encaminhado_engenharia?: boolean | null
          endereco_condominio?: string | null
          filial?: string | null
          id?: string
          nome_cliente?: string
          proposta_gerada?: string | null
          proposta_gerada_at?: string | null
          status?: string
          telefone_cliente?: string | null
          token?: string
          updated_at?: string
          vendedor_id?: string | null
          vendedor_nome?: string | null
        }
        Relationships: []
      }
      orcamento_treinamento_docs: {
        Row: {
          ativo: boolean
          categoria: string
          conteudo: string
          created_at: string
          historico_alteracoes: Json | null
          id: string
          ordem: number
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria?: string
          conteudo?: string
          created_at?: string
          historico_alteracoes?: Json | null
          id?: string
          ordem?: number
          titulo: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          categoria?: string
          conteudo?: string
          created_at?: string
          historico_alteracoes?: Json | null
          id?: string
          ordem?: number
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      ppe_customers: {
        Row: {
          alarme_codigo: string | null
          app: string | null
          cameras: number
          contato_nome: string | null
          contato_telefone: string | null
          contrato: string
          created_at: string
          data_ativacao: string | null
          data_termino: string | null
          endereco: string | null
          filial: string | null
          id: string
          legacy_customer_id: string | null
          mensalidade: number | null
          noc: string | null
          observacoes: string | null
          project_id: string | null
          razao_social: string
          sistema: string | null
          taxa_ativacao: number | null
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alarme_codigo?: string | null
          app?: string | null
          cameras?: number
          contato_nome?: string | null
          contato_telefone?: string | null
          contrato: string
          created_at?: string
          data_ativacao?: string | null
          data_termino?: string | null
          endereco?: string | null
          filial?: string | null
          id?: string
          legacy_customer_id?: string | null
          mensalidade?: number | null
          noc?: string | null
          observacoes?: string | null
          project_id?: string | null
          razao_social: string
          sistema?: string | null
          taxa_ativacao?: number | null
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          alarme_codigo?: string | null
          app?: string | null
          cameras?: number
          contato_nome?: string | null
          contato_telefone?: string | null
          contrato?: string
          created_at?: string
          data_ativacao?: string | null
          data_termino?: string | null
          endereco?: string | null
          filial?: string | null
          id?: string
          legacy_customer_id?: string | null
          mensalidade?: number | null
          noc?: string | null
          observacoes?: string | null
          project_id?: string | null
          razao_social?: string
          sistema?: string | null
          taxa_ativacao?: number | null
          tipo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ppe_customers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      prestador_documentos: {
        Row: {
          arquivo_url: string
          created_at: string
          created_by: string | null
          id: string
          nome_arquivo: string
          prestador_id: string
          tamanho: number | null
          tipo_documento: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo_url: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome_arquivo: string
          prestador_id: string
          tamanho?: number | null
          tipo_documento?: string | null
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome_arquivo?: string
          prestador_id?: string
          tamanho?: number | null
          tipo_documento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prestador_documentos_prestador_id_fkey"
            columns: ["prestador_id"]
            isOneToOne: false
            referencedRelation: "prestadores"
            referencedColumns: ["id"]
          },
        ]
      }
      prestadores: {
        Row: {
          agencia: string | null
          ativo: boolean
          banco: string | null
          cep: string | null
          cidade: string | null
          conta: string | null
          cpf_cnpj: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          data_nascimento: string | null
          email: string | null
          empresa: string[] | null
          endereco: string | null
          especialidade: string | null
          estado: string | null
          id: string
          inscricao_estadual: string | null
          inscricao_municipal: string | null
          nome: string
          nome_fantasia: string | null
          observacoes: string | null
          pix: string | null
          praca: string[] | null
          produtos_homologados: string[] | null
          razao_social: string | null
          rg: string | null
          telefone: string | null
          telefone2: string | null
          tipo_conta: string | null
          tipo_pessoa: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          cep?: string | null
          cidade?: string | null
          conta?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          data_nascimento?: string | null
          email?: string | null
          empresa?: string[] | null
          endereco?: string | null
          especialidade?: string | null
          estado?: string | null
          id?: string
          inscricao_estadual?: string | null
          inscricao_municipal?: string | null
          nome: string
          nome_fantasia?: string | null
          observacoes?: string | null
          pix?: string | null
          praca?: string[] | null
          produtos_homologados?: string[] | null
          razao_social?: string | null
          rg?: string | null
          telefone?: string | null
          telefone2?: string | null
          tipo_conta?: string | null
          tipo_pessoa?: string
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          cep?: string | null
          cidade?: string | null
          conta?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          data_nascimento?: string | null
          email?: string | null
          empresa?: string[] | null
          endereco?: string | null
          especialidade?: string | null
          estado?: string | null
          id?: string
          inscricao_estadual?: string | null
          inscricao_municipal?: string | null
          nome?: string
          nome_fantasia?: string | null
          observacoes?: string | null
          pix?: string | null
          praca?: string[] | null
          produtos_homologados?: string[] | null
          razao_social?: string | null
          rg?: string | null
          telefone?: string | null
          telefone2?: string | null
          tipo_conta?: string | null
          tipo_pessoa?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          filiais: string[] | null
          filial: string | null
          foto: string | null
          id: string
          must_change_password: boolean
          nome: string
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          filiais?: string[] | null
          filial?: string | null
          foto?: string | null
          id: string
          must_change_password?: boolean
          nome: string
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          filiais?: string[] | null
          filial?: string | null
          foto?: string | null
          id?: string
          must_change_password?: boolean
          nome?: string
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      project_ai_summaries: {
        Row: {
          created_at: string
          eng_feedback_at: string | null
          eng_feedback_by: string | null
          eng_feedback_by_name: string | null
          eng_nota_precisao: number | null
          eng_pontos_ajuste: string | null
          eng_resumo_adequado: boolean | null
          id: string
          impl_divergencias: string | null
          impl_feedback_at: string | null
          impl_feedback_by: string | null
          impl_feedback_by_name: string | null
          impl_nota_precisao: number | null
          impl_projeto_bateu_realidade: boolean | null
          impl_sugestoes_melhoria: string | null
          project_id: string
          resumo_gerado: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          eng_feedback_at?: string | null
          eng_feedback_by?: string | null
          eng_feedback_by_name?: string | null
          eng_nota_precisao?: number | null
          eng_pontos_ajuste?: string | null
          eng_resumo_adequado?: boolean | null
          id?: string
          impl_divergencias?: string | null
          impl_feedback_at?: string | null
          impl_feedback_by?: string | null
          impl_feedback_by_name?: string | null
          impl_nota_precisao?: number | null
          impl_projeto_bateu_realidade?: boolean | null
          impl_sugestoes_melhoria?: string | null
          project_id: string
          resumo_gerado: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          eng_feedback_at?: string | null
          eng_feedback_by?: string | null
          eng_feedback_by_name?: string | null
          eng_nota_precisao?: number | null
          eng_pontos_ajuste?: string | null
          eng_resumo_adequado?: boolean | null
          id?: string
          impl_divergencias?: string | null
          impl_feedback_at?: string | null
          impl_feedback_by?: string | null
          impl_feedback_by_name?: string | null
          impl_nota_precisao?: number | null
          impl_projeto_bateu_realidade?: boolean | null
          impl_sugestoes_melhoria?: string | null
          project_id?: string
          resumo_gerado?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_ai_summaries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_attachments: {
        Row: {
          arquivo_url: string
          created_at: string
          id: string
          nome_arquivo: string
          project_id: string
          tipo: Database["public"]["Enums"]["attachment_type"]
        }
        ComputedFields: never
        Insert: {
          arquivo_url: string
          created_at?: string
          id?: string
          nome_arquivo: string
          project_id: string
          tipo: Database["public"]["Enums"]["attachment_type"]
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          id?: string
          nome_arquivo?: string
          project_id?: string
          tipo?: Database["public"]["Enums"]["attachment_type"]
        }
        Relationships: [
          {
            foreignKeyName: "project_attachments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_comments: {
        Row: {
          created_at: string
          id: string
          is_internal: boolean
          project_id: string
          texto: string
          user_id: string
          user_name: string
          user_role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_internal?: boolean
          project_id: string
          texto: string
          user_id: string
          user_name: string
          user_role: string
        }
        Update: {
          created_at?: string
          id?: string
          is_internal?: boolean
          project_id?: string
          texto?: string
          user_id?: string
          user_name?: string
          user_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_notifications: {
        Row: {
          created_at: string
          for_role: string | null
          for_user_id: string | null
          id: string
          message: string
          project_id: string
          read: boolean
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          for_role?: string | null
          for_user_id?: string | null
          id?: string
          message: string
          project_id: string
          read?: boolean
          title: string
          type: string
        }
        Update: {
          created_at?: string
          for_role?: string | null
          for_user_id?: string | null
          id?: string
          message?: string
          project_id?: string
          read?: boolean
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_notifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_status_history: {
        Row: {
          changed_by_user_id: string
          changed_by_user_name: string
          created_at: string
          from_status: Database["public"]["Enums"]["project_status"] | null
          id: string
          project_id: string
          reason: string | null
          to_status: Database["public"]["Enums"]["project_status"]
        }
        ComputedFields: never
        Insert: {
          changed_by_user_id: string
          changed_by_user_name: string
          created_at?: string
          from_status?: Database["public"]["Enums"]["project_status"] | null
          id?: string
          project_id: string
          reason?: string | null
          to_status: Database["public"]["Enums"]["project_status"]
        }
        Update: {
          changed_by_user_id?: string
          changed_by_user_name?: string
          created_at?: string
          from_status?: Database["public"]["Enums"]["project_status"] | null
          id?: string
          project_id?: string
          reason?: string | null
          to_status?: Database["public"]["Enums"]["project_status"]
        }
        Relationships: [
          {
            foreignKeyName: "project_status_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          cliente_cidade: string | null
          cliente_condominio_nome: string
          cliente_estado: string | null
          created_at: string
          created_by_user_id: string
          dados_originais_pre_reenvio: Json | null
          data_assembleia: string | null
          email_padrao_gerado: string | null
          endereco_condominio: string | null
          engineering_completed_at: string | null
          engineering_production_at: string | null
          engineering_received_at: string | null
          engineering_status:
            | Database["public"]["Enums"]["engineering_status"]
            | null
          id: string
          implantacao_assigned_to: string | null
          implantacao_completed_at: string | null
          implantacao_started_at: string | null
          implantacao_status:
            | Database["public"]["Enums"]["implantacao_status"]
            | null
          laudo_projeto: string | null
          numero_projeto: number
          numero_unidades: number | null
          observacoes: string | null
          pendencia_status: string | null
          pendencia_status_at: string | null
          pendencia_status_by: string | null
          prazo_entrega_projeto: string | null
          sale_status: Database["public"]["Enums"]["sale_status"]
          status: Database["public"]["Enums"]["project_status"]
          tipo_implantacao: string
          tipo_obra: string
          updated_at: string
          vendedor_email: string
          vendedor_nome: string
        }
        ComputedFields: never
        Insert: {
          cliente_cidade?: string | null
          cliente_condominio_nome: string
          cliente_estado?: string | null
          created_at?: string
          created_by_user_id: string
          dados_originais_pre_reenvio?: Json | null
          data_assembleia?: string | null
          email_padrao_gerado?: string | null
          endereco_condominio?: string | null
          engineering_completed_at?: string | null
          engineering_production_at?: string | null
          engineering_received_at?: string | null
          engineering_status?:
            | Database["public"]["Enums"]["engineering_status"]
            | null
          id?: string
          implantacao_assigned_to?: string | null
          implantacao_completed_at?: string | null
          implantacao_started_at?: string | null
          implantacao_status?:
            | Database["public"]["Enums"]["implantacao_status"]
            | null
          laudo_projeto?: string | null
          numero_projeto?: number
          numero_unidades?: number | null
          observacoes?: string | null
          pendencia_status?: string | null
          pendencia_status_at?: string | null
          pendencia_status_by?: string | null
          prazo_entrega_projeto?: string | null
          sale_status?: Database["public"]["Enums"]["sale_status"]
          status?: Database["public"]["Enums"]["project_status"]
          tipo_implantacao?: string
          tipo_obra?: string
          updated_at?: string
          vendedor_email: string
          vendedor_nome: string
        }
        Update: {
          cliente_cidade?: string | null
          cliente_condominio_nome?: string
          cliente_estado?: string | null
          created_at?: string
          created_by_user_id?: string
          dados_originais_pre_reenvio?: Json | null
          data_assembleia?: string | null
          email_padrao_gerado?: string | null
          endereco_condominio?: string | null
          engineering_completed_at?: string | null
          engineering_production_at?: string | null
          engineering_received_at?: string | null
          engineering_status?:
            | Database["public"]["Enums"]["engineering_status"]
            | null
          id?: string
          implantacao_assigned_to?: string | null
          implantacao_completed_at?: string | null
          implantacao_started_at?: string | null
          implantacao_status?:
            | Database["public"]["Enums"]["implantacao_status"]
            | null
          laudo_projeto?: string | null
          numero_projeto?: number
          numero_unidades?: number | null
          observacoes?: string | null
          pendencia_status?: string | null
          pendencia_status_at?: string | null
          pendencia_status_by?: string | null
          prazo_entrega_projeto?: string | null
          sale_status?: Database["public"]["Enums"]["sale_status"]
          status?: Database["public"]["Enums"]["project_status"]
          tipo_implantacao?: string
          tipo_obra?: string
          updated_at?: string
          vendedor_email?: string
          vendedor_nome?: string
        }
        Relationships: []
      }
      rede_equipamento_tipos: {
        Row: {
          created_at: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      role_menu_permissions: {
        Row: {
          access_level: Database["public"]["Enums"]["access_level"]
          created_at: string
          id: string
          menu_key: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_level?: Database["public"]["Enums"]["access_level"]
          created_at?: string
          id?: string
          menu_key: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          access_level?: Database["public"]["Enums"]["access_level"]
          created_at?: string
          id?: string
          menu_key?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      sale_form_attachments: {
        Row: {
          arquivo_url: string
          created_at: string
          created_by: string | null
          id: string
          nome_arquivo: string
          project_id: string
          secao: string
          tamanho: number | null
          tipo_arquivo: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo_url: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome_arquivo: string
          project_id: string
          secao: string
          tamanho?: number | null
          tipo_arquivo?: string | null
        }
        Update: {
          arquivo_url?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome_arquivo?: string
          project_id?: string
          secao?: string
          tamanho?: number | null
          tipo_arquivo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_form_attachments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_forms: {
        Row: {
          acesso_local_central_portaria: string | null
          acessos_tem_camera_int_ext: boolean | null
          alarme_tipo: string | null
          cabo_metros_qdg_ate_central: number | null
          cancela_aproveitada_detalhes: string | null
          cancela_autenticacao: string | null
          cancela_qtd_duplo_sentido: number | null
          cancela_qtd_sentido_unico: number | null
          catraca_aproveitada_detalhes: string | null
          catraca_autenticacao: string | null
          catraca_qtd_duplo_sentido: number | null
          catraca_qtd_sentido_unico: number | null
          cerca_central_alarme_tipo: string | null
          cerca_local_central_choque: string | null
          cerca_metragem_linear_total: number | null
          cerca_qtd_cabo_centenax: number | null
          cerca_qtd_fios: number | null
          cftv_novo_qtd_dvr_16ch: number | null
          cftv_novo_qtd_dvr_4ch: number | null
          cftv_novo_qtd_dvr_8ch: number | null
          cftv_novo_qtd_total_cameras: number | null
          checklist_implantacao: Json | null
          created_at: string
          filial: string | null
          id: string
          internet_exclusiva: string | null
          iva_central_alarme_tipo: string | null
          iva_qtd_cabo_blindado: string | null
          iva_qtd_novos: number | null
          iva_qtd_pares_existentes: number | null
          local_central_interfonia_descricao: string | null
          marca_modelo_dvr_aproveitado: string | null
          metodo_acionamento_portoes: string | null
          modificacoes_projeto_final: string | null
          nome_condominio: string | null
          obs_central_portaria_qdg: string | null
          obs_gerais: string | null
          obs_portas: string | null
          possui_cancela: boolean | null
          possui_catraca: boolean | null
          possui_totem: boolean | null
          produto: string | null
          project_id: string
          qtd_apartamentos: number | null
          qtd_blocos: number | null
          qtd_cameras_aproveitadas: number | null
          qtd_cameras_elevador: number | null
          qtd_dvrs_aproveitados: number | null
          qtd_portas_bloco: number | null
          qtd_portas_pedestre: number | null
          qtd_portoes_basculantes: number | null
          qtd_portoes_deslizantes: number | null
          qtd_portoes_pivotantes: number | null
          qtd_saida_autenticada: number | null
          resumo_tecnico_noc: string | null
          totem_qtd_duplo: number | null
          totem_qtd_simples: number | null
          transbordo_para_apartamentos: string | null
          updated_at: string
          vendedor_email: string | null
          vendedor_nome: string | null
        }
        ComputedFields: never
        Insert: {
          acesso_local_central_portaria?: string | null
          acessos_tem_camera_int_ext?: boolean | null
          alarme_tipo?: string | null
          cabo_metros_qdg_ate_central?: number | null
          cancela_aproveitada_detalhes?: string | null
          cancela_autenticacao?: string | null
          cancela_qtd_duplo_sentido?: number | null
          cancela_qtd_sentido_unico?: number | null
          catraca_aproveitada_detalhes?: string | null
          catraca_autenticacao?: string | null
          catraca_qtd_duplo_sentido?: number | null
          catraca_qtd_sentido_unico?: number | null
          cerca_central_alarme_tipo?: string | null
          cerca_local_central_choque?: string | null
          cerca_metragem_linear_total?: number | null
          cerca_qtd_cabo_centenax?: number | null
          cerca_qtd_fios?: number | null
          cftv_novo_qtd_dvr_16ch?: number | null
          cftv_novo_qtd_dvr_4ch?: number | null
          cftv_novo_qtd_dvr_8ch?: number | null
          cftv_novo_qtd_total_cameras?: number | null
          checklist_implantacao?: Json | null
          created_at?: string
          filial?: string | null
          id?: string
          internet_exclusiva?: string | null
          iva_central_alarme_tipo?: string | null
          iva_qtd_cabo_blindado?: string | null
          iva_qtd_novos?: number | null
          iva_qtd_pares_existentes?: number | null
          local_central_interfonia_descricao?: string | null
          marca_modelo_dvr_aproveitado?: string | null
          metodo_acionamento_portoes?: string | null
          modificacoes_projeto_final?: string | null
          nome_condominio?: string | null
          obs_central_portaria_qdg?: string | null
          obs_gerais?: string | null
          obs_portas?: string | null
          possui_cancela?: boolean | null
          possui_catraca?: boolean | null
          possui_totem?: boolean | null
          produto?: string | null
          project_id: string
          qtd_apartamentos?: number | null
          qtd_blocos?: number | null
          qtd_cameras_aproveitadas?: number | null
          qtd_cameras_elevador?: number | null
          qtd_dvrs_aproveitados?: number | null
          qtd_portas_bloco?: number | null
          qtd_portas_pedestre?: number | null
          qtd_portoes_basculantes?: number | null
          qtd_portoes_deslizantes?: number | null
          qtd_portoes_pivotantes?: number | null
          qtd_saida_autenticada?: number | null
          resumo_tecnico_noc?: string | null
          totem_qtd_duplo?: number | null
          totem_qtd_simples?: number | null
          transbordo_para_apartamentos?: string | null
          updated_at?: string
          vendedor_email?: string | null
          vendedor_nome?: string | null
        }
        Update: {
          acesso_local_central_portaria?: string | null
          acessos_tem_camera_int_ext?: boolean | null
          alarme_tipo?: string | null
          cabo_metros_qdg_ate_central?: number | null
          cancela_aproveitada_detalhes?: string | null
          cancela_autenticacao?: string | null
          cancela_qtd_duplo_sentido?: number | null
          cancela_qtd_sentido_unico?: number | null
          catraca_aproveitada_detalhes?: string | null
          catraca_autenticacao?: string | null
          catraca_qtd_duplo_sentido?: number | null
          catraca_qtd_sentido_unico?: number | null
          cerca_central_alarme_tipo?: string | null
          cerca_local_central_choque?: string | null
          cerca_metragem_linear_total?: number | null
          cerca_qtd_cabo_centenax?: number | null
          cerca_qtd_fios?: number | null
          cftv_novo_qtd_dvr_16ch?: number | null
          cftv_novo_qtd_dvr_4ch?: number | null
          cftv_novo_qtd_dvr_8ch?: number | null
          cftv_novo_qtd_total_cameras?: number | null
          checklist_implantacao?: Json | null
          created_at?: string
          filial?: string | null
          id?: string
          internet_exclusiva?: string | null
          iva_central_alarme_tipo?: string | null
          iva_qtd_cabo_blindado?: string | null
          iva_qtd_novos?: number | null
          iva_qtd_pares_existentes?: number | null
          local_central_interfonia_descricao?: string | null
          marca_modelo_dvr_aproveitado?: string | null
          metodo_acionamento_portoes?: string | null
          modificacoes_projeto_final?: string | null
          nome_condominio?: string | null
          obs_central_portaria_qdg?: string | null
          obs_gerais?: string | null
          obs_portas?: string | null
          possui_cancela?: boolean | null
          possui_catraca?: boolean | null
          possui_totem?: boolean | null
          produto?: string | null
          project_id?: string
          qtd_apartamentos?: number | null
          qtd_blocos?: number | null
          qtd_cameras_aproveitadas?: number | null
          qtd_cameras_elevador?: number | null
          qtd_dvrs_aproveitados?: number | null
          qtd_portas_bloco?: number | null
          qtd_portas_pedestre?: number | null
          qtd_portoes_basculantes?: number | null
          qtd_portoes_deslizantes?: number | null
          qtd_portoes_pivotantes?: number | null
          qtd_saida_autenticada?: number | null
          resumo_tecnico_noc?: string | null
          totem_qtd_duplo?: number | null
          totem_qtd_simples?: number | null
          transbordo_para_apartamentos?: string | null
          updated_at?: string
          vendedor_email?: string | null
          vendedor_nome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_forms_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_validations: {
        Row: {
          alteracoes: string | null
          created_at: string
          engenharia_observacoes: string | null
          id: string
          justificativa_alteracoes: string | null
          mesmo_projeto: boolean
          project_id: string
          proposta_fechada_nome: string | null
          proposta_fechada_url: string | null
          submitted_at: string
          submitted_by: string | null
          submitted_by_name: string | null
          updated_at: string
          validated_at: string | null
          validated_by: string | null
          validated_by_name: string | null
          validation_status: string
        }
        ComputedFields: never
        Insert: {
          alteracoes?: string | null
          created_at?: string
          engenharia_observacoes?: string | null
          id?: string
          justificativa_alteracoes?: string | null
          mesmo_projeto: boolean
          project_id: string
          proposta_fechada_nome?: string | null
          proposta_fechada_url?: string | null
          submitted_at?: string
          submitted_by?: string | null
          submitted_by_name?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          validated_by_name?: string | null
          validation_status?: string
        }
        Update: {
          alteracoes?: string | null
          created_at?: string
          engenharia_observacoes?: string | null
          id?: string
          justificativa_alteracoes?: string | null
          mesmo_projeto?: boolean
          project_id?: string
          proposta_fechada_nome?: string | null
          proposta_fechada_url?: string | null
          submitted_at?: string
          submitted_by?: string | null
          submitted_by_name?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          validated_by_name?: string | null
          validation_status?: string
        }
        Relationships: []
      }
      tap_forms: {
        Row: {
          alarme_descricao: string | null
          cftv_dvr_descricao: string | null
          cftv_elevador_possui: string | null
          controle_acessos_pedestre_descricao: string | null
          controle_acessos_veiculo_descricao: string | null
          email_origem_texto: string | null
          id: string
          info_adicionais: string | null
          info_cronograma: string | null
          info_custo: string | null
          interfonia: boolean | null
          interfonia_alternativa: string | null
          interfonia_descricao: string | null
          interfonia_tipo: string | null
          marcacao_croqui_confirmada: boolean | null
          marcacao_croqui_itens: string[] | null
          modalidade_portaria: string | null
          numero_blocos: number | null
          numero_unidades: number | null
          observacao_nao_assumir_cameras: boolean | null
          portaria_virtual_atendimento_app: string | null
          project_id: string
          solicitacao_origem: string | null
        }
        ComputedFields: never
        Insert: {
          alarme_descricao?: string | null
          cftv_dvr_descricao?: string | null
          cftv_elevador_possui?: string | null
          controle_acessos_pedestre_descricao?: string | null
          controle_acessos_veiculo_descricao?: string | null
          email_origem_texto?: string | null
          id?: string
          info_adicionais?: string | null
          info_cronograma?: string | null
          info_custo?: string | null
          interfonia?: boolean | null
          interfonia_alternativa?: string | null
          interfonia_descricao?: string | null
          interfonia_tipo?: string | null
          marcacao_croqui_confirmada?: boolean | null
          marcacao_croqui_itens?: string[] | null
          modalidade_portaria?: string | null
          numero_blocos?: number | null
          numero_unidades?: number | null
          observacao_nao_assumir_cameras?: boolean | null
          portaria_virtual_atendimento_app?: string | null
          project_id: string
          solicitacao_origem?: string | null
        }
        Update: {
          alarme_descricao?: string | null
          cftv_dvr_descricao?: string | null
          cftv_elevador_possui?: string | null
          controle_acessos_pedestre_descricao?: string | null
          controle_acessos_veiculo_descricao?: string | null
          email_origem_texto?: string | null
          id?: string
          info_adicionais?: string | null
          info_cronograma?: string | null
          info_custo?: string | null
          interfonia?: boolean | null
          interfonia_alternativa?: string | null
          interfonia_descricao?: string | null
          interfonia_tipo?: string | null
          marcacao_croqui_confirmada?: boolean | null
          marcacao_croqui_itens?: string[] | null
          modalidade_portaria?: string | null
          numero_blocos?: number | null
          numero_unidades?: number | null
          observacao_nao_assumir_cameras?: boolean | null
          portaria_virtual_atendimento_app?: string | null
          project_id?: string
          solicitacao_origem?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tap_forms_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tecnico_certificacoes: {
        Row: {
          created_at: string
          data_homologacao: string | null
          homologado: boolean
          id: string
          modulo: number
          nome_modulo: string
          observacoes: string | null
          tecnico_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_homologacao?: string | null
          homologado?: boolean
          id?: string
          modulo: number
          nome_modulo: string
          observacoes?: string | null
          tecnico_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_homologacao?: string | null
          homologado?: boolean
          id?: string
          modulo?: number
          nome_modulo?: string
          observacoes?: string | null
          tecnico_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tecnico_certificacoes_tecnico_id_fkey"
            columns: ["tecnico_id"]
            isOneToOne: false
            referencedRelation: "manutencao_tecnicos"
            referencedColumns: ["id"]
          },
        ]
      }
      user_data_scopes: {
        Row: {
          created_at: string
          id: string
          scope_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          scope_key: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          scope_key?: string
          user_id?: string
        }
        Relationships: []
      }
      user_menu_overrides: {
        Row: {
          access_level: Database["public"]["Enums"]["access_level"]
          created_at: string
          id: string
          menu_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_level?: Database["public"]["Enums"]["access_level"]
          created_at?: string
          id?: string
          menu_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_level?: Database["public"]["Enums"]["access_level"]
          created_at?: string
          id?: string
          menu_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      profiles_summary: {
        Row: {
          filiais: string[] | null
          filial: string | null
          foto: string | null
          id: string | null
          nome: string | null
        }
        ComputedFields: never
        Insert: {
          filiais?: string[] | null
          filial?: string | null
          foto?: string | null
          id?: string | null
          nome?: string | null
        }
        Update: {
          filiais?: string[] | null
          filial?: string | null
          foto?: string | null
          id?: string | null
          nome?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      abrir_chamados_renovacao_automatica: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      can_gerente_view_project: {
        Args: { project_user_id: string }
        Returns: boolean
      }
      can_gerente_view_sale_form: {
        Args: { sf_filial: string; sf_project_id: string }
        Returns: boolean
      }
      can_view_project: { Args: { _project_id: string }; Returns: boolean }
      clientes_em_implantacao: {
        Args: { _is_ppe?: boolean }
        Returns: {
          em_implantacao: number
          obras_abertas: number
        }[]
      }
      get_user_filiais: { Args: { _user_id: string }; Returns: string[] }
      get_user_filial: { Args: { _user_id: string }; Returns: string }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_data_scope: {
        Args: { _scope_key: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      iniciar_eap_cliente: {
        Args: { _customer_id: string; _ppe?: boolean }
        Returns: string
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      recalcular_kit_precos_empresa: {
        Args: { _kit_id: string }
        Returns: undefined
      }
      sync_estoque_alertas: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      access_level: "completo" | "visualizacao" | "nenhum"
      administrador_tipo:
        | "sindico_profissional"
        | "sindico_organico"
        | "subsindico"
        | "conselheiro"
        | "zelador"
        | "administradora"
      app_role:
        | "admin"
        | "vendedor"
        | "projetos"
        | "gerente_comercial"
        | "implantacao"
        | "administrativo"
        | "sucesso_cliente"
        | "supervisor_operacoes"
      attachment_type:
        | "CROQUI"
        | "PLANTA_BAIXA"
        | "CONTRATO"
        | "FOTOS_LOCAL"
        | "ORCAMENTO"
        | "DOCUMENTOS_COMPLEMENTARES"
        | "OUTRO"
        | "PLANTA_CROQUI_DEVOLUCAO"
        | "LISTA_EQUIPAMENTOS"
        | "LISTA_ATIVIDADES"
      engineering_status:
        | "EM_RECEBIMENTO"
        | "EM_PRODUCAO"
        | "CONCLUIDO"
        | "RETORNAR"
      estoque_tipo: "INSTALACAO" | "MANUTENCAO" | "URGENCIA"
      implantacao_status: "A_EXECUTAR" | "EM_EXECUCAO" | "CONCLUIDO_IMPLANTACAO"
      manutencao_chamado_status:
        | "AGENDADO"
        | "EM_ANDAMENTO"
        | "CONCLUIDO"
        | "CANCELADO"
        | "REAGENDADO"
      manutencao_chamado_tipo: "PREVENTIVO" | "ELETIVO" | "CORRETIVO"
      pendencia_status: "ABERTO" | "EM_ANDAMENTO" | "CONCLUIDO" | "CANCELADO"
      pendencia_tipo:
        | "CLIENTE_OBRA"
        | "CLIENTE_AGENDA"
        | "CLIENTE_LIMPEZA_VEGETACAO"
        | "CLIENTE_CONTRATACAO_SERVICOS"
        | "DEPT_COMPRAS"
        | "DEPT_CADASTRO"
        | "DEPT_ALMOXARIFADO"
        | "DEPT_FATURAMENTO"
        | "DEPT_CONTAS_RECEBER"
        | "DEPT_FISCAL"
        | "DEPT_IMPLANTACAO"
        | "DEPT_INSTALACAO"
        | "CLIENTE_INSTALACAO"
      project_status:
        | "RASCUNHO"
        | "ENVIADO"
        | "EM_ANALISE"
        | "PENDENTE_INFO"
        | "APROVADO_PROJETO"
        | "RECUSADO"
        | "CANCELADO"
      recorrencia_frequencia:
        | "SEMANAL"
        | "QUINZENAL"
        | "MENSAL"
        | "BIMESTRAL"
        | "TRIMESTRAL"
        | "QUADRIMESTRAL"
        | "SEMESTRAL"
        | "ANUAL"
      sale_status: "NAO_INICIADO" | "EM_ANDAMENTO" | "CONCLUIDO"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      access_level: ["completo", "visualizacao", "nenhum"],
      administrador_tipo: [
        "sindico_profissional",
        "sindico_organico",
        "subsindico",
        "conselheiro",
        "zelador",
        "administradora",
      ],
      app_role: [
        "admin",
        "vendedor",
        "projetos",
        "gerente_comercial",
        "implantacao",
        "administrativo",
        "sucesso_cliente",
        "supervisor_operacoes",
      ],
      attachment_type: [
        "CROQUI",
        "PLANTA_BAIXA",
        "CONTRATO",
        "FOTOS_LOCAL",
        "ORCAMENTO",
        "DOCUMENTOS_COMPLEMENTARES",
        "OUTRO",
        "PLANTA_CROQUI_DEVOLUCAO",
        "LISTA_EQUIPAMENTOS",
        "LISTA_ATIVIDADES",
      ],
      engineering_status: [
        "EM_RECEBIMENTO",
        "EM_PRODUCAO",
        "CONCLUIDO",
        "RETORNAR",
      ],
      estoque_tipo: ["INSTALACAO", "MANUTENCAO", "URGENCIA"],
      implantacao_status: [
        "A_EXECUTAR",
        "EM_EXECUCAO",
        "CONCLUIDO_IMPLANTACAO",
      ],
      manutencao_chamado_status: [
        "AGENDADO",
        "EM_ANDAMENTO",
        "CONCLUIDO",
        "CANCELADO",
        "REAGENDADO",
      ],
      manutencao_chamado_tipo: ["PREVENTIVO", "ELETIVO", "CORRETIVO"],
      pendencia_status: ["ABERTO", "EM_ANDAMENTO", "CONCLUIDO", "CANCELADO"],
      pendencia_tipo: [
        "CLIENTE_OBRA",
        "CLIENTE_AGENDA",
        "CLIENTE_LIMPEZA_VEGETACAO",
        "CLIENTE_CONTRATACAO_SERVICOS",
        "DEPT_COMPRAS",
        "DEPT_CADASTRO",
        "DEPT_ALMOXARIFADO",
        "DEPT_FATURAMENTO",
        "DEPT_CONTAS_RECEBER",
        "DEPT_FISCAL",
        "DEPT_IMPLANTACAO",
        "DEPT_INSTALACAO",
        "CLIENTE_INSTALACAO",
      ],
      project_status: [
        "RASCUNHO",
        "ENVIADO",
        "EM_ANALISE",
        "PENDENTE_INFO",
        "APROVADO_PROJETO",
        "RECUSADO",
        "CANCELADO",
      ],
      recorrencia_frequencia: [
        "SEMANAL",
        "QUINZENAL",
        "MENSAL",
        "BIMESTRAL",
        "TRIMESTRAL",
        "QUADRIMESTRAL",
        "SEMESTRAL",
        "ANUAL",
      ],
      sale_status: ["NAO_INICIADO", "EM_ANDAMENTO", "CONCLUIDO"],
    },
  },
} as const
