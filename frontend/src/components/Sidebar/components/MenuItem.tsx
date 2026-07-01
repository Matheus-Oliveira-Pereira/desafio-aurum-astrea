import Icon from './icons';
import IconIA from '../../Topbar/components/IconIA';
import type { MenuItemProps } from '../types';

function Badge({ text, variant }: Readonly<{ text: string; variant: 'ia' | 'count' }>) {
  if (variant === 'count') {
    return (
      <span className="ml-auto flex h-4 min-w-[16px] items-center justify-center rounded-[4px] bg-red-600 px-1 text-[10px] font-semibold text-white">
        {text}
      </span>
    );
  }
  return (
    <span className="ml-auto flex items-center gap-1 rounded-full bg-[#E6E8F9] px-2 py-0.5 text-[10px] font-semibold text-[#5E4ECE]">
      <IconIA className="h-3 w-3" />
      {text}
    </span>
  );
}

function MenuItem({ item }: Readonly<MenuItemProps>) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
    >
      <Icon name={item.icon} className="h-5 w-5 shrink-0 text-gray-500" />
      <span className="truncate">{item.label}</span>
      {item.badge && <Badge text={item.badge.text} variant={item.badge.variant} />}
    </button>
  );
}

export default MenuItem;
