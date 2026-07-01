import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';
import type { RightContentProps } from '../types';
import plusIcon from '../../../assets/fa-plus.svg';
import cloudIcon from '../../../assets/fa-cloud-download.svg';
import clockIcon from '../../../assets/fa-clock-o.svg';
import commentsIcon from '../../../assets/fa-comments.svg';
import giftIcon from '../../../assets/fa-gift.svg';
import cogIcon from '../../../assets/fa-cog.svg';
import carretIcon from '../../../assets/fa-carret.svg';
import barsIcon from '../../../assets/fa-bars.svg';
import ModalIA from './modalIA';
import IconIA from './IconIA';

const actions = [
  { key: 'novo', icon: plusIcon, alt: 'Novo' },
  { key: 'download', icon: cloudIcon, alt: 'Downloads' },
  { key: 'historico', icon: clockIcon, alt: 'Histórico' },
  { key: 'mensagens', icon: commentsIcon, alt: 'Mensagens' },
  { key: 'novidades', icon: giftIcon, alt: 'Novidades' },
  { key: 'config', icon: cogIcon, alt: 'Configurações' },
];

function RightContent({ onLogout, onMenuClick, menuOpen }: Readonly<RightContentProps>) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [iaOpen, setIaOpen] = useState(false);
  // primeiro acesso: true enquanto o botão IA nunca foi clicado (persistido no localStorage)
  const [firstAccess, setFirstAccess] = useState(
    () => localStorage.getItem('ia_primeiro_acesso') !== 'true'
  );
  const iaRef = useRef<HTMLDivElement>(null);

  const handleIaClick = () => {
    setIaOpen((v) => !v);
    if (firstAccess) {
      localStorage.setItem('ia_primeiro_acesso', 'true');
      setFirstAccess(false);
    }
  };

  useEffect(() => {
    if (!iaOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (iaRef.current && !iaRef.current.contains(e.target as Node)) {
        setIaOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setIaOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [iaOpen]);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
      return;
    }
    logout();
    navigate('/login');
  };

  const getIaVariant = (): string => {
    if (firstAccess) {
      return `button-ia-border-gradient-astrea ${
        iaOpen ? 'button-ia-active text-white' : 'text-[#5E4ECE] after:bg-[#E6E8F9]'
      }`;
    }
    return iaOpen ? 'bg-[#5E4ECE] text-white' : 'text-[#5E4ECE] bg-[#E6E8F9]';
  };

  return (
    <div className="flex items-center ">

      <div ref={iaRef} className="relative">
        <button
          type="button"
          aria-label="Astrea IA"
          aria-haspopup="dialog"
          aria-expanded={iaOpen}
          aria-controls="ia-modal"
          onClick={handleIaClick}
          className={`flex w-[44px] h-[44px] items-center justify-center rounded-[8px] cursor-pointer relative ${getIaVariant()}`}
        >
          <IconIA className="h-[18px] w-[18px]" />
        </button>
        {iaOpen && <ModalIA onClose={() => setIaOpen(false)} />}
      </div>
      {/* MD/SM: menu colapsado (hambúrguer) */}
      <button
        type="button"
        aria-label="Menu"
        aria-haspopup="dialog"
        aria-expanded={!!menuOpen}
        aria-controls="sidebar-menu"
        onClick={onMenuClick}
        className="flex lg:hidden h-[38px] w-[38px] items-center justify-center text-gray-500 transition hover:bg-gray-100"
      >
        <img src={barsIcon} alt="" className="h-[18px] w-[18px]" />
      </button>

      {/* LG+: ações completas + usuário */}
      <div className="hidden lg:flex items-center">
        {actions.map((action) => (
          <button
            key={action.key}
            type="button"
            aria-label={action.alt}
            className="flex h-[38px] w-[38px] items-center justify-center text-gray-500 transition hover:bg-gray-100"
          >
            <img src={action.icon} alt="" className="h-[18px] w-[18px]" />
          </button>
        ))}

        <button
          type="button"
          onClick={handleLogout}
          aria-label={`Sair (${user?.nome ?? user?.email ?? 'usuário'})`}
          className="flex w-[87px] h-[38px] items-center justify-center relative cursor-pointer"
        >
          <span className="font-normal text-xs text-gray-500">{user?.nome ?? user?.email ?? 'Usuário'}</span>
          <img src={carretIcon} alt="" className="h-[14px] w-[14px] absolute right-0" />
        </button>
      </div>
    </div>
  );
}

export default RightContent;
