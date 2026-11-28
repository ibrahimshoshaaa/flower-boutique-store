type IconProps = {
  className?: string;
};

function base(props: IconProps, children: React.ReactNode) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const SearchIcon = (p: IconProps) =>
  base(p, <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>);

export const CartIcon = (p: IconProps) =>
  base(p, <>
    <path d="M3 3h2l2.4 12.4A2 2 0 0 0 9.36 17h7.9a2 2 0 0 0 1.96-1.6L21 7H6" />
    <circle cx="10" cy="21" r="1.4" />
    <circle cx="18" cy="21" r="1.4" />
  </>);

export const MenuIcon = (p: IconProps) =>
  base(p, <>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </>);

export const CloseIcon = (p: IconProps) =>
  base(p, <>
    <path d="M6 6l12 12M18 6 6 18" />
  </>);

export const TruckIcon = (p: IconProps) =>
  base(p, <>
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="18.5" r="1.6" />
    <circle cx="17" cy="18.5" r="1.6" />
  </>);

export const ShieldIcon = (p: IconProps) =>
  base(p, <>
    <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </>);

export const HeartIcon = (p: IconProps) =>
  base(p, <>
    <path d="M12 20s-7-4.5-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 3.5C19 15.5 12 20 12 20Z" />
  </>);

export const HeadsetIcon = (p: IconProps) =>
  base(p, <>
    <path d="M4 13a8 8 0 0 1 16 0" />
    <rect x="3" y="13" width="4" height="6" rx="1.5" />
    <rect x="17" y="13" width="4" height="6" rx="1.5" />
  </>);

export const CalendarIcon = (p: IconProps) =>
  base(p, <>
    <rect x="4" y="5" width="16" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4" />
  </>);

export const FlowerIcon = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 9c0-2.5 1.5-4 4-4 0 2.5-1.5 4-4 4Zm0 0c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4Zm0 6c0 2.5-1.5 4-4 4 0-2.5 1.5-4 4-4Zm0 0c2.5 0 4 1.5 4 4-2.5 0-4-1.5-4-4Z" />
  </>);

export const GiftIcon = (p: IconProps) =>
  base(p, <>
    <rect x="4" y="9" width="16" height="11" rx="1.5" />
    <path d="M12 9v11M4 13h16M12 9s-4.5.3-4.5-2.5C7.5 4 12 6 12 9Zm0 0s4.5.3 4.5-2.5C16.5 4 12 6 12 9Z" />
  </>);

export const DiamondIcon = (p: IconProps) =>
  base(p, <>
    <path d="M7 4h10l3 4-8 12L4 8l3-4Z" />
    <path d="M4 8h16M12 20 9 8l3-4 3 4-3 12" />
  </>);

export const SmileIcon = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 14.5s1.5 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01" />
  </>);

export const ChevronRightIcon = (p: IconProps) =>
  base(p, <path d="m9 6 6 6-6 6" />);

export const ChevronLeftIcon = (p: IconProps) =>
  base(p, <path d="m15 6-6 6 6 6" />);

export const ArrowLeftIcon = (p: IconProps) =>
  base(p, <path d="M19 12H5m6-6-6 6 6 6" />);

export const MailIcon = (p: IconProps) =>
  base(p, <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </>);

export const PhoneIcon = (p: IconProps) =>
  base(p, <>
    <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </>);

export const PinIcon = (p: IconProps) =>
  base(p, <>
    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </>);

export const PlusIcon = (p: IconProps) =>
  base(p, <path d="M12 5v14M5 12h14" />);

export const MinusIcon = (p: IconProps) =>
  base(p, <path d="M5 12h14" />);

export const TrashIcon = (p: IconProps) =>
  base(p, <>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13" />
  </>);

export const CheckIcon = (p: IconProps) =>
  base(p, <path d="m4.5 12.5 5 5 10-11" />);

export const BoxIcon = (p: IconProps) =>
  base(p, <>
    <path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16V8Z" />
    <path d="M3.5 8 12 12.5 20.5 8M12 12.5v8" />
  </>);

export const RoseMark = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#e91e63" strokeWidth="1.6" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 8.8c0-2.6 1.6-4.3 4-4.3 0 2.6-1.6 4.3-4 4.3Zm0 0c-2.6 0-4.3-1.6-4.3-4 2.6 0 4.3 1.6 4.3 4Zm0 6.4c0 2.6-1.6 4.3-4 4.3 0-2.6 1.6-4.3 4-4.3Zm0 0c2.6 0 4.3 1.6 4.3 4-2.6 0-4.3-1.6-4.3-4Z" />
  </svg>
);

export const StarIcon = ({ className, filled }: IconProps & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9 2.9-6Z" />
  </svg>
);

export const FacebookIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.5v7h3Z" />
  </svg>
);

export const InstagramIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Zm6.8-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0ZM12 4.2c-2.5 0-2.8 0-3.8.1a5 5 0 0 0-1.7.3 3.4 3.4 0 0 0-2 2 5 5 0 0 0-.3 1.7c-.1 1-.1 1.3-.1 3.8s0 2.8.1 3.8a5 5 0 0 0 .3 1.7 3.4 3.4 0 0 0 2 2 5 5 0 0 0 1.7.3c1 .1 1.3.1 3.8.1s2.8 0 3.8-.1a5 5 0 0 0 1.7-.3 3.4 3.4 0 0 0-2-2 5 5 0 0 0-.3-1.7c.1-1 .1-1.3.1-3.8s0-2.8-.1-3.8a5 5 0 0 0-.3-1.7 3.4 3.4 0 0 0-2-2 5 5 0 0 0-1.7-.3c-1-.1-1.3-.1-3.8-.1Z" />
  </svg>
);

export const PinterestIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.7-.2-1.8 0-2.6l1.1-4.6s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.4 0-2.3-1.7-3.9-4-3.9a4.1 4.1 0 0 0-4.3 4.1c0 .8.3 1.7.7 2.2.1.1.1.2.1.3l-.3 1c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.3-5.2 6.3-1 0-2-.5-2.3-1.1l-.6 2.4c-.2.9-.8 2-1.2 2.6A9 9 0 1 0 12 3Z" />
  </svg>
);

export const YoutubeIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
  </svg>
);
