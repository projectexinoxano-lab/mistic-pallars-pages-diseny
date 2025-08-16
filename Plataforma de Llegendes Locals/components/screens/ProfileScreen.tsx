import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Share2, Settings, Star, MapPin, Calendar, Trophy, Heart, Eye } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion } from "motion/react";

interface ProfileScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const user = {
    name: "Maria Pallarès",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    level: 3,
    points: 1250,
    nextLevelPoints: 1500,
    progress: 83,
    memberSince: "Març 2023",
    totalLegends: 15,
    favoriteLegends: 8,
    ratingsGiven: 12
  };

  const recentLegends = [
    {
      id: 1,
      title: "El Drac de la Noguera",
      location: "Tremp, Pallars Jussà",
      visitedDate: "Fa 2 dies",
      rating: 5,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      title: "La Dama del Llac Sant Maurici",
      location: "Espot, Pallars Sobirà",
      visitedDate: "Fa 1 setmana",
      rating: 5,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 3,
      title: "Aigües Encantades de Gerber",
      location: "Gerber, Pallars Sobirà",
      visitedDate: "Fa 2 setmanes",
      rating: 4,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "Explorador Novell",
      description: "Primera llegenda visitada",
      icon: "🎯",
      unlocked: true
    },
    {
      id: 2,
      title: "Coneixedor del Pallars",
      description: "10 llegendes descobertes",
      icon: "📚",
      unlocked: true
    },
    {
      id: 3,
      title: "Crític Expert",
      description: "10 valoracions donades",
      icon: "⭐",
      unlocked: true
    },
    {
      id: 4,
      title: "Mestre de Llegendes",
      description: "Totes les llegendes visitades",
      icon: "👑",
      unlocked: false
    }
  ];

  const handleShare = () => {
    alert("Perfil compartit! 'Descobreix les llegendes del Pallars amb Mistic Pallars!'");
  };

  return (
    <div className="screen bg-background">
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-pallars-green p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-pallars-cream rounded-full flex items-center justify-center">
              <span className="text-sm font-serif font-bold text-pallars-green">M</span>
            </div>
            <h1 className="text-xl font-serif font-bold text-pallars-cream">
              El meu perfil
            </h1>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleShare}
              className="text-pallars-cream hover:bg-pallars-cream/10"
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-pallars-cream hover:bg-pallars-cream/10"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="p-4">
        {/* Perfil usuari */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="pallars-card mb-6"
        >
          <div className="flex items-start space-x-4">
            <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
              <ImageWithFallback
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-serif font-semibold text-pallars-green mb-1">
                {user.name}
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                Membre des de {user.memberSince}
              </p>
              
              {/* Nivell i progressió */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge className="bg-pallars-brown text-pallars-cream border-0">
                    Nivell {user.level}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {user.points}/{user.nextLevelPoints} punts
                  </span>
                </div>
                <Progress value={user.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {user.nextLevelPoints - user.points} punts per al següent nivell
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Estadístiques */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="pallars-card text-center border-0 bg-gradient-to-br from-pallars-green/5 to-pallars-green/10">
            <div className="w-8 h-8 bg-pallars-green rounded-full flex items-center justify-center mx-auto mb-2">
              <Eye className="w-4 h-4 text-pallars-cream" />
            </div>
            <p className="text-2xl font-bold text-pallars-green">{user.totalLegends}</p>
            <p className="text-xs text-muted-foreground">Visitades</p>
          </div>
          
          <div className="pallars-card text-center border-0 bg-gradient-to-br from-red-50 to-red-100">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <p className="text-2xl font-bold text-red-600">{user.favoriteLegends}</p>
            <p className="text-xs text-muted-foreground">Favorites</p>
          </div>
          
          <div className="pallars-card text-center border-0 bg-gradient-to-br from-yellow-50 to-yellow-100">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-4 h-4 text-white" />
            </div>
            <p className="text-2xl font-bold text-yellow-600">{user.ratingsGiven}</p>
            <p className="text-xs text-muted-foreground">Valoracions</p>
          </div>
        </motion.div>

        {/* Assoliments */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h3 className="text-lg font-serif font-semibold text-pallars-green mb-3">
            Assoliments
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`pallars-card border-0 ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-br from-green-50 to-green-100' 
                    : 'bg-gray-50 opacity-60'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">{achievement.icon}</div>
                  <h4 className={`font-medium mb-1 ${
                    achievement.unlocked ? 'text-pallars-green' : 'text-gray-400'
                  }`}>
                    {achievement.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {achievement.description}
                  </p>
                  {achievement.unlocked && (
                    <Badge className="mt-2 bg-green-500 text-white border-0 text-xs">
                      Desbloquejat
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Historial recent */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-serif font-semibold text-pallars-green">
              Visitades recentment
            </h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('legends')}
              className="text-pallars-brown hover:bg-pallars-brown/10"
            >
              Veure tot
            </Button>
          </div>
          
          <div className="space-y-3">
            {recentLegends.map((legend, index) => (
              <motion.div
                key={legend.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + (index * 0.1) }}
                onClick={() => onNavigate('legend-detail', legend)}
                className="pallars-card cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={legend.image}
                      alt={legend.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-pallars-green truncate">
                      {legend.title}
                    </h4>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{legend.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>{legend.visitedDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < legend.rating 
                                ? 'fill-yellow-400 text-yellow-400' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Botó compartir app */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <Button 
            onClick={handleShare}
            className="w-full pallars-button secondary flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Compartir Mistic Pallars</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}