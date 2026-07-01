import { useEffect } from 'react';
import { menuItems, mobileFooterLinks } from './menuItems';
import MenuItem from './components/MenuItem';
import Icon from './components/icons';
import IconIA from '../Topbar/components/IconIA';
import type { SidebarProps } from './types';
import plusIcon from '../../assets/fa-plus.svg';
import cloudIcon from '../../assets/fa-cloud-download.svg';
import closeIcon from '../../assets/fa-times.svg';

function renderMenu() {
  return (
    <nav aria-label="Menu principal" className="flex flex-col gap-0.5">
      {menuItems.map((item) => (
        <MenuItem key={item.key} item={item} />
      ))}

      <div className="my-2 border-t border-gray-200" />

      <button
        type="button"
        className="button-ia-hover-gradient flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#5E4ECE] bg-[#E6E8F9] transition hover:text-white"
      >
        <IconIA className="h-5 w-5 shrink-0" />
        <span>Conheça as IAs</span>
      </button>

      <button
        type="button"
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
      >
        <Icon name="suporte" className="h-5 w-5 shrink-0 text-gray-500" />
        <span>Suporte</span>
      </button>
    </nav>
  );
}

function Sidebar({ open, onClose }: Readonly<SidebarProps>) {
  useEffect(() => {
    if (!open) return;
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  return (
    <>
      {/* MD+: sidebar estática */}
      <aside className="hidden md:flex w-[240px] shrink-0 flex-col border-r border-gray-200 bg-white p-3">
        {renderMenu()}
      </aside>

      {/* SM e menor: overlay em tela cheia */}
      {open && (
        <div
          id="sidebar-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="md:hidden fixed inset-0 z-40 flex flex-col bg-white"
        >
          <div className="flex items-center justify-end gap-1 border-b border-gray-200 bg-gray-50 px-4 py-2">
            <button
              type="button"
              aria-label="Novo"
              className="flex h-[38px] w-[38px] items-center justify-center text-gray-500 transition hover:bg-gray-100"
            >
              <img src={plusIcon} alt="" className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              aria-label="Downloads"
              className="flex h-[38px] w-[38px] items-center justify-center text-gray-500 transition hover:bg-gray-100"
            >
              <img src={cloudIcon} alt="" className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              aria-label="Fechar"
              onClick={onClose}
              className="flex h-[38px] w-[38px] items-center justify-center text-gray-500 transition hover:bg-gray-100"
            >
              <img src={closeIcon} alt="" className="h-[16px] w-[16px]" />
            </button>
          </div>

          <div className="flex-1 overflow-auto p-3">
            {renderMenu()}

            <div className="my-3 border-t border-gray-200" />

            <div className="flex flex-col gap-3 px-3 py-2">
              {mobileFooterLinks.map((link) => (
                <button
                  key={link.key}
                  type="button"
                  className="text-left text-sm text-blue-600 transition hover:underline"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
