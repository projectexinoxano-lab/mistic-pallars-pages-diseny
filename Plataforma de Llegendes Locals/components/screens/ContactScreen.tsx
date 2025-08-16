import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function ContactScreen() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Missatge enviat correctament!");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="screen">
      {/* Header */}
      <div className="p-6 pb-0">
        <h1 className="text-2xl font-serif font-bold text-primary mb-2">
          Contacte
        </h1>
        <p className="text-muted-foreground mb-6">
          Tens alguna pregunta o vols compartir una nova llegenda?
        </p>
      </div>

      {/* Contact Info */}
      <div className="px-6 mb-6">
        <div className="android-card space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-primary">Email</h3>
              <p className="text-muted-foreground">info@llegendes.cat</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-primary">Telèfon</h3>
              <p className="text-muted-foreground">+34 666 777 888</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-primary">Adreça</h3>
              <p className="text-muted-foreground">
                Plaça Major, 1<br />
                08000 Barcelona
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="px-6">
        <div className="android-card">
          <h2 className="font-serif font-semibold text-primary mb-4">
            Envia'ns un missatge
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-primary">
                Nom complet
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="El teu nom"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="mt-1 android-card border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-primary">
                Correu electrònic
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="nom@exemple.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="mt-1 android-card border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="message" className="text-primary">
                Missatge
              </Label>
              <Textarea
                id="message"
                placeholder="Escriu el teu missatge aquí..."
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="mt-1 min-h-32 android-card border-border resize-none"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full android-button"
              size="lg"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar missatge
            </Button>
          </form>
        </div>
      </div>

      {/* Additional Info */}
      <div className="px-6 py-6">
        <div className="android-card bg-muted/30 border-0">
          <h3 className="font-serif font-semibold text-primary mb-2">
            Vols contribuir?
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Si coneixes alguna llegenda del territori que no aparegui a l'aplicació, 
            ens encantaria sentir-la. El nostre objectiu és preservar i compartir 
            totes les històries que formen part del nostre patrimoni cultural.
          </p>
        </div>
      </div>
    </div>
  );
}