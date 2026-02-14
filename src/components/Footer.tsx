
import { LogoIcon } from "./Icons";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { Linkedin, Twitter, Youtube, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="footer" className="bg-background border-t border-border mt-16">
      <div className="container py-16 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8">
          <a href="/" className="flex items-center gap-2 font-bold text-2xl">
            <LogoIcon />
            <span>LPT/One</span>
          </a>
          <div className="flex gap-4 text-muted-foreground">
            <a href="https://github.com/anisafifi/landing-page-template-one" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubLogoIcon className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
            <a href="https://www.linkedin.com/in/anisafifi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
            <a href="https://twitter.com/anisafifi" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
            <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Youtube className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-2">
            <h4 className="font-semibold text-base mb-2">Product</h4>
            <a href="#features" className="hover:text-primary transition-colors block">Features</a>
            <a href="#pricing" className="hover:text-primary transition-colors block">Pricing</a>
            <a href="#faq" className="hover:text-primary transition-colors block">FAQ</a>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-base mb-2">Company</h4>
            <a href="#about" className="hover:text-primary transition-colors block">About</a>
            <a href="#team" className="hover:text-primary transition-colors block">Team</a>
            <a href="#newsletter" className="hover:text-primary transition-colors block">Newsletter</a>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-base mb-2">Resources</h4>
            <a href="https://ui.shadcn.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block">Shadcn UI</a>
            <a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block">React</a>
            <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block">Tailwind CSS</a>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-base mb-2">Community</h4>
            <a href="https://github.com/anisafifi/landing-page-template-one" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block">GitHub</a>
            <a href="https://discord.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block">Discord</a>
            <a href="https://twitter.com/anisafifi" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block">Twitter</a>
          </div>
        </div>

        <div className="text-center text-xs text-muted-foreground pt-8 border-t border-border">
          &copy; {new Date().getFullYear()} LandingPage/One. Built by {" "}
          <a
            href="https://www.linkedin.com/in/anisafifi/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:opacity-80"
          >
            Anis Afifi
          </a>
          . All rights reserved.
        </div>
      </div>
    </footer>
  );
};
