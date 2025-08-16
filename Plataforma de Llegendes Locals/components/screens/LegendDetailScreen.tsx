import { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Play, Pause, Heart, Star, Share2, MapPin, Calendar, Volume2, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion } from "motion/react";

interface LegendDetailScreenProps {
  legend: any;
  onNavigate: (screen: string, data?: any) => void;
}

export function LegendDetailScreen({ legend, onNavigate }: LegendDetailScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [showFullText, setShowFullText] = useState(false);

  const fullText = `${legend.description}

En el cor del Pallars, aquesta llegenda ha passat de generació en generació, transmetent els valors i les creences del nostre poble.

Els antics habitants d'aquestes terres sabien que la natura amagava secrets profunds, i aquesta història n'és un exemple perfecte. Cada element del paisatge, des dels cims més alts fins als valls més amagats, té la seva pròpia màgia i misteri.

La tradició oral ha conservat aquests relats durant segles, i ara, gràcies a la tecnologia, podem continuar compartint aquesta riquesa cultural amb les noves generacions i amb tots aquells que vulguin descobrir l'ànima autèntica del Pallars.`;

  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying);
    // Aquí s'implementaria la reproducció d'àudio real
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleRating = (rating: number) => {
    setUserRating(rating);
  };

  const handleShare = () => {
    // Implementar funcionalitat de compartir
    alert("Llegenda compartida!");
  };

  const handleViewOnMap = () => {
    onNavigate('map', { focusLegend: legend });
  };

  return (
    <div className="screen bg-background">
      {/* Header image */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative h-64 overflow-hidden"
      >
        <ImageWithFallback
          src={legend.image}
          alt={legend.title}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
        
        {/* Header controls */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('legends')}
            className="bg-black/20 text-white hover:bg-black/40 backdrop-blur-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleFavorite}
              className={`bg-black/20 backdrop-blur-sm ${
                isFavorite ? 'text-red-400' : 'text-white'
              } hover:bg-black/40`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleShare}
              className="bg-black/20 text-white hover:bg-black/40 backdrop-blur-sm"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <Badge className="bg-pallars-brown text-pallars-cream border-0 mb-2">
            {legend.categoryLabel}
          </Badge>
          <h1 className="text-2xl font-serif font-bold text-white mb-2">
            {legend.title}
          </h1>
          <div className="flex items-center space-x-4 text-white/80 text-sm">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{legend.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{legend.date}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="p-4">
        {/* Rating */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{legend.rating}</span>
            <span className="text-muted-foreground text-sm">(127 valoracions)</span>
          </div>
          
          {/* User rating */}
          <div className="flex items-center space-x-1">
            <span className="text-sm text-muted-foreground mr-2">Valora:</span>
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => handleRating(rating)}
                className="p-1"
              >
                <Star 
                  className={`w-4 h-4 ${
                    rating <= userRating 
                      ? 'fill-yellow-400 text-yellow-400' 
                      : 'text-gray-300'
                  }`} 
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          <Button 
            onClick={handlePlayAudio}
            className={`pallars-button ${isPlaying ? 'secondary' : ''} flex items-center justify-center space-x-2`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <Volume2 className="w-4 h-4" />
            <span>{isPlaying ? 'Pausa àudio' : 'Escolta àudio'}</span>
          </Button>
          
          <Button 
            onClick={() => setShowFullText(!showFullText)}
            variant="outline"
            className="border-pallars-green text-pallars-green hover:bg-pallars-green/10 flex items-center justify-center space-x-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>{showFullText ? 'Resum' : 'Text complet'}</span>
          </Button>
        </motion.div>

        {/* Text content */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <h2 className="text-lg font-serif font-semibold text-pallars-green mb-3">
            La llegenda
          </h2>
          
          <div className="prose prose-sm max-w-none">
            <p className="text-foreground leading-relaxed">
              {showFullText ? fullText : legend.description}
            </p>
          </div>
        </motion.div>

        {/* Map location button */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <Button 
            onClick={handleViewOnMap}
            variant="outline"
            className="w-full border-pallars-brown text-pallars-brown hover:bg-pallars-brown/10 flex items-center justify-center space-x-2"
          >
            <MapPin className="w-4 h-4" />
            <span>Veure ubicació al mapa</span>
          </Button>
        </motion.div>

        {/* Related legends */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-lg font-serif font-semibold text-pallars-green mb-3">
            Llegendes relacionades
          </h3>
          
          <div className="space-y-3">
            {[
              {
                id: 99,
                title: "El Misteri de la Cova Pintada",
                location: "Soriguera, Pallars Sobirà",
                image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
              },
              {
                id: 98,
                title: "Els Esperits del Bosc d'Àreu",
                location: "Àreu, Pallars Sobirà", 
                image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
              }
            ].map((relatedLegend) => (
              <div
                key={relatedLegend.id}
                onClick={() => onNavigate('legend-detail', relatedLegend)}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={relatedLegend.image}
                    alt={relatedLegend.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-pallars-green truncate">
                    {relatedLegend.title}
                  </h4>
                  <p className="text-sm text-muted-foreground truncate">
                    {relatedLegend.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}