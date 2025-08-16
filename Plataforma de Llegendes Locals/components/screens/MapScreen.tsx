import { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { MapPin, List, Navigation, Filter } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface MapScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function MapScreen({ onNavigate }: MapScreenProps) {
  const [selectedLegend, setSelectedLegend] = useState<any>(null);
  const [showList, setShowList] = useState(false);

  const legends = [
    {
      id: 1,
      title: "La Dama Blanca",
      location: "Castell de Montjuïc",
      category: "Fantasmes",
      coordinates: { lat: 41.3634, lng: 2.1660 },
      image: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Una misteriosa figura femenina apareix cada nit de lluna plena."
    },
    {
      id: 2,
      title: "El Tresor dels Pirates",
      location: "Cala Montjoi",
      category: "Tresors",
      coordinates: { lat: 41.4200, lng: 2.2500 },
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Un vaixell pirata va amagar el seu tresor en una cova secreta."
    },
    {
      id: 3,
      title: "L'Arbre dels Desitjos",
      location: "Bosc de Valldoreix",
      category: "Màgia",
      coordinates: { lat: 41.3900, lng: 2.1300 },
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Un roure centenari on pots fer realitat els teus desitjos."
    }
  ];

  return (
    <div className="screen relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-serif font-bold text-primary">
            Mapa de Llegendes
          </h1>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowList(!showList)}
              className={showList ? "bg-primary text-primary-foreground" : ""}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 relative pt-20">
        {/* Map Placeholder */}
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Mapa del territori"
            className="w-full h-full object-cover opacity-80"
          />
          
          {/* Legend markers */}
          {legends.map((legend, index) => (
            <button
              key={legend.id}
              onClick={() => setSelectedLegend(legend)}
              className="absolute w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg hover:scale-110 transition-transform"
              style={{
                left: `${20 + (index * 30)}%`,
                top: `${30 + (index * 20)}%`
              }}
            >
              <MapPin className="w-5 h-5" />
            </button>
          ))}

          {/* Map controls */}
          <div className="absolute bottom-20 right-4 flex flex-col gap-2">
            <Button size="sm" className="w-10 h-10 rounded-full p-0">
              <Navigation className="w-4 h-4" />
            </Button>
            <div className="bg-background/90 backdrop-blur-sm rounded-lg p-2 flex flex-col gap-1">
              <Button variant="outline" size="sm" className="w-8 h-8 p-0">+</Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0">-</Button>
            </div>
          </div>
        </div>

        {/* Legend popup */}
        {selectedLegend && (
          <div className="absolute bottom-4 left-4 right-4 z-30">
            <div className="android-card p-4 bg-card border border-border">
              <div className="flex gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={selectedLegend.image}
                    alt={selectedLegend.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-medium text-primary mb-1">
                    {selectedLegend.title}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-3 h-3" />
                    <span>{selectedLegend.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {selectedLegend.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {selectedLegend.category}
                    </Badge>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedLegend(null)}
                      >
                        Tancar
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => onNavigate('legend-detail', selectedLegend)}
                      >
                        Veure detall
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legends list sidebar */}
      {showList && (
        <div className="absolute top-0 right-0 w-80 h-full bg-background border-l border-border z-10 overflow-y-auto">
          <div className="p-4 border-b border-border">
            <h2 className="font-serif font-semibold">Llegendes properes</h2>
            <p className="text-sm text-muted-foreground">{legends.length} ubicacions</p>
          </div>
          
          <div className="p-2">
            {legends.map((legend) => (
              <button
                key={legend.id}
                onClick={() => {
                  setSelectedLegend(legend);
                  setShowList(false);
                }}
                className="w-full p-3 rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={legend.image}
                      alt={legend.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-primary truncate">
                      {legend.title}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {legend.location}
                    </p>
                    <Badge variant="outline" className="text-xs mt-1">
                      {legend.category}
                    </Badge>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}