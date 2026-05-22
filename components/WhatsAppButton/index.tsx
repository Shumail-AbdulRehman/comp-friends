const whatsappHref = "https://wa.me/923042840055";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      width="42"
      height="42"
      viewBox="0 0 32 32"
      fill="currentColor"
    >
      <path
        d="M16.03 4C9.4 4 4.03 9.35 4.03 15.95c0 2.3.66 4.45 1.8 6.27L4 28l5.96-1.76A11.93 11.93 0 0 0 16.03 28C22.65 28 28 22.65 28 16.04 28 9.42 22.65 4 16.03 4Zm0 21.78c-1.96 0-3.78-.56-5.34-1.53l-.38-.23-3.54 1.04 1.08-3.43-.25-.4a9.68 9.68 0 0 1-1.48-5.28c0-5.38 4.45-9.76 9.91-9.76 5.45 0 9.88 4.43 9.88 9.85 0 5.4-4.43 9.74-9.88 9.74Z"
      />
      <path
        d="M21.4 18.3c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.08-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z"
      />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp chat with DEVYARA"
      className="fixed bottom-24 right-5 z-99999 flex h-16 w-16 items-center justify-center rounded-full border border-[#54f293]/55 bg-[#25d366] text-white shadow-[0_20px_52px_rgba(37,211,102,0.34)] transition hover:-translate-y-0.5 hover:bg-[#20bf5a] hover:shadow-[0_24px_64px_rgba(37,211,102,0.44)] focus:outline-none focus:ring-2 focus:ring-[#54f293] focus:ring-offset-2 focus:ring-offset-[#07101d] md:bottom-24 md:right-8 md:h-[68px] md:w-[68px]"
    >
      <WhatsAppIcon />
    </a>
  );
}
