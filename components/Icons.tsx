import React from 'react';

// --- Store Icons ---

export const GlobeIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" />
  </svg>
);

export const CartIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

export const MenuIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

export const CloseIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export const TrashIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export const SparklesIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 22.5l-.648-1.938a3.375 3.375 0 00-2.672-2.672L11.25 18l1.938-.648a3.375 3.375 0 002.672-2.672L16.25 13.5l.648 1.938a3.375 3.375 0 002.672 2.672L21 18l-1.938.648a3.375 3.375 0 00-2.672 2.672z" />
  </svg>
);

export const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.33 3.4 16.81L2.04 22L7.3 20.64C8.73 21.39 10.35 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 6.45 17.5 2 12.04 2M12.04 3.67C16.56 3.67 20.28 7.39 20.28 11.91C20.28 16.43 16.56 20.15 12.04 20.15C10.48 20.15 8.99 19.76 7.67 19.03L7.14 18.75L4.42 19.53L5.22 16.89L4.93 16.36C4.14 14.92 3.8 13.33 3.8 11.91C3.8 7.39 7.52 3.67 12.04 3.67M17.36 14.45C17.13 14.91 16.28 15.38 15.84 15.46C15.4 15.54 14.81 15.71 14.15 15.46C13.49 15.21 12.48 14.87 11.3 13.79C10.66 13.25 10.12 12.59 9.87 12.13C9.62 11.67 9.79 11.45 9.96 11.28C10.11 11.13 10.28 10.95 10.43 10.8C10.58 10.65 10.63 10.5 10.53 10.3C10.43 10.1 10.04 9.19 9.87 8.73C9.7 8.27 9.53 8.35 9.38 8.35H9.04C8.84 8.35 8.5 8.43 8.23 8.71C7.96 8.98 7.29 9.6 7.29 10.78C7.29 11.96 8.25 12.98 8.38 13.13C8.5 13.28 10.02 15.65 12.37 16.56C13.06 16.83 13.58 16.96 13.97 17.03C14.63 17.14 15.22 17.08 15.67 16.85C16.18 16.59 17.03 16.03 17.26 15.57C17.49 15.11 17.49 14.75 17.36 14.45Z" />
    </svg>
);

export const RocketIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a16.55 16.55 0 00-5.84-2.56V3.5a16.55 16.55 0 005.84 2.56c1.26.22 2.48.56 3.62 1.01a.75.75 0 01.37 1.35l-3.62 1.01zM12 15.56v4.82a6 6 0 01-5.84-7.38c.55-.1 1.1-.22 1.66-.38a16.55 16.55 0 005.84 2.56zM12 3.5v4.82a16.55 16.55 0 00-5.84 2.56c-.55.16-1.1.28-1.66.38a6 6 0 015.84-7.38z" />
    </svg>
);

// --- Admin Icons ---

export const HomeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
  </svg>
);

export const OrdersIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-6.75c-.621 0-1.125-.504-1.125-1.125v-3.375m1.5-9.75v2.25c0 .621.504 1.125 1.125 1.125h3.375c.621 0 1.125-.504 1.125-1.125V6.75m-6.75 0h6.75a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25-2.25h-6.75a2.25 2.25 0 01-2.25-2.25v-7.5a2.25 2.25 0 012.25-2.25z" />
  </svg>
);

export const ProductsIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.75h12M6 9.75h12M6 12.75h12m-12 3h12m-3.75-9v12m-6-12v12" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5a1.5 1.5 0 011.5 1.5v9a1.5 1.5 0 01-1.5 1.5H3.75a1.5 1.5 0 01-1.5-1.5v-9a1.5 1.5 0 011.5-1.5z" />
  </svg>
);

export const CustomersIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.284-2.72-3.084 3.084m0 0a1.5 1.5 0 01-2.122 0l-1.27-1.27a1.5 1.5 0 010-2.122l7.284-7.284a1.5 1.5 0 012.122 0l1.27 1.27a1.5 1.5 0 010 2.122m-2.122 2.122l-5.162-5.162M15 5.25v.003" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
  </svg>
);

