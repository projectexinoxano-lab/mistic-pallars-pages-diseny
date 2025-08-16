import { Button } from "./ui/button";
import { ArrowRight, MapPin, BookOpen, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DiscoverTerritory() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Paisatge del territori amb pobles antics"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-6 border border-border">
              <div className="text-center">
                <div className="text-3xl font-serif font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Llegendes</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                Descobreix el
                <span className="text-secondary block">
                  Nostre Territori
                </span>
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Un territori ric en història i tradicions, on cada pedra, cada camí 
                i cada racó té una història per explicar. Les nostres llegendes són 
                el testimoni viu d'un passat que continua present en la memòria col·lectiva.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                    Exploració Interactiva
                  </h3>
                  <p className="text-muted-foreground">
                    Navega pel mapa interactiu i descobreix llegendes ubicades en llocs específics del territori.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                    Històries Autèntiques
                  </h3>
                  <p className="text-muted-foreground">
                    Cada llegenda ha estat recollida i preservada per mantenir viva la tradició oral del nostre poble.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                    Comunitat Activa
                  </h3>
                  <p className="text-muted-foreground">
                    Forma part d'una comunitat que valora i preserva el patrimoni cultural immaterial.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Explora el Mapa
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Veure Totes les Llegendes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}