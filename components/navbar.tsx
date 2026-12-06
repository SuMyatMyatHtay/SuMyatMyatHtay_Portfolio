"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "../data/portfolio";
import ThemeToggle from "./theme-toggle";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="portfolio-header">
      <div className="section-frame portfolio-nav">
        <Link href="/" className="portfolio-brand">Sera<span>.</span></Link>
        <nav aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="portfolio-nav-actions">
          <a className="portfolio-resume-link" href="/SuMyatMyatHtay_Resume.pdf" download aria-label="Download résumé PDF">
            <Download size={16} aria-hidden="true" /> Résumé
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