export const MarketingIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75L12 6m-3.75 3.75h7.5" />
  </svg>
);

export const AnalyticsIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

export const SettingsIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.008 1.11-1.212.55-.203 1.198-.203 1.748 0 .55.204 1.02.67 1.11 1.212 1.48.175 2.852.766 4.006 1.565.966.66 1.734 1.553 2.25 2.58.517 1.027.768 2.18.768 3.396 0 1.216-.25 2.37-.768 3.396-.517 1.027-1.284 1.92-2.25 2.58-1.154.799-2.526 1.39-4.006 1.565-.09.542-.56 1.008-1.11 1.212-.55.203-1.198-.203-1.748 0-.55-.204-1.02-.67-1.11-1.212-1.48-.175-2.852-.766-4.006-1.565-.966-.66-1.734-1.553-2.25-2.58-.517-1.027-.768-2.18-.768-3.396 0 1.216.25-2.37.768-3.396.517 1.027 1.284 1.92 2.25 2.58 1.154.799 2.526 1.39 4.006 1.565z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const SearchIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

export const BellIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
  </svg>
);

export const ArrowLeftIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

export const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

export const DollarSignIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 11.21 12.768 11 12 11c-.768 0-1.536.21-2.218.659L9 12.282" />
  </svg>
);

// --- NEW ICONS FOR FOOTER ---
export const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

export const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" />
  </svg>
);

export const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.43-2.98-1.59-2.04-1.6-4.9 0-7.02 1.51-2.02 4.12-2.84 6.31-2.02.5.19.98.44 1.43.72.02-1.57.01-3.14.01-4.71 0-1.41-.35-2.83-1.05-4.11-1.02-1.89-2.9-3-5.1-2.52-1.25.28-2.39.9-3.32 1.77V.02c1.44-.48 2.99-.78 4.56-.81 1.43-.03 2.86-.03 4.28.01z" />
  </svg>
);

export const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const VisaIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 12" fill="none">
    <path d="M29.845 0.0810547H26.333L22.401 11.83H26.069L26.853 9.48605H30.413L30.821 11.83H34.025L29.845 0.0810547ZM27.485 7.63805L28.613 2.92205L29.741 7.63805H27.485Z" fill="#142688"/>
    <path d="M21.2333 5.04905C21.2413 2.50505 18.9133 0.353055 16.3213 0.353055C13.9213 0.353055 12.0013 2.06505 11.9613 4.67305C11.9293 6.94505 13.5213 8.32105 15.1293 9.00905C16.7373 9.69705 17.2973 10.1211 17.2893 10.6331C17.2893 11.3931 16.4813 11.8331 15.4893 11.8331C14.1213 11.8331 13.2333 11.4571 12.3373 11.0251L11.7533 10.7451L11.4013 11.5851C11.9373 11.9211 13.1453 12.2411 14.4893 12.2411C17.2333 12.2411 19.1613 10.6331 19.1613 8.71305C19.1613 6.03305 16.5133 4.88105 14.3213 3.96905C13.1693 3.52105 12.1853 3.08105 12.1853 2.45705C12.1853 1.95305 12.7933 1.54505 13.5613 1.54505C14.7373 1.54505 15.5373 1.88905 16.1293 2.14505L16.5293 2.33705L16.8973 1.52905C16.4253 1.28905 15.4813 0.993055 14.5133 0.993055C12.7293 0.993055 11.2493 2.09705 11.2413 3.73705L11.2333 4.09705H9.68928V0.0810547H7.72128V11.83H11.2333V6.26505C11.2333 5.46505 11.8413 5.04905 12.3773 5.04905H12.6013L12.6333 4.88905C12.6733 2.76905 14.4013 1.25705 16.2973 1.25705C18.1213 1.25705 19.5373 2.58505 19.5453 4.79305L19.5533 5.04905H19.9613C20.6893 5.04905 21.2253 5.56105 21.2333 6.26505V11.83H23.1853V5.04905H21.2333Z" fill="#142688"/>
    <path d="M6.01211 0.0810547L3.02811 8.01705L2.86811 8.44105L0.0121094 0.0810547H3.94811L5.02011 4.52105L6.01211 0.0810547H6.01211Z" fill="#142688"/>
  </svg>
);

