import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";

function KaggleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M18.8 23.6c-.02.27-.15.4-.4.4h-3.03c-.17 0-.33-.08-.46-.24l-5.07-6.45-1.41 1.35v4.94c0 .27-.13.4-.4.4H5.68c-.27 0-.4-.13-.4-.4V.4c0-.27.13-.4.4-.4h2.35c.27 0 .4.13.4.4v14.13l6.03-6.1c.15-.15.31-.23.48-.23h3.14c.18 0 .3.08.35.23.06.16.04.28-.04.36l-6.36 6.16 6.64 8.29c.1.12.13.24.09.36z" />
    </svg>
  );
}

const items = [
  { href: site.links.github, label: "GitHub", icon: <Github size={17} /> },
  { href: site.links.linkedin, label: "LinkedIn", icon: <Linkedin size={17} /> },
  { href: site.links.kaggle, label: "Kaggle", icon: <KaggleIcon /> },
  { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={17} /> },
];

export default function SocialIcons() {
  return (
    <div className="flex items-center gap-2.5">
      {items.map((i) => (
        <a
          key={i.label}
          href={i.href}
          aria-label={i.label}
          title={i.label}
          className="icon-btn"
          {...(i.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {i.icon}
        </a>
      ))}
    </div>
  );
}
