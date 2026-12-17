import { socialItems } from "@/components/nav-config";

export function Footer() {
  return (
    <footer className="flex flex-col gap-3 border-t border-border pt-4 pb-[calc(112px+env(safe-area-inset-bottom))] text-small text-subtle lg:border-0 lg:pt-0 lg:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p>
          © {new Date().getFullYear()} Vinay Semwal
          <span className="max-lg:hidden"> · Dehradun, India</span>
        </p>
        <div className="lg:hidden">
          <ul className="flex flex-wrap items-center gap-0.5">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-label={`${item.label}: ${item.handle}`}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "me noopener noreferrer" : undefined}
                    className="flex items-center rounded-full px-2 py-[5px] text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-brand-x"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <a
          href="#overview"
          className="text-small text-subtle transition-colors hover:text-text"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
