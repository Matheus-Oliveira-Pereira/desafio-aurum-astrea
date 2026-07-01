export interface LeftContentProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
}

export interface RightContentProps {
  onLogout?: () => void;
  onMenuClick?: () => void;
  menuOpen?: boolean;
}

export interface ModalIAProps {
  onClose: () => void;
}

export type TopbarProps = RightContentProps;
