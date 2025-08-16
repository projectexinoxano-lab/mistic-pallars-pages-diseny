import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MapPin, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LegendCardProps {
  title: string;
  description: string;
  location: string;
  category: string;
  date?: string;
  image: string;
  featured?: boolean;
}

export function LegendCard({ 
  title, 
  description, 
  location, 
  category, 
  date, 
  image,
  featured = false 
}: LegendCardProps) {
  return (
    <Card className={`group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${featured ? 'border-2 border-secondary' : ''}`}>
      <div className="relative overflow-hidden rounded-t-lg">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {featured && (
          <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
            Destacada
          </Badge>
        )}
        <Badge 
          variant="secondary" 
          className="absolute top-3 right-3 bg-primary/80 text-primary-foreground"
        >
          {category}
        </Badge>
      </div>
      
      <CardHeader>
        <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {location}
          </div>
          {date && (
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {date}
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <CardDescription className="text-base leading-relaxed">
          {description}
        </CardDescription>
      </CardContent>
      
      <CardFooter>
        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          Llegir més
        </Button>
      </CardFooter>
    </Card>
  );
}