import type { MenuItemData } from './types';

export const menuItems: MenuItemData[] = [
  { key: 'workspace', label: 'Área de trabalho', icon: 'workspace', to: '/' },
  { key: 'agenda', label: 'Agenda', icon: 'agenda' },
  { key: 'contatos', label: 'Contatos', icon: 'contatos' },
  { key: 'atendimentos', label: 'Atendimentos', icon: 'atendimentos' },
  { key: 'processos', label: 'Processos e casos', icon: 'processos' },
  { key: 'publicacoes', label: 'Publicações', icon: 'publicacoes' },
  { key: 'financeiro', label: 'Financeiro', icon: 'financeiro' },
  {
    key: 'pecas',
    label: 'Criação de peças',
    icon: 'pecas',
    badge: { text: 'IA', variant: 'ia' },
  },
  { key: 'documentos', label: 'Documentos', icon: 'documentos' },
  { key: 'indicadores', label: 'Indicadores', icon: 'indicadores' },
  {
    key: 'alertas',
    label: 'Alertas',
    icon: 'alertas',
    badge: { text: '3', variant: 'count' },
  },
];

/** Links extras exibidos apenas no overlay mobile (< md) */
export const mobileFooterLinks = [
  { key: 'administracao', label: 'Administração' },
  { key: 'perfil', label: 'Meu perfil' },
  { key: 'plano', label: 'Plano de uso' },
  { key: 'sair', label: 'Sair' },
];
