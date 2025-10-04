import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Logo } from "../ui/logo";

export function Footer() {
  const socialLinks = [<Facebook key="fb" />, <Twitter key="tw" />, <Instagram key="ig" />, <Youtube key="yt" />];
  const footerLinks = [
    "Audio Description",
    "Help Center",
    "Gift Cards",
    "Media Center",
    "Investor Relations",
    "Jobs",
    "Terms of Use",
    "Privacy",
    "Legal Notices",
    "Cookie Preferences",
    "Corporate Information",
    "Contact Us",
  ];

  return (
    <footer className="border-t bg-background/50 text-muted-foreground mt-16">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center gap-4 mb-6">
          <Logo className="text-3xl" />
          <div className="flex gap-4 ml-auto">
            {socialLinks.map((icon, index) => (
              <Link href="#" key={index} className="hover:text-foreground transition-colors">
                {icon}
              </Link>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-sm">
          {footerLinks.map((link) => (
            <Link href="#" key={link} className="hover:text-foreground transition-colors">
              {link}
            </Link>
          ))}
        </div>
        <div className="mt-8 text-xs">
          © {new Date().getFullYear()} NeonFlix, Inc.
        </div>
      </div>
    </footer>
  );
}
