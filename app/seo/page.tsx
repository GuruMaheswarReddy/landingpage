export default function SEOPage() {
  return (
    <main className="seo-page">
      <iframe
        src="/seo.html"
        title="SEO Portfolio"
        className="seo-iframe"
      />

      {/* WhatsApp Floating Button */}
      <a
        className="seo-whatsapp-button"
        href="https://wa.me/918073792434?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20SEO%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        {/* Official-style WhatsApp Icon */}
        <svg
          className="whatsapp-icon"
          viewBox="0 0 32 32"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fill="#ffffff"
            d="M16.004 2.002C8.27 2.002 2.002 8.27 2.002 16.004c0 2.47.642 4.79 1.77 6.81L2 30l7.39-1.738a13.94 13.94 0 0 0 6.614 1.676h.006c7.733 0 14.001-6.268 14.001-14.002S23.737 2.002 16.004 2.002zm0 25.55h-.005a11.54 11.54 0 0 1-5.88-1.607l-.422-.25-4.386 1.03 1.05-4.278-.274-.439a11.55 11.55 0 1 1 9.917 5.544z"
          />

          <path
            fill="#ffffff"
            d="M23.93 18.67c-.43-.216-2.54-1.253-2.934-1.395-.394-.145-.681-.216-.968.216-.287.43-1.11 1.395-1.361 1.682-.25.287-.502.323-.932.108-.43-.216-1.812-.668-3.452-2.13-1.276-1.139-2.138-2.545-2.388-2.976-.25-.43-.027-.664.188-.879.193-.192.43-.502.646-.753.216-.25.287-.43.43-.718.145-.287.072-.538-.036-.753-.108-.216-.968-2.333-1.325-3.196-.35-.84-.705-.726-.968-.74-.25-.012-.538-.015-.825-.015-.287 0-.753.108-1.147.538-.394.43-1.505 1.469-1.505 3.584s1.541 4.158 1.756 4.445c.216.287 3.034 4.633 7.349 6.494 1.027.444 1.827.71 2.452.91 1.03.328 1.966.282 2.708.171.827-.123 2.54-1.039 2.898-2.042.358-1.004.358-1.862.25-2.042-.107-.18-.394-.287-.824-.502z"
          />
        </svg>
      </a>

      <style>{`
        .seo-page {
          width: 100%;
          min-height: 100vh;
          background: #05060A;
          position: relative;
        }

        .seo-iframe {
          width: 100%;
          height: 100vh;
          min-height: 5000px;
          border: none;
          display: block;
        }

        /* WhatsApp Button */
        .seo-whatsapp-button {
          position: fixed;
          right: 20px;
          bottom: 20px;

          width: 56px;
          height: 56px;

          border-radius: 50%;
          background: #25D366;

          display: flex;
          align-items: center;
          justify-content: center;

          z-index: 999999;

          text-decoration: none;

          box-shadow:
            0 6px 20px rgba(0, 0, 0, 0.25),
            0 4px 18px rgba(37, 211, 102, 0.35);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .seo-whatsapp-button:hover {
          transform: scale(1.08);

          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.3),
            0 6px 25px rgba(37, 211, 102, 0.5);
        }

        /* WhatsApp Logo */
        .whatsapp-icon {
          width: 34px;
          height: 34px;

          display: block;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .seo-whatsapp-button {
            width: 52px;
            height: 52px;

            right: 16px;
            bottom: 16px;
          }

          .whatsapp-icon {
            width: 31px;
            height: 31px;
          }
        }
      `}</style>
    </main>
  );
}