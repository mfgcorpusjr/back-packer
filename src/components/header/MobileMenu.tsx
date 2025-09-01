import { navLinks, socialLinks } from "@/data";

export default function MobileMenu() {
  return (
    <div className="md:hidden w-full mt-4 space-y-4">
      <div className="text-center">
        {navLinks.map(({ id, text, href }) => (
          <a
            key={id}
            href={href}
            className="block bg-gray-50 p-2 transition-colors hover:bg-gray-100 hover:text-teal-500 duration-300"
          >
            {text}
          </a>
        ))}
      </div>

      <div className="md:hidden flex justify-center gap-8">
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
    </div>
  );
}
