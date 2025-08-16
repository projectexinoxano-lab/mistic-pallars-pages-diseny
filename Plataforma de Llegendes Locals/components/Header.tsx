import { Button } from "./ui/button";
import { Menu, Globe } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-serif font-bold text-primary">
              Llegendes
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Llegendes
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Mapa
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Contacte
            </a>
            <Button variant="outline" size="sm" className="ml-4">
              <Globe className="w-4 h-4 mr-2" />
              CA
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Llegendes
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Mapa
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Contacte
              </a>
              <Button variant="outline" size="sm" className="w-fit">
                <Globe className="w-4 h-4 mr-2" />
                CA
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}