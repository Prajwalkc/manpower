export const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M4.2 19.8l1.1-3.7A8.3 8.3 0 1 1 8.2 19l-4 .8z" />
    <path fill="currentColor" d="M9.2 7.9c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1.3 1.7 2.5 2.2.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .5-.2 1.2-.9 1.6-.6.3-1.5.5-3.3-.3-2.2-1-3.6-3.2-3.8-3.5-.2-.3-.9-1.3-.9-2.4 0-.6.3-1 .6-1.2z" />
  </svg>
);

export const ArrowIcon = ({ className = "arr" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="1.4" d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
