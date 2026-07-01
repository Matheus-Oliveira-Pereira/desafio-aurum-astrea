import type { IaCard, IaTab } from "./types"

const iaTabs: IaTab[] = [
 { key: 'resumo', label: 'Resumo' },
 { key: 'tratamento', label: 'Tratamento de publicacoes' },
 { key: 'clientes', label: 'Atualizacao simplificada para clientes' },
 { key: 'pecas', label: 'Criacao de pecas juridicas' },
 { key: 'classificacao', label: 'Classificacao de andamentos' },
]

const iaCardData: IaCard[]= [
    {
    id: 'tratamento',
    titulo: 'Tratamento de publicacoes',
    descricao: 'Interpreta o conteudo da publicacao recebida e sugere o workflow ideal para tratar a demanda.',
    rodape: 'IA disponivel nos planos Company e VIP sem custos adicionais.',
    planos: ['COMPANY', 'VIP'],
    },
    {
    id: 'clientes',
    titulo: 'Atualizacao simplificada para clientes',
    descricao: 'Traduz o juridiques dos andamentos e envia atualizacoes de facil compreensao para os clientes.',
    rodape: 'Todos os planos tem cortesias gratuitas para uso. Clique em ver detalhes para saber mais.',
    planos: ['SMART', 'COMPANY', 'VIP'],
    },
    {
    id: 'pecas',
    titulo: 'Criacao de pecas',
    descricao: 'Elabora textos juridicos, sugere teses e busca jurisprudencias para o processo descrito.',
    rodape: '2 cortesias unicas que expiram em 30 dias depois da ativacao.',
    planos: ['UP', 'SMART', 'COMPANY', 'VIP'],
    },
    {
    id: 'priorizacao',
    titulo: 'Priorizacao de andamentos',
    descricao: 'Destaca os andamentos processuais importantes com base na interpretacao do conteudo.',
    rodape: '*IA disponivel nos planos Light, Up, Smart, Company e VIP sem custos adicionais.',
    planos: ['LIGHT', 'UP', 'SMART', 'COMPANY', 'VIP'],
    },
]
