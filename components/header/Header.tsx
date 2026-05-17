"use client";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import MobileMenu from "../mobileMenu/MobileMenu";

const Header = () => {
  const navLinks = [
    {
      href: "/",
      label: "Ana Səhifə",
    },
    {
      href: "/places",
      label: "Məkanlar",
    },
    {
      href: "/history",
      label: "Tarix",
    },
    {
      href: "/about",
      label: "Haqqımızda",
    },
  ];
  const pathname = usePathname();
  return (
    <header>
      <div className="flex items-center justify-between px-container-margin py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 ">
          <span className="md:hidden">
            <MobileMenu />
          </span>
          <span className="text-primary font-headline-md text-headline-md tracking-tight">
            Lankaran Guide
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link, index) => (
            <Link
              className={`font-['Geist'] text-[14px] leading-[20px] tracking-[0.01em] font-[500] text-[#012d1d] ${pathname === link.href && "border-b border-[#012d1d]"}`}
              key={index}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <div>
            <Bell />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