export const MastercardIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 24" fill="none">
    <circle cx="15" cy="12" r="7" fill="#EB001B"/>
    <circle cx="23" cy="12" r="7" fill="#F79E1B"/>
    <path d="M20 12C20 10.13 19.24 8.43 18.06 7.25C16.87 6.07 15.17 5.31 13.31 5.31C11.45 5.31 9.75 6.07 8.57 7.25C7.38 8.43 6.63 10.13 6.63 12C6.63 13.87 7.38 15.57 8.57 16.75C9.75 17.93 11.45 18.69 13.31 18.69C15.17 18.69 16.87 17.93 18.06 16.75C19.24 15.57 20 13.87 20 12Z" fill="#FF5F00"/>
  </svg>
);

export const PaypalIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.3.424C3.123.424 3.01.531 3 .695L0 15.337c0 .14.093.22.22.22h3.834c.143 0 .237-.052.28-.192L5.2 11.47c.023-.112.016-.18-.093-.243H2.86c-.116 0-.19-.051-.173-.173L3.3.424zM16.14 4.316c-1.317-1.317-3.61-.83-5.04.62-.36.368-.62.822-.767 1.33-1.393.13-2.483 1.074-2.738 2.18-.083.375-.05.748.013 1.12.04.265.013.43-.22.474H4.95c-.14 0-.234.052-.28.192L3.8 13.23c-.04.148.03.24.18.24h2.95c.238 0 .37-.113.43-.34.58-2.22 2.65-3.83 5.02-3.83.67 0 1.25.13 1.76.38 1.19.59 1.83 1.82 1.58 3.1-.24 1.23-.97 2.1-2.02 2.4-1.32.37-2.75.15-3.93-.57-.1-.06-.23-.01-.3.08l-.59.79c-.07.09-.03.23.09.29.98.54 2.1.88 3.32 1 1.4.14 2.87-.04 4.14-.62 1.34-.63 2.37-1.79 2.76-3.23.4-1.46.16-3.03-.7-4.35zm-2.14-3.89c.123 0 .22.09.192.22L12.95 8.9c-.01.125-.1.192-.22.192h-3.83c-.12 0-.21-.06-.19-.19L10.02.695c.01-.164.12-.27.28-.27H14z"/>
  </svg>
);

export const ApplePayIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="currentColor">
    <path d="M42.3 22.8c-.1-2.7 1.6-4.9 4.3-4.9 2.7 0 4.2 2.1 4.3 4.9h2.9c0-4.6-2.9-7.8-7.2-7.8s-7.1 3.2-7.1 7.8v18.1h2.8V22.8zM24.7 20c-3.1 0-5.1 2.3-5.1 5.3s2 5.3 5.1 5.3c3.1 0 5-2.3 5-5.3s-2-5.3-5-5.3zm0 8.2c-1.5 0-2.3-1.3-2.3-2.9s.8-2.9 2.3-2.9 2.3 1.3 2.3 2.9-.8 2.9-2.3 2.9zM10.4 20c-3.1 0-5.1 2.3-5.1 5.3s2 5.3 5.1 5.3c3.1 0 5-2.3 5-5.3s-2-5.3-5-5.3zm0 8.2c-1.5 0-2.3-1.3-2.3-2.9s.8-2.9 2.3-2.9 2.3 1.3 2.3 2.9-.8 2.9-2.3 2.9zM58.3 40.5c-2.4 0-4.3-1.9-4.3-4.3V18h2.9v18.2c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V18h2.8v18.2c0 2.4-1.9 4.3-4.4 4.3z"/>
    <path d="M34.3 32.3c3.3 0 5-2.5 5-5.3s-1.8-5.3-5-5.3c-2.6 0-5 2.2-5 5.3s2.3 5.3 5 5.3zm0-8.2c1.4 0 2.2 1.3 2.2 2.9s-.8 2.9-2.2 2.9-2.2-1.3-2.2-2.9.9-2.9 2.2-2.9z"/>
  </svg>
);

