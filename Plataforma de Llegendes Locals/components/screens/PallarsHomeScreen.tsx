import { useState } from "react";
import { Button } from "../ui/button";
import { MapPin, Navigation, Star, Clock } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion } from "motion/react";

interface PallarsHomeScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function PallarsHomeScreen({ onNavigate }: PallarsHomeScreenProps) {
  const [userLocation] = useState({ lat: 42.4140, lng: 0.9870 }); // Centre Pallars

  const nearbyLegends = [
    {
      id: 1,
      title: "El Drac de la Noguera",
      location: "Tremp, Pallars Jussà",
      distance: "2.3 km",
      category: "Criatures",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      description: "Una bèstia llegendària que habitava les aigües del riu Noguera.",
      rating: 4.8,
      coordinates: { lat: 42.1650, lng: 0.8950 }
    },
    {
      id: 2,
      title: "La Dama del Llac Sant Maurici",
      location: "Espot, Pallars Sobirà",
      distance: "8.7 km",
      category: "Fantasmes",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      description: "Una misteriosa figura femenina que apareix en les aigües cristal·lines.",
      rating: 4.9,
      coordinates: { lat: 42.5833, lng: 0.9833 }
    },
    {
      id: 3,
      title: "El Tresor de les Mines",
      location: "Salàs de Pallars, Pallars Jussà",
      distance: "5.1 km",
      category: "Tresors",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      description: "Or amagat pels miners en les galeries subterrànies.",
      rating: 4.6,
      coordinates: { lat: 42.2833, lng: 0.9167 }
    }
  ];

  return (
    <div className="screen bg-background">
      {/* Header amb logo */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-pallars-green p-4 pb-2"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-pallars-cream rounded-full flex items-center justify-center">
              <span className="text-lg font-serif font-bold text-pallars-green">M</span>
            </div>
            <div>
              <h1 className="text-lg font-serif font-bold text-pallars-cream">
                Mistic Pallars
              </h1>
              <p className="text-xs text-pallars-cream/80">Llegendes dels Pirineus</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-pallars-cream hover:bg-pallars-cream/10"
          >
            <Navigation className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>

      {/* Mapa del Pallars */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative h-64 mx-4 mt-4 rounded-lg overflow-hidden bg-gradient-to-br from-green-100 to-blue-100"
      >
        {/* Mapa base del Pallars */}
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt="Mapa del Pallars Jussà i Sobirà"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay per indicar zona Pallars */}
        <div className="absolute inset-0 bg-pallars-green/20"></div>
        
        {/* Posició usuari */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse shadow-lg"></div>
          <div className="w-8 h-8 bg-blue-500/20 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
        </div>

        {/* Pins de llegendes */}
        {nearbyLegends.map((legend, index) => (
          <button
            key={legend.id}
            onClick={() => onNavigate('legend-detail', legend)}
            className="absolute w-8 h-8 bg-pallars-brown rounded-full flex items-center justify-center text-pallars-cream shadow-lg hover:scale-110 transition-transform"
            style={{
              left: `${30 + (index * 25)}%`,
              top: `${25 + (index * 20)}%`
            }}
          >
            <MapPin className="w-4 h-4" />
          </button>
        ))}

        {/* Controls del mapa */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <Button 
            size="sm" 
            className="w-8 h-8 p-0 bg-pallars-cream text-pallars-green hover:bg-pallars-cream/90"
            onClick={() => onNavigate('map')}
          >
            +
          </Button>
          <Button 
            size="sm" 
            className="w-8 h-8 p-0 bg-pallars-cream text-pallars-green hover:bg-pallars-cream/90"
          >
            -
          </Button>
        </div>

        {/* Etiqueta zona */}
        <div className="absolute bottom-4 left-4 bg-pallars-green/90 backdrop-blur-sm rounded-lg px-3 py-2">
          <p className="text-xs font-medium text-pallars-cream">
            Radi 10 km · Pallars Jussà i Sobirà
          </p>
        </div>
      </motion.div>

      {/* Llegendes properes */}
      <div className="p-4">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-between mb-4"
        >
          <h2 className="text-xl font-serif font-semibold text-pallars-green">
            Llegendes properes
          </h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('legends')}
            className="text-pallars-brown hover:bg-pallars-brown/10"
          >
            Veure totes
          </Button>
        </motion.div>

        <div className="space-y-3">
          {nearbyLegends.map((legend, index) => (
            <motion.div
              key={legend.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + (index * 0.1) }}
              onClick={() => onNavigate('legend-detail', legend)}
              className="pallars-card cursor-pointer hover:shadow-lg transition-all"
            >
              <div className="flex space-x-3">
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={legend.image}
                    alt={legend.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-serif font-medium text-pallars-green truncate">
                      {legend.title}
                    </h3>
                    <div className="flex items-center space-x-1 ml-2">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">{legend.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{legend.location}</span>
                    <span>•</span>
                    <span>{legend.distance}</span>
                  </div>
                  
                  <p className="text-sm text-foreground/80 line-clamp-2 mb-2">
                    {legend.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-pallars-brown/10 text-pallars-brown px-2 py-1 rounded-full">
                      {legend.category}
                    </span>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>5 min</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}