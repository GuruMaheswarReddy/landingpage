"use client";

export function WhatsAppButton() {
  const phoneNumber = "918073792434";

  const message = encodeURIComponent(
    "Hello, I would like to know more about your services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform duration-300 hover:scale-110"
    >
      {/* WhatsApp Logo */}
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M16.01 3.2c-7.07 0-12.8 5.72-12.8 12.78 0 2.26.59 4.47 1.72 6.41L3.1 28.8l6.58-1.77a12.8 12.8 0 0 0 6.32 1.66h.01c7.06 0 12.79-5.73 12.79-12.79S23.07 3.2 16.01 3.2zm0 23.42h-.01c-1.98 0-3.92-.53-5.62-1.54l-.4-.24-3.91 1.05 1.04-3.81-.26-.41a10.6 10.6 0 0 1-1.63-5.68c0-5.88 4.79-10.66 10.68-10.66 2.85 0 5.53 1.11 7.54 3.13a10.6 10.6 0 0 1 3.12 7.55c0 5.88-4.78 10.66-10.55 10.66zm5.85-7.98c-.32-.16-1.88-.93-2.17-1.04-.29-.11-.5-.16-.71.16-.21.32-.81 1.04-.99 1.25-.18.21-.36.24-.68.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.36.47-.54.16-.18.21-.31.32-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.72-.97-2.36-.25-.62-.51-.54-.71-.55h-.6c-.21 0-.55.08-.84.39-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.12 3.05 1.28 3.26.16.21 2.2 3.36 5.33 4.71.75.32 1.33.51 1.79.65.75.24 1.44.2 1.98.12.6-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.6-.36z"
        />
      </svg>
    </a>
  );
}