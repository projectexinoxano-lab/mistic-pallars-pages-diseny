import { LegendCard } from "./LegendCard";

export function FeaturedLegends() {
  const featuredLegends = [
    {
      title: "La Dama Blanca del Castell",
      description: "Una misteriosa figura femenina apareix cada nit de lluna plena recorrent els murs del castell medieval. Els habitants del poble asseguren haver-la vist durant generacions.",
      location: "Castell de Montjuïc",
      category: "Fantasmes",
      date: "Segle XIV",
      image: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      featured: true
    },
    {
      title: "El Tresor dels Pirates",
      description: "Segons la llegenda, un vaixell pirata va amagar el seu tresor en una cova secreta a la costa. Molts han intentat trobar-lo, però cap hi ha aconseguit.",
      location: "Cala Montjoi",
      category: "Tresors",
      date: "Segle XVII",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      featured: true
    },
    {
      title: "L'Arbre dels Desitjos",
      description: "Un roure centenari on, segons la tradició, si fas un desig sincér i lligues una cinta al seus brancs, aquest es complirà abans d'un any.",
      location: "Bosc de Valldoreix",
      category: "Màgia",
      date: "Tradició ancestral",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      featured: true
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Llegendes Destacades
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descobreix les històries més fascinants i misterioses del nostre territori. 
            Cada llegenda té la seva pròpia màgia i secrets per desvelar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredLegends.map((legend, index) => (
            <LegendCard
              key={index}
              title={legend.title}
              description={legend.description}
              location={legend.location}
              category={legend.category}
              date={legend.date}
              image={legend.image}
              featured={legend.featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
}