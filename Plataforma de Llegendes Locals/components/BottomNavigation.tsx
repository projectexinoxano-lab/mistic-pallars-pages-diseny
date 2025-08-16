import { Home, BookOpen, Map as MapIcon, Mail } from "lucide-react";

interface BottomNavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

export function BottomNavigation({ currentScreen, onScreenChange }: BottomNavigationProps) {
  const navItems = [
    {
      id: "home",
      label: "Inici",
      icon: Home,
    },
    {
      id: "legends",
      label: "Llegendes",
      icon: BookOpen,
    },
    {
      id: "map",
      label: "Mapa",
      icon: MapIcon,
    },
    {
      id: "contact",
      label: "Contacte",
      icon: Mail,
    },
  ];

  return (
    <div className="bottom-nav">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onScreenChange(item.id)}
            className={`flex flex-col items-center justify-center gap-1 touch-target rounded-lg transition-colors ${
              isActive 
                ? "text-primary bg-primary/10" 
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            <Icon size={20} />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}