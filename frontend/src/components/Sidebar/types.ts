import type { IconName } from './components/icons';

export interface MenuItemData {
  key: string;
  label: string;
  icon: IconName;
  to?: string;
  badge?: { text: string; variant: 'ia' | 'count' };
}

export interface SidebarProps {
  /** Controla o overlay em telas < md */
  open: boolean;
  onClose: () => void;
}

export interface MenuItemProps {
  item: MenuItemData;
}
