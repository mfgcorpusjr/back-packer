import { navLinks, socialLinks } from "@/data";

export default function DesktopMenu() {
  return (
    <>
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map(({ id, text, href }) => (
          <a
            key={id}
            href={href}
            className="transition-colors hover:text-teal-500 duration-300"
          >
            {text}
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-4">
        {socialLinks.map(({ id, logo: Logo, href }) => (
          <a
            key={id}
            href={href}
            target="_blank"
            className="text-2xl transition-colors hover:text-teal-500 duration-300"
          >
            <Logo />
          </a>
        ))}
      </div>
    </>
  );
}
