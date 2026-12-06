import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { navItems, socials } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="section-frame">
        <div className="portfolio-footer-main">
          <div>
            <h2>Say hello</h2>
            <p>Have a question about my work or an idea for a project?</p>
            <a className="portfolio-link" href={socials[0].href}><Mail size={16} /> {socials[0].value}</a>
          </div>
          <nav aria-label="Footer navigation">
            {navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/#my-story">About me</Link>
            <a href={socials[1].href}>LinkedIn <ArrowUpRight size={14} /></a>
          </nav>
        </div>
        <p className="portfolio-footer-credit">© 2026 Su Myat Myat Htay</p>
      </div>
    </footer>
  );
}
