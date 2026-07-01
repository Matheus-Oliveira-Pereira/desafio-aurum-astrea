export type Plan = 'company' | 'vip' | 'smart' | 'up' | 'light';

export interface IaTab {
  key: string;
  label: string;
}
    
export interface IaCard {
  id: string;
  titulo: string;
  descricao: string;
  rodape: string;
  planos: Plan[];
}