export const GooglePayIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 55 22" fill="none">
    <path d="M12.2263 10.4221V14.162H10.1503V3.45405H13.6283C14.5423 3.45405 15.3623 3.65505 16.0883 4.05705C16.8243 4.44905 17.3873 5.03505 17.7773 5.81505C18.1673 6.58505 18.3623 7.46505 18.3623 8.45505C18.3623 9.42505 18.1763 10.2911 17.8043 11.0531C17.4423 11.8051 16.9013 12.3941 16.1813 12.8201C15.4613 13.2461 14.6393 13.4591 13.7153 13.4591H12.2263V10.4221ZM12.2263 5.10605V8.77005H13.6283C14.3383 8.77005 14.8973 8.57905 15.3053 8.19705C15.7133 7.81505 15.9173 7.28205 15.9173 6.59805C15.9173 5.92405 15.7133 5.39705 15.3053 5.01705C14.8973 4.63705 14.3383 4.44705 13.6283 4.44705H12.2263V5.10605Z" fill="#5F6368"/>
    <path d="M25.756 13.9961C26.966 13.9961 27.942 13.6181 28.684 12.8621C29.436 12.1061 29.812 11.1191 29.812 9.90105C29.812 8.65305 29.436 7.64805 28.684 6.88605C27.942 6.12405 26.966 5.74305 25.756 5.74305C24.546 5.74305 23.567 6.12405 22.825 6.88605C22.083 7.64805 21.712 8.65305 21.712 9.90105C21.712 11.1191 22.083 12.1061 22.825 12.8621C23.567 13.6181 24.546 13.9961 25.756 13.9961ZM25.756 12.4451C25.046 12.4451 24.479 12.2171 24.055 11.7611C23.631 11.3051 23.419 10.6841 23.419 9.90105C23.419 9.09805 23.631 8.46105 24.055 7.99005C24.479 7.51905 25.046 7.28205 25.756 7.28205C26.466 7.28205 27.033 7.51905 27.457 7.99005C27.881 8.46105 28.093 9.09805 28.093 1.90105C28.093 10.6841 27.881 11.3051 27.457 11.7611C27.033 12.2171 26.466 12.4451 25.756 12.4451Z" fill="#5F6368"/>
    <path d="M43.1485 13.8821V7.52205H40.5265L40.5475 9.07305H40.4555C40.0935 8.52005 39.5445 8.08605 38.8095 7.77105C38.0745 7.45605 37.2645 7.29705 36.3795 7.29705C35.2155 7.29705 34.2525 7.63605 33.4875 8.31405C32.7325 8.98205 32.3565 9.87105 32.3565 10.9811C32.3565 12.0611 32.7325 12.9221 33.4875 13.5641C34.2525 14.2061 35.2155 14.5271 36.3795 14.5271C37.2345 14.5271 37.9965 14.3621 38.6655 14.0321C39.3345 13.6921 39.8835 13.2131 40.3125 12.5951H40.4185V13.8821H43.1485ZM38.4525 11.7791C37.9965 12.2141 37.4295 12.4331 36.7515 12.4331C35.9865 12.4331 35.3685 12.1691 34.9005 11.6411C34.4325 11.1131 34.1985 10.4321 34.1985 9.59805C34.1985 8.81505 34.4325 8.16105 34.9005 7.63605C35.3685 7.11105 35.9865 6.84705 36.7515 6.84705C37.4295 6.84705 37.9965 7.06605 38.4525 7.50105C38.9185 7.92605 39.1515 8.49705 39.1515 9.21405V11.7791H38.4525Z" fill="#5F6368"/>
    <path d="M49.6918 5.89005C49.1248 5.89005 48.6538 6.09705 48.2788 6.51105C47.9138 6.91505 47.7308 7.39705 47.7308 7.95705V13.8821H45.6548V7.52205H47.6228V8.62005H47.7308C47.9608 8.11305 48.3328 7.71105 48.8468 7.41405C49.3708 7.10705 49.9768 6.95405 50.6648 6.95405C50.9888 6.95405 51.2468 6.98405 51.4388 7.04205V9.07305C51.0848 8.94105 50.6828 8.87505 50.2328 8.87505C49.5638 8.87505 49.0228 9.09105 48.6088 9.52305C48.1948 9.94505 47.9878 10.4891 47.9878 11.1551V13.8821H45.6548V5.89005H49.6918Z" fill="#5F6368"/>
    <path d="M4.88701 8.24838C4.88701 7.21838 5.25301 6.36038 5.98501 5.67438C6.71701 4.98838 7.65301 4.64338 8.79301 4.64338C9.94501 4.64338 10.881 4.98838 11.601 5.67438C12.333 6.36038 12.699 7.21838 12.699 8.24838C12.699 9.27838 12.333 10.1364 11.601 10.8224C10.881 11.5084 9.94501 11.8534 8.79301 11.8534C7.65301 11.8534 6.71701 11.5084 5.98501 10.8224C5.25301 10.1364 4.88701 9.27838 4.88701 8.24838ZM2.91901 8.24838C2.91901 9.70038 3.48601 10.9034 4.62001 11.8534C5.75401 12.8034 7.15201 13.2784 8.81401 13.2784C10.488 13.2784 11.892 12.8034 13.026 11.8534C14.16 10.9034 14.727 9.70038 14.727 8.24838C14.727 6.79638 14.16 5.59338 13.026 4.64338C11.892 3.69338 10.488 3.21838 8.81401 3.21838C7.15201 3.21838 5.75401 3.69338 4.62001 4.64338C3.48601 5.59338 2.91901 6.79638 2.91901 8.24838Z" fill="#5F6368"/>
    <path d="M8.80933 0L11.5393 1.94L8.80933 3.89L6.07933 1.94L8.80933 0Z" fill="#F4B400"/>
    <path d="M4.39893 2.91L0.518928 5.8L2.45893 8.71L6.33893 5.82L4.39893 2.91Z" fill="#E53935"/>
    <path d="M13.2198 2.91L17.0998 5.8L15.1598 8.71L11.2798 5.82L13.2198 2.91Z" fill="#4285F4"/>
    <path d="M8.80933 16.59L6.07933 14.65L8.80933 12.7L11.5393 14.65L8.80933 16.59Z" fill="#34A853"/>
  </svg>
);

