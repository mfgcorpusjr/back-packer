import { useState } from "react";
import { IoReorderThreeSharp } from "react-icons/io5";

import DesktopMenu from "@/components/header/DesktopMenu";
import MobileMenu from "@/components/header/MobileMenu";

export default function Header() {
  const [isMobileNav, setIsMobileNav] = useState(false);

  const handleToggleMobileNav = () => setIsMobileNav((prev) => !prev);

  return (
    <header className="fixed top-0 left-0 right-0 z-10 bg-white shadow">
      <nav className="max-w-6xl mx-auto p-4 flex justify-between items-center flex-wrap">
        <a href="#" className="text-2xl font-bold">
          Back<span className="text-teal-500">Packer</span>
        </a>

        <DesktopMenu />

        <IoReorderThreeSharp
          onClick={handleToggleMobileNav}
          className="md:hidden text-2xl transition-colors hover:text-teal-500 duration-300 cursor-pointer"
        />

        {isMobileNav && <MobileMenu />}
      </nav>
    </header>
  );
}
