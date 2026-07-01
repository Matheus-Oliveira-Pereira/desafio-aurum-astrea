import logo from '../../../assets/logo.png';
import type { LeftContentProps } from '../types';
import search from '../../../assets/fa-search.svg';

function LeftContent({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Pesquisar contato, processo ou tarefa',
}: Readonly<LeftContentProps>) {
  return (
    <div className="flex items-center gap-3 sm:gap-[43px] px-[12px]">
      {/* xs: recorta só o ícone (24px); sm+: logo completo */}
      <div className="h-[24px] w-[24px] sm:w-auto overflow-hidden shrink-0">
        <img src={logo} alt="Astrea" className="h-[24px] w-auto max-w-none" />
      </div>

      <form role="search" className="relative" onSubmit={(e) => e.preventDefault()}>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
          <img src={search} alt="" className="h-[16px] w-[16px]" />
        </span>
        <input
          type="search"
          aria-label={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-[180px] sm:w-[394.5px] rounded-lg border border-gray-300 py-1.5 pl-[10px] pr-[36px] text-sm text-gray-500 placeholder-gray-500 outline-none focus:border-[#5E4ECE] focus-visible:ring-2 focus-visible:ring-[#5E4ECE]/40
            font-light text-ellipsis
          "
        />
      </form>
    </div>
  );
}

export default LeftContent;
