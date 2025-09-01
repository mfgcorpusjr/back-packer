import { navLinks, socialLinks } from "@/data";

export default function Footer() {
  return (
    <div className="bg-black">
      <section className="section py-20 space-y-6">
        <div className="flex gap-4 justify-center">
          {navLinks.map((navLink) => (
            <a
              key={navLink.id}
              href={navLink.href}
              className="text-white transition-colors hover:text-cyan-500 duration-300"
            >
              {navLink.text}
            </a>
          ))}
        </div>

        <div className="flex gap-10 justify-center">
          {socialLinks.map(({ id, logo: Logo, href }) => (
            <a key={id} href={href} target="_blank">
              <Logo className="text-white text-3xl transition-colors hover:text-cyan-500 duration-300" />
            </a>
          ))}
        </div>

        <div className="text-white text-sm text-center">
          BackPacker | Travel Tours
        </div>
      </section>
    </div>
  );
}
