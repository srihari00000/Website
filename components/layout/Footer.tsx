export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/30 py-8">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-center text-on-surface-variant">
          <div className="flex items-center gap-4 mb-6 md:mb-0">
            <span className="font-display-lg text-headline-md text-secondary">
              VS Creation
            </span>
            <span className="w-px h-6 bg-outline-variant" />
            <p className="font-body-md text-body-md">
              &copy; 2026 VS Creation Events. Precision in Spectacle.
            </p>
          </div>
          <div className="flex gap-4 sm:gap-8 font-label-caps text-label-caps">
            <a className="transition-colors duration-200 ease-out hover-underline" href="#">
              Privacy Policy
            </a>
            <a className="transition-colors duration-200 ease-out hover-underline" href="#">
              Terms of Service
            </a>
            <a className="transition-colors duration-200 ease-out hover-underline" href="#">
              Imprint
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