// --- Missing & General Purpose Icons ---

export const CodIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.75A.75.75 0 013 4.5h.75m0 0H21m-9 6h9M12 12v9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6zM12 12v9" />
    </svg>
);

export const StripeIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
        <path fill="#6772e5" d="M40,3.125H8c-2.762,0-5,2.238-5,5v31.75c0,2.762,2.238,5,5,5h32c2.762,0,5-2.238,5-5V8.125 C45,5.363,42.762,3.125,40,3.125z"/>
        <path fill="#fff" d="M20.69,33.25h-5.232c-0.34,0-0.62-0.28-0.62-0.62V15.37c0-0.34,0.28-0.62,0.62-0.62h5.232 c5.253,0,8.73,3.073,8.73,8.75C29.42,29.782,26.313,33.25,20.69,33.25z M20.57,18h-1.896v12h1.896c3.258,0,4.731-1.92,4.731-6 C25.301,19.605,23.596,18,20.57,18z"/>
        <path fill="#fff" d="M33.455,33.25h-4.326c-0.295,0-0.54-0.22-0.576-0.511l-2.096-16.75c-0.035-0.27,0.165-0.522,0.435-0.557 c0.27-0.035,0.522,0.165,0.557,0.435l1.836,14.65h3.496l1.26-10.05c0.035-0.27-0.165-0.522-0.435-0.557 c-0.27-0.035-0.522,0.165-0.557,0.435l-0.965,7.69l1.41-11.25c0.035-0.27,0.285-0.47,0.557-0.435c0.27,0.035,0.47,0.285,0.435,0.557 L33.455,33.25z"/>
    </svg>
);

