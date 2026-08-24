export default function DigitalMarketingPage() {
  return (
    <main className="digital-marketing-page">
      <iframe
        src="/digital-marketing.html"
        title="Digital Marketing Portfolio"
        className="digital-marketing-iframe"
      />

      {/* WhatsApp Floating Button */}
      <a
        className="digital-whatsapp-button"
        href="https://wa.me/918073792434?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20digital%20marketing%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg
          className="whatsapp-icon"
          viewBox="0 0 32 32"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fill="#fff"
            d="M16 2C8.27 2 2 8.27 2 16c0 2.47.65 4.79 1.77 6.81L2 30l7.39-1.74A13.94 13.94 0 0 0 16 30c7.73 0 14-6.27 14-14S23.73 2 16 2Zm0 25.55h-.01a11.54 11.54 0 0 1-5.88-1.61l-.42-.25-4.39 1.03 1.05-4.28-.27-.44A11.55 11.55 0 1 1 16 27.55Z"
          />

          <path
            fill="#fff"
            d="M23.93 18.67c-.43-.22-2.54-1.25-2.93-1.4-.4-.14-.68-.21-.97.22-.29.43-1.11 1.4-1.36 1.68-.25.29-.5.32-.93.11-.43-.22-1.81-.67-3.45-2.13-1.28-1.14-2.14-2.55-2.39-2.98-.25-.43-.03-.66.19-.88.19-.19.43-.5.65-.75.22-.25.29-.43.43-.72.14-.29.07-.54-.04-.75-.11-.22-.97-2.33-1.33-3.2-.35-.84-.7-.73-.97-.74h-.83c-.29 0-.75.11-1.15.54-.39.43-1.5 1.47-1.5 3.58s1.54 4.16 1.76 4.45c.22.29 3.03 4.63 7.35 6.49 1.03.44 1.83.71 2.45.91 1.03.33 1.97.28 2.71.17.83-.12 2.54-1.04 2.9-2.04.36-1 .36-1.86.25-2.04-.11-.18-.39-.29-.82-.5Z"
          />
        </svg>
      </a>

      <style>{`
        .digital-marketing-page {
          width: 100%;
          min-height: 100vh;
          background: #05060A;
          position: relative;
        }

        .digital-marketing-iframe {
          width: 100%;
          height: 100vh;
          min-height: 5000px;
          border: none;
          display: block;
        }

        .digital-whatsapp-button {
          position: fixed;
          right: 20px;
          bottom: 20px;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          background: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999999;
          text-decoration: none;
          box-shadow:
            0 8px 30px rgba(37, 211, 102, 0.35);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .digital-whatsapp-button:hover {
          transform: scale(1.08);
          box-shadow:
            0 10px 35px rgba(37, 211, 102, 0.5);
        }

        .whatsapp-icon {
          width: 35px;
          height: 35px;
          display: block;
        }

        @media (max-width: 768px) {
          .digital-whatsapp-button {
            width: 56px;
            height: 56px;
            right: 16px;
            bottom: 16px;
          }

          .whatsapp-icon {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>
    </main>
  );
}