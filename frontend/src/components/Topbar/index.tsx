import { useState } from 'react';
import LeftContent from './components/leftContent';
import RightContent from './components/rigthContent';
import type { TopbarProps } from './types';

function Topbar({ onLogout, onMenuClick, menuOpen }: Readonly<TopbarProps>) {
  const [search, setSearch] = useState('');

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-[24px] py-[13px]">
      <LeftContent searchValue={search} onSearchChange={setSearch} />
      <RightContent onLogout={onLogout} onMenuClick={onMenuClick} menuOpen={menuOpen} />
    </header>
  );
}

export default Topbar;