export const EdahabiaIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 63">
        <path d="M0 5.3A5.3 5.3 0 0 1 5.3 0h89.4a5.3 5.3 0 0 1 5.3 5.3v52.4a5.3 5.3 0 0 1-5.3 5.3H5.3a5.3 5.3 0 0 1-5.3-5.3V5.3z" fill="#f5b300"/>
        <path d="M48.8 31.5a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0z" fill="#fff"/>
        <path d="M60.2 31.5c0 3-4.8 8.1-8.1 8.1s-8-5.1-8-8.1 4.7-8 8-8 8.1 5 8.1 8zM52 28.5c-2 0-3.3 1.5-3.3 3s1.3 3 3.3 3 3.2-1.5 3.2-3-1.2-3-3.2-3z" fill="#fff"/>
        <path d="M43.7 31.5a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0zM38.6 31.5a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0z" fill="#fff"/>
    </svg>
);

export const SpinnerIcon = ({ className }: { className?: string }) => (
  <svg className={`${className} animate-spin`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const StorefrontIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A.75.75 0 0114.25 12h.01a.75.75 0 01.75.75v7.5m-4.5 0v-7.5A.75.75 0 009.75 12h.01a.75.75 0 00.75.75v7.5m-4.5 0v-7.5A.75.75 0 015.25 12h.01a.75.75 0 01.75.75v7.5m-4.5 0V11.25A2.25 2.25 0 013.75 9h16.5a2.25 2.25 0 012.25 2.25V21" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9V6.75A2.25 2.25 0 016 4.5h12A2.25 2.25 0 0120.25 6.75V9" />
    </svg>
);

export const CheckCircleIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const PlusIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

// --- Added Icons ---

export const MinusIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
  </svg>
);

export const MoonIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
  </svg>
);

export const SunIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
  </svg>
);

export const PencilIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
  </svg>
);

export const UserCircleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const ClockIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const LogoutIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
  </svg>
);

export const ShoppingBagIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

export const EyeIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const EyeSlashIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243l-4.243-4.243" />
  </svg>
);

export const UserGroupIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-2.438c.155-.101.299-.209.435-.325a9.345 9.345 0 00-2.122-2.122 12.08 12.08 0 00-6.66-2.072 12.08 12.08 0 00-6.66 2.072 9.345 9.345 0 00-2.122 2.122c.136.116.28.224.435.325a9.337 9.337 0 004.121 2.438 9.38 9.38 0 002.625-.372M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const ShieldCheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
  </svg>
);

export const InformationCircleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);

export const CreditCardIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75v10.5A2.25 2.25 0 004.5 19.5z" />
  </svg>
);

export const ChatBubbleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
  </svg>
);

export const ClipboardDocumentCheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-1.125 0-2.062.938-2.062 2.063v15.374c0 1.125.938 2.063 2.063 2.063h10.5c1.125 0 2.063-.938 2.063-2.063V8.313c0-.464-.177-.91-.487-1.247l-4.5-4.5A1.875 1.875 0 0010.125 2.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25v4.5c0 .621.504 1.125 1.125 1.125h4.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 14.25l1.5 1.5 3-3.75" />
  </svg>
);

export const ArrowTrendingUpIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.517l2.74-1.22m0 0l-3.75-.625m3.75.625V3.375" />
  </svg>
);

export const MegaphoneIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 3.94c.09-.542.56-1.008 1.11-1.212.55-.203 1.198-.203 1.748 0 .55.204 1.02.67 1.11 1.212 1.48.175 2.852.766 4.006 1.565.966.66 1.734 1.553 2.25 2.58.517 1.027.768 2.18.768 3.396 0 1.216-.25 2.37-.768 3.396-.517 1.027-1.284 1.92-2.25 2.58-1.154.799-2.526 1.39-4.006 1.565-.09.542-.56 1.008-1.11 1.212-.55.203-1.198-.203-1.748 0-.55-.204-1.02-.67-1.11-1.212-1.48-.175-2.852-.766-4.006-1.565-.966-.66-1.734-1.553-2.25-2.58-.517-1.027-.768-2.18-.768-3.396s.251-2.37.768-3.396c.516-1.027 1.284-1.92 2.25-2.58 1.154-.799 2.526 1.39 4.006 1.565z" />
  </svg>
);

export const XCircleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);