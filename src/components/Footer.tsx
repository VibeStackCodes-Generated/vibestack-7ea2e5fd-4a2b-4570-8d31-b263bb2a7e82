import { Instagram, Youtube, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <span className="text-xl font-black tracking-tight">
              MARCUS<span className="text-primary">COLE</span>
            </span>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              Elite fitness coaching for professionals who demand results. Based in NYC, coaching worldwide.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Youtube className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Linkedin className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Twitter className="h-4 w-4 text-muted-foreground" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Programs</h4>
            <ul className="space-y-2">
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">Executive Strength</a></li>
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">Nutrition Architecture</a></li>
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">Mindset & Recovery</a></li>
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">Corporate Wellness</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Marcus</a></li>
              <li><a href="#results" className="text-sm text-muted-foreground hover:text-primary transition-colors">Client Results</a></li>
              <li><a href="#testimonials" className="text-sm text-muted-foreground hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-muted-foreground">marcus@marcuscolefitness.com</span></li>
              <li><span className="text-sm text-muted-foreground">(212) 555-0147</span></li>
              <li><span className="text-sm text-muted-foreground">New York City, NY</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Marcus Cole Fitness. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
