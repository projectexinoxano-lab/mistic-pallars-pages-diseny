import { Button } from "../ui/button";
import { ArrowRight, Star, MapPin, Map as MapIcon } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const featuredLegends = [
    {
      id: 1,
      title: "La Dama Blanca",
      location: "Castell de Montjuïc",
      category: "Fantasmes",
      image: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.8
    },
    {
      id: 2,
      title: "El Tresor Perdut",
      location: "Cala Montjoi",
      category: "Tresors",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.6
    }
  ];

  return (
    <div className="screen">
      {/* Header */}
      <div className="p-6 pb-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-serif font-bold text-primary">
              Llegendes
            </h1>
            <p className="text-muted-foreground">Descobreix el nostre territori</p>
          </div>
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-semibold">L</span>
          </div>
        </div>
      </div>

      {/* Hero Card */}
      <div className="px-6 mb-6">
        <div className="android-card relative overflow-hidden bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-0">
          <div className="absolute inset-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Paisatge místic"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          <div className="relative p-6">
            <h2 className="text-xl font-serif font-bold mb-2">
              Explora 50+ Llegendes
            </h2>
            <p className="text-primary-foreground/80 mb-4">
              Històries màgiques del nostre patrimoni cultural
            </p>
            <Button 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => onNavigate("legends")}
            >
              Començar exploració
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-6">
        <h3 className="font-serif font-semibold mb-4">Accions ràpides</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            className="android-card flex flex-col items-center p-4 border-0 bg-card hover:bg-muted/50 transition-colors"
            onClick={() => onNavigate("map")}
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <MapIcon className="w-6 h-6 text-primary" />
            </div>
            <span className="font-medium">Veure Mapa</span>
          </button>
          
          <button 
            className="android-card flex flex-col items-center p-4 border-0 bg-card hover:bg-muted/50 transition-colors"
            onClick={() => onNavigate("legends")}
          >
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-2">
              <Star className="w-6 h-6 text-secondary" />
            </div>
            <span className="font-medium">Destacades</span>
          </button>
        </div>
      </div>

      {/* Featured Legends */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif font-semibold">Llegendes destacades</h3>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate("legends")}
          >
            Veure tot
          </Button>
        </div>
        
        <div className="space-y-3">
          {featuredLegends.map((legend) => (
            <div key={legend.id} className="android-card p-4">
              <div className="flex gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={legend.image}
                    alt={legend.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-medium text-primary truncate">
                    {legend.title}
                  </h4>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{legend.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-muted px-2 py-1 rounded-full">
                      {legend.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-secondary text-secondary" />
                      <span className="text-xs text-muted-foreground">{legend.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}