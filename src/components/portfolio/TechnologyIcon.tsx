type TechnologyIconProps = {
  id: string;
};

const iconColors: Record<string, string> = {
  html: "#e34f26",
  css: "#1572b6",
  javascript: "#f7df1e",
  typescript: "#3178c6",
  react: "#61dafb",
  nextjs: "#f5f5f5",
  tailwind: "#38bdf8",
  "react-toastify": "#e74c3c",
  daisyui: "#1ad1a5",
  heroui: "#7828c8",
  "better-auth": "#f5f5f5",
  mongodb: "#47a248",
  nodejs: "#83cd29",
  express: "#f5f5f5",
  git: "#f05032",
  github: "#f5f5f5",
  vscode: "#33a9dc",
};

export default function TechnologyIcon({ id }: TechnologyIconProps) {
  const color = iconColors[id] ?? "#c5ff00";

  if (id === "react") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.7"
        >
          <ellipse cx="16" cy="16" rx="13" ry="5" />
          <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" />
        </g>
        <circle cx="16" cy="16" r="2" fill={color} />
      </svg>
    );
  }

  if (id === "tailwind") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M5 13c2-5 5.7-7.5 11-7.5 8 0 8.5 6 12 7-2 5-5.7 7.5-11 7.5-8 0-8.5-6-12-7Zm-1 9c2-5 5.7-7.5 11-7.5 8 0 8.5 6 12 7-2 5-5.7 7.5-11 7.5-8 0-8.5-6-12-7Z"
          fill={color}
          transform="translate(0 -2)"
        />
      </svg>
    );
  }

  if (id === "daisyui") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M16 3.5c2.2 0 3.2 3.2 3.2 6.1 1.5-2.5 4-4.4 5.9-3.3 1.9 1.1.7 4.2-1.3 6.3 2.8-1 6-.6 6 1.6s-3.2 3.2-6 3.2c2.1 2.1 3.3 5.2 1.4 6.3-1.9 1.1-4.5-.8-6-3.3 0 2.9-1 6.1-3.2 6.1s-3.2-3.2-3.2-6.1c-1.5 2.5-4 4.4-5.9 3.3-1.9-1.1-.7-4.2 1.3-6.3-2.8 0-6-.9-6-3.1s3.2-3.2 6-3.2C6.1 9 4.9 5.9 6.8 4.8c1.9-1.1 4.5.8 6 3.3 0-2.9 1-4.6 3.2-4.6Z"
          fill={color}
        />
        <circle cx="16" cy="16" r="3.1" fill="#101010" />
      </svg>
    );
  }

  if (id === "mongodb") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M16 3.5c-1.1 3.2-7.4 8.3-7.4 15.1 0 4.8 2.7 8.1 6.6 9.1l.8 2.1.8-2.1c3.9-1 6.6-4.3 6.6-9.1C23.4 11.8 17.1 6.7 16 3.5Z"
          fill={color}
        />
        <path d="M16 10v17" fill="none" stroke="#f5f5f3" strokeWidth="1.2" />
      </svg>
    );
  }

  if (id === "heroui") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M7 6.5h3.5v7.8h11V6.5H25v19h-3.5v-8H10.5v8H7v-19Z"
          fill={color}
        />
        <circle cx="16" cy="4.5" r="1.5" fill={color} />
      </svg>
    );
  }

  if (id === "better-auth") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M16 3.5 27 8v7.1c0 6.8-4.4 11.2-11 13.4C9.4 26.3 5 21.9 5 15.1V8l11-4.5Z"
          fill="none"
          stroke={color}
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M12.5 15.2a3.5 3.5 0 1 1 6.1 2.3l3.2 3.2h-3v2h-2v-2l-2.7-2.7a3.5 3.5 0 0 1-1.6-2.8Z"
          fill={color}
        />
        <circle cx="15.9" cy="15.2" r=".8" fill="#101010" />
      </svg>
    );
  }

  if (id === "html" || id === "css") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M6 3h20l-2 23-8 3-8-3L6 3Z"
          fill={color}
          opacity=".9"
        />
        <path d="M16 6v20l6-2 1.5-18H16Z" fill="#fff" opacity=".18" />
        {id === "html" ? (
          <path
            d="M10.5 10.5h11l-1 11-4.5 1.5-4.5-1.5-.5-5h3l.2 2.2 1.8.6 1.8-.6.2-2.2h-7l-.5-5Z"
            fill="#fff"
            opacity=".95"
          />
        ) : (
          <path
            d="M10 10.5h12l-1 11-5 1.7-5-1.7-.5-5h3l.2 2.2 2.3.8 2.3-.8.3-3H11l-.3-3h8.8l.2-1.2h-10l.3-1Z"
            fill="#fff"
            opacity=".95"
          />
        )}
      </svg>
    );
  }

  if (id === "javascript" || id === "typescript") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <rect
          fill={color}
          height="25"
          rx="2"
          width="25"
          x="3.5"
          y="3.5"
        />
        {id === "javascript" ? (
          <path
            d="M13 9v11c0 3-1.2 4.5-3.7 4.5-1.5 0-2.7-.7-3.3-1.8l2.1-1.3c.3.5.7.8 1.2.8.7 0 1-.5 1-1.7V9h2.7Zm9.8 6.2c2.2.8 3.5 2.1 3.5 4.3 0 3-2.2 5-5.8 5-2.4 0-4.5-.9-5.7-2.6l2-1.7c.8 1.1 1.9 1.7 3.4 1.7 1.7 0 2.7-.7 2.7-1.9 0-1.1-.6-1.7-2.5-2.4l-.9-.3c-2.1-.8-3.3-2-3.3-4 0-2.5 1.9-4.5 5-4.5 2.1 0 3.7.7 4.8 2.1l-1.9 1.6c-.7-.8-1.5-1.2-2.8-1.2-1.3 0-2.1.7-2.1 1.7 0 1.1.7 1.6 2.5 2.2l1.1.4Z"
            fill="#151515"
          />
        ) : (
          <path
            d="M7 11V8h18v3h-7.5v13h-3V11H7Zm15.5 10.1c1.1 1.1 2.5 1.6 4.2 1.6 2.2 0 3.6-1 3.6-2.7 0-1.5-.8-2.2-2.8-3l-1.2-.5c-2.2-.9-3.4-2.1-3.4-4.3 0-2.8 2.2-4.7 5.4-4.7 1.9 0 3.5.5 4.7 1.6l-1.7 2.1c-.8-.7-1.8-1.1-3-1.1-1.4 0-2.3.7-2.3 1.8 0 1.1.7 1.6 2.5 2.3l1.2.5c2.5 1 3.7 2.4 3.7 4.9 0 3.2-2.4 5.4-6.4 5.4-2.4 0-4.5-.8-5.9-2.2l1.4-1.7Z"
            fill="#fff"
          />
        )}
      </svg>
    );
  }

  if (id === "nextjs") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth="1.5" />
        <path d="M11 22V10l10 13V10" fill="none" stroke={color} strokeWidth="2" />
      </svg>
    );
  }

  if (id === "nodejs") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="m16 3 12 7v12l-12 7-12-7V10l12-7Z"
          fill="none"
          stroke={color}
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M10.5 19.5v-7l5.5-3 5.5 3v7l-5.5 3-5.5-3Zm5.5-7.5v7m-3.5-5.5 3.5 2 3.5-2"
          fill="none"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (id === "express") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M7 16h18M9 10.5h14M9 21.5h14M9 10.5 5.5 16 9 21.5m14-11 3.5 5.5-3.5 5.5"
          fill="none"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  if (id === "git") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path d="m16 3 13 13-13 13L3 16 16 3Z" fill={color} />
        <path
          d="M12 11v9m0-5h7v7m0-11v4"
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="10" r="2" fill="#fff" />
        <circle cx="12" cy="21" r="2" fill="#fff" />
        <circle cx="19" cy="10" r="2" fill="#fff" />
        <circle cx="19" cy="23" r="2" fill="#fff" />
      </svg>
    );
  }

  if (id === "github") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="M16 3a13 13 0 0 0-4.1 25.3c.7.1.9-.3.9-.7v-2.5c-3.7.8-4.5-1.6-4.5-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.9 1.1.1-.9.5-1.4.9-1.8-3-.3-6.1-1.5-6.1-6.6 0-1.5.5-2.7 1.3-3.7-.1-.3-.6-1.8.1-3.7 0 0 1.1-.4 3.7 1.4a12.7 12.7 0 0 1 6.7 0c2.6-1.8 3.7-1.4 3.7-1.4.7 1.9.3 3.4.1 3.7.8 1 1.3 2.2 1.3 3.7 0 5.1-3.1 6.3-6.1 6.6.5.4 1 1.2 1 2.4v3.8c0 .4.2.8.9.7A13 13 0 0 0 16 3Z"
          fill={color}
        />
      </svg>
    );
  }

  if (id === "vscode") {
    return (
      <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
        <path
          d="m23 3 6 2v22l-6 2-14-11 4-4L23 22V10l-10 8-4-4L23 3Z"
          fill={color}
        />
        <path d="m4 11 5-4 5 5-5 5-5-3v-3Z" fill="#80d8f7" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="technology-icon" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="12" fill="none" stroke={color} strokeWidth="2" />
      <path d="m10 20 6-11 6 11M12 17h8" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  );
}
