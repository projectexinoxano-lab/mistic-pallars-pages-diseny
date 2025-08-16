import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Search, Filter, MapPin, Star, Calendar } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface LegendsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function LegendsScreen({ onNavigate }: LegendsScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("tots");

  const categories = [
    { id: "tots", label: "Tots" },
    { id: "fantasmes", label: "Fantasmes" },
    { id: "tresors", label: "Tresors" },
    { id: "magia", label: "Màgia" },
    { id: "criatures", label: "Criatures" }
  ];

  const legends = [
    {
      id: 1,
      title: "La Dama Blanca del Castell",
      description: "Una misteriosa figura femenina apareix cada nit de lluna plena als murs del castell medieval.",
      location: "Castell de Montjuïc",
      category: "fantasmes",
      categoryLabel: "Fantasmes",
      date: "Segle XIV",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      featured: true
    },
    {
      id: 2,
      title: "El Tresor dels Pirates",
      description: "Un vaixell pirata va amagar el seu tresor en una cova secreta de la costa.",
      location: "Cala Montjoi",
      category: "tresors",
      categoryLabel: "Tresors",
      date: "Segle XVII",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      featured: true
    },
    {
      id: 3,
      title: "L'Arbre dels Desitjos",
      description: "Un roure centenari on pots fer realitat els teus desitjos més sincers.",
      location: "Bosc de Valldoreix",
      category: "magia",
      categoryLabel: "Màgia",
      date: "Tradició ancestral",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      featured: false
    },
    {
      id: 4,
      title: "El Drac de la Vall",
      description: "Una bèstia llegendària que protegeix els secrets de la muntanya.",
      location: "Vall de Ribes",
      category: "criatures",
      categoryLabel: "Criatures",
      date: "Segle XII",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      featured: false
    }
  ];

  const filteredLegends = legends.filter(legend => {
    const matchesSearch = legend.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         legend.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "tots" || legend.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="screen">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-serif font-bold text-primary">
            Llegendes
          </h1>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Busca llegendes, llocs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 android-card border-border"
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="whitespace-nowrap flex-shrink-0"
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="px-6 pb-2">
        <p className="text-sm text-muted-foreground">
          {filteredLegends.length} {filteredLegends.length === 1 ? 'llegenda trobada' : 'llegendes trobades'}
        </p>
      </div>

      {/* Legends list */}
      <div className="px-6 space-y-4">
        {filteredLegends.map((legend) => (
          <div 
            key={legend.id} 
            className="android-card cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('legend-detail', legend)}
          >
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 relative">
                <ImageWithFallback
                  src={legend.image}
                  alt={legend.title}
                  className="w-full h-full object-cover"
                />
                {legend.featured && (
                  <Badge className="absolute top-1 left-1 text-xs bg-secondary text-secondary-foreground">
                    ★
                  </Badge>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-serif font-medium text-primary truncate">
                    {legend.title}
                  </h3>
                  <div className="flex items-center gap-1 ml-2">
                    <Star className="w-3 h-3 fill-secondary text-secondary" />
                    <span className="text-xs text-muted-foreground">{legend.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                  {legend.description}
                </p>
                
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{legend.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{legend.date}</span>
                  </div>
                </div>
                
                <div className="mt-2">
                  <Badge variant="secondary" className="text-xs">
                    {legend.categoryLabel}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredLegends.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-6">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-serif font-medium text-primary mb-2">
            Cap resultat trobat
          </h3>
          <p className="text-muted-foreground text-center">
            Prova amb una altra cerca o canvia els filtres
          </p>
        </div>
      )}
    </div>
  );
}