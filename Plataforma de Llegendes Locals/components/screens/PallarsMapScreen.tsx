import { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { MapPin, Navigation, ZoomIn, ZoomOut, Layers, ArrowLeft, Filter } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion } from "motion/react";

interface PallarsMapScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  focusLegend?: any;
}

export function PallarsMapScreen({ onNavigate, focusLegend }: PallarsMapScreenProps) {
  const [selectedLegend, setSelectedLegend] = useState(focusLegend || null);
  const [showFilters, setShowFilters] = useState(false);
  const [activeCategory, setActiveCategory] = useState("totes");

  const legends = [
    {
      id: 1,
      title: "El Drac de la Noguera",
      location: "Tremp, Pallars Jussà",
      category: "Criatures",
      coordinates: { lat: 42.1650, lng: 0.8950 },
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Una bèstia llegendària que habitava les aigües del riu Noguera.",
      color: "#8B5A3C" // Marró per criatures
    },
    {
      id: 2,
      title: "La Dama del Llac Sant Maurici",
      location: "Espot, Pallars Sobirà",
      category: "Fantasmes",
      coordinates: { lat: 42.5833, lng: 0.9833 },
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Una misteriosa figura femenina que apareix reflexada en les aigües.",
      color: "#6B7280" // Gris per fantasmes
    },
    {
      id: 3,
      title: "El Tresor de les Mines",
      location: "Salàs de Pallars, Pallars Jussà",
      category: "Tresors",
      coordinates: { lat: 42.2833, lng: 0.9167 },
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Or amagat pels miners en les galeries subterrànies.",
      color: "#D97706" // Daurat per tresors
    },
    {
      id: 4,
      title: "Aigües Encantades de Gerber",
      location: "Gerber, Pallars Sobirà",
      category: "Màgia",
      coordinates: { lat: 42.4140, lng: 0.9870 },
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Les fonts sagrades que curen qualsevol malaltia.",
      color: "#7C3AED" // Violeta per màgia
    },
    {
      id: 5,
      title: "El Comte Arnau de Llessui",
      location: "Llessui, Pallars Sobirà",
      category: "Fantasmes",
      coordinates: { lat: 42.4500, lng: 1.0000 },
      image: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "L'esperit del llegendari comte que cavalca eternament.",
      color: "#6B7280"
    }
  ];

  const categories = [
    { id: "totes", label: "Totes", color: "#3E4E3F" },
    { id: "Criatures", label: "Criatures", color: "#8B5A3C" },
    { id: "Fantasmes", label: "Fantasmes", color: "#6B7280" },
    { id: "Tresors", label: "Tresors", color: "#D97706" },
    { id: "Màgia", label: "Màgia", color: "#7C3AED" }
  ];

  const filteredLegends = activeCategory === "totes" 
    ? legends 
    : legends.filter(legend => legend.category === activeCategory);

  return (
    <div className="screen-full bg-background">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-pallars-green/95 backdrop-blur-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('home')}
              className="text-pallars-cream hover:bg-pallars-cream/10 p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-lg font-serif font-bold text-pallars-cream">
                Mapa del Pallars
              </h1>
              <p className="text-xs text-pallars-cream/80">
                {filteredLegends.length} llegendes · Jussà i Sobirà
              </p>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="text-pallars-cream hover:bg-pallars-cream/10"
          >
            <Filter className="w-5 h-5" />
          </Button>
        </div>

        {/* Filtres de categoria */}
        {showFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mt-3 overflow-hidden"
          >
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}
                  className={`whitespace-nowrap flex-shrink-0 ${
                    activeCategory === category.id 
                      ? "bg-pallars-cream text-pallars-green" 
                      : "border-pallars-cream text-pallars-cream hover:bg-pallars-cream/10"
                  }`}
                >
                  <div 
                    className="w-2 h-2 rounded-full mr-2"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  {category.label}
                </Button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Mapa principal */}
      <div className="relative w-full h-full pt-20 bg-gradient-to-br from-green-50 to-blue-50">
        {/* Imatge de fons del mapa del Pallars */}
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Mapa detallat del Pallars Jussà i Sobirà"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay per delimitar zona Pallars */}
        <div className="absolute inset-0 bg-pallars-green/10"></div>
        
        {/* Pins de llegendes */}
        {filteredLegends.map((legend, index) => (
          <motion.button
            key={legend.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedLegend(legend)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-all duration-200 z-10"
            style={{
              left: `${25 + (index * 15)}%`,
              top: `${30 + (index * 12)}%`
            }}
          >
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ring-2 ring-white"
              style={{ backgroundColor: legend.color }}
            >
              <MapPin className="w-5 h-5" />
            </div>
            
            {/* Label del pin */}
            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 text-xs font-medium text-pallars-green whitespace-nowrap shadow-md">
              {legend.title}
            </div>
          </motion.button>
        ))}

        {/* Controls del mapa */}
        <div className="absolute bottom-24 right-4 flex flex-col space-y-2 z-20">
          <Button 
            size="sm" 
            className="w-10 h-10 p-0 bg-pallars-cream text-pallars-green hover:bg-pallars-cream/90 shadow-lg"
          >
            <Navigation className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            className="w-10 h-10 p-0 bg-pallars-cream text-pallars-green hover:bg-pallars-cream/90 shadow-lg"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            className="w-10 h-10 p-0 bg-pallars-cream text-pallars-green hover:bg-pallars-cream/90 shadow-lg"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            className="w-10 h-10 p-0 bg-pallars-cream text-pallars-green hover:bg-pallars-cream/90 shadow-lg"
          >
            <Layers className="w-4 h-4" />
          </Button>
        </div>

        {/* Llegenda del mapa */}
        <div className="absolute bottom-24 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg z-20">
          <h3 className="font-serif font-semibold text-pallars-green text-sm mb-2">
            Llegenda
          </h3>
          <div className="space-y-1">
            {categories.slice(1).map((category) => (
              <div key={category.id} className="flex items-center space-x-2 text-xs">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                ></div>
                <span className="text-pallars-green">{category.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Popup de llegenda seleccionada */}
        {selectedLegend && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-4 left-4 right-4 z-30"
          >
            <div className="bg-white rounded-lg p-4 shadow-xl border border-gray-200">
              <div className="flex gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={selectedLegend.image}
                    alt={selectedLegend.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-medium text-pallars-green mb-1">
                    {selectedLegend.title}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-3 h-3" />
                    <span>{selectedLegend.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {selectedLegend.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge 
                      className="text-xs border-0"
                      style={{ 
                        backgroundColor: `${selectedLegend.color}20`,
                        color: selectedLegend.color 
                      }}
                    >
                      {selectedLegend.category}
                    </Badge>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedLegend(null)}
                        className="text-xs"
                      >
                        Tancar
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => onNavigate('legend-detail', selectedLegend)}
                        className="text-xs bg-pallars-green text-pallars-cream"
                      >
                        Veure detall
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}