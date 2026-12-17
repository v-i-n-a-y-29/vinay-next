import type { SVGProps } from "react";

function Svg({
  children,
  ...props
}: SVGProps<SVGSVGElement> & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function TechIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key.includes("next")) {
    return (
      <Svg>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9 15.5V8.5l7.5 9.5" />
        <path d="M15 8.5v4.5" />
      </Svg>
    );
  }

  if (key.includes("react")) {
    return (
      <Svg>
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </Svg>
    );
  }

  if (key.includes("node")) {
    return (
      <Svg>
        <path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5z" />
        <path d="M9.5 14.5v-5l5 5v-5" />
      </Svg>
    );
  }

  if (key.includes("express")) {
    return (
      <Svg>
        <path d="M4 8h7M4 12h5.5M4 16h7" />
        <path d="m14 9 6 6M20 9l-6 6" />
      </Svg>
    );
  }

  if (key.includes("mongo")) {
    return (
      <Svg>
        <path d="M12 2.5c3.5 3.8 5 7.2 5 10.5a5 5 0 0 1-10 0c0-3.3 1.5-6.7 5-10.5z" />
        <path d="M12 11v10.5" />
      </Svg>
    );
  }

  if (key.includes("postgres")) {
    return (
      <Svg>
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </Svg>
    );
  }

  if (key.includes("redis")) {
    return (
      <Svg>
        <path d="m12 3 8 4-8 4-8-4 8-4z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 17 8 4 8-4" />
      </Svg>
    );
  }

  if (key.includes("python")) {
    return (
      <Svg>
        <path d="M12 3h3.5A2.5 2.5 0 0 1 18 5.5V9a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 0 6 14v3.5A2.5 2.5 0 0 0 8.5 20H12" />
        <path d="M8.5 11.5V6A3 3 0 0 1 11.5 3" />
        <path d="M15.5 12.5V18a3 3 0 0 1-3 3" />
        <circle cx="10.5" cy="6" r=".8" fill="currentColor" stroke="none" />
        <circle cx="13.5" cy="18" r=".8" fill="currentColor" stroke="none" />
      </Svg>
    );
  }

  if (key.includes("gemini")) {
    return (
      <Svg>
        <path d="M12 2.5c.8 5 4.5 8.7 9.5 9.5-5 .8-8.7 4.5-9.5 9.5-.8-5-4.5-8.7-9.5-9.5 5-.8 8.7-4.5 9.5-9.5z" />
      </Svg>
    );
  }

  if (key.includes("langchain")) {
    return (
      <Svg>
        <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15" />
      </Svg>
    );
  }

  if (key.includes("faiss")) {
    return (
      <Svg>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m20 20-4.2-4.2" />
        <path d="M8.5 11h5M11 8.5v5" />
      </Svg>
    );
  }

  if (key === "rag" || key.includes("agentic") || key.includes("gen ai")) {
    return (
      <Svg>
        <rect x="4" y="4" width="6" height="6" rx="1.5" />
        <rect x="14" y="4" width="6" height="6" rx="1.5" />
        <rect x="9" y="14" width="6" height="6" rx="1.5" />
        <path d="M7 10v2.5h5V14M17 10v2.5h-5" />
      </Svg>
    );
  }

  if (key.includes("aws") || key.includes("bedrock")) {
    return (
      <Svg>
        <path d="M6.5 16.5A4.5 4.5 0 0 1 7 7.6a5.5 5.5 0 0 1 10.6 1.5A3.8 3.8 0 0 1 17.5 16.5H6.5z" />
      </Svg>
    );
  }

  if (key.includes("fastapi")) {
    return (
      <Svg>
        <circle cx="12" cy="12" r="9" />
        <path d="m13 6.5-4.5 6.5H12l-1 4.5 4.5-6.5H12l1-4.5z" />
      </Svg>
    );
  }

  if (key.includes("docker")) {
    return (
      <Svg>
        <path d="M3 13.5h15.5c1.5 0 2.5-1 2.5-2.5 0-.8-.4-1.5-1-2-.6.4-1.2.8-1.5 1.5H3v3z" />
        <path d="M5 10.5V8h3v2.5M8 10.5V8h3v2.5M11 10.5V8h3v2.5M8 8V5.5h3V8" />
        <path d="M3.5 13.5c.8 3.5 3.8 5.5 8 5.5 4.5 0 7.5-2.2 8.8-5.5" />
      </Svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <Svg>
        <path d="M5 9.5c1.2-2.8 3.4-4 6.2-3.5 2 .4 3 1.8 4 2.8 1.2 1.2 2.4 1.6 3.8.7-1.2 2.8-3.4 4-6.2 3.5-2-.4-3-1.8-4-2.8-1.2-1.2-2.4-1.6-3.8-.7z" />
        <path d="M5 15.5c1.2-2.8 3.4-4 6.2-3.5 2 .4 3 1.8 4 2.8 1.2 1.2 2.4 1.6 3.8.7-1.2 2.8-3.4 4-6.2 3.5-2-.4-3-1.8-4-2.8-1.2-1.2-2.4-1.6-3.8-.7z" />
      </Svg>
    );
  }

  if (key.includes("ejs") || key.includes("html")) {
    return (
      <Svg>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
      </Svg>
    );
  }

  if (key.includes("rest") || key.includes("socket")) {
    return (
      <Svg>
        <path d="M7 16V8m0 0-3 3m3-3 3 3" />
        <path d="M17 8v8m0 0-3-3m3 3 3-3" />
      </Svg>
    );
  }

  if (key.includes("typescript")) {
    return (
      <Svg>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M8 10h4M10 10v6" />
        <path d="M16.5 11.2c0-.7-.6-1.2-1.4-1.2s-1.4.5-1.4 1.2c0 1.6 2.9 1.1 2.9 2.9 0 .8-.7 1.4-1.6 1.4s-1.5-.5-1.6-1.2" />
      </Svg>
    );
  }

  if (key.includes("javascript")) {
    return (
      <Svg>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M10.5 10v4.3a1.7 1.7 0 0 1-3.2.7" />
        <path d="M16.5 11.2c0-.7-.6-1.2-1.4-1.2s-1.4.5-1.4 1.2c0 1.6 2.9 1.1 2.9 2.9 0 .8-.7 1.4-1.6 1.4s-1.5-.5-1.6-1.2" />
      </Svg>
    );
  }

  if (key.includes("java")) {
    return (
      <Svg>
        <path d="M6 12h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4z" />
        <path d="M15 13h2a2 2 0 0 1 0 4h-2" />
        <path d="M9 5c-.8 1 .8 2 0 3M12 4c-.8 1 .8 2 0 3" />
      </Svg>
    );
  }

  // Fallback clean code/terminal icon
  return (
    <Svg>
      <path d="m7 8 4 4-4 4M13 16h4" />
    </Svg>
  );
}
