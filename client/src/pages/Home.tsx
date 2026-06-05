import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Phone, Mail, Clock, Users, Utensils, Calendar } from "lucide-react";
import { useState } from "react";

/**
 * Alba Marina Sport Club - Mediterranean Modern Elegance Design
 * 
 * Design Philosophy:
 * - Luminous simplicity with organic geometry
 * - Palette: Ocean blue (#0066CC), warm sand, coral accents
 * - Typography: Playfair Display for titles, Inter for body
 * - Layout: Asymmetric hero, cascading sections with wave dividers
 * - Animations: Fluid transitions, scroll reveals, ripple effects
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState("tariffe");

  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
              AM
            </div>
            <span className="font-display text-xl font-bold text-primary">Alba Marina</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#acquapark" className="text-sm font-medium hover:text-primary transition-colors">Acquapark</a>
            <a href="#tennis" className="text-sm font-medium hover:text-primary transition-colors">Tennis</a>
            <a href="#sport" className="text-sm font-medium hover:text-primary transition-colors">Sport</a>
            <a href="#ristorazione" className="text-sm font-medium hover:text-primary transition-colors">Ristorazione</a>
            <a href="#contatti" className="text-sm font-medium hover:text-primary transition-colors">Contatti</a>
          </nav>
          <Button className="hidden md:flex bg-accent hover:bg-accent/90 text-white rounded-full px-6">
            Prenota Ora
          </Button>
        </div>
      </header>

      {/* Hero Section - Acquapark */}
      <section id="acquapark" className="pt-32 pb-20 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Image - Left */}
            <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663454950049/Zdrsh2E85EQMWpZBtCaUx9/hero-acquapark-bqfBdDQa8TpT2E66Ujfnjw.webp"
                alt="Alba Marina Acquapark"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Hero Content - Right */}
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-primary mb-4 leading-tight">
                  Acquapark Estivo
                </h1>
                <p className="text-lg text-muted-foreground">
                  Immergiti in un'oasi di divertimento e relax nel cuore del Biellese. Due piscine cristalline, tre idroscivoli emozionanti e spazi wellness per tutta la famiglia.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">6 giugno - 6 settembre 2026</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">Lun-Ven: 10:00-19:00 | Sab-Dom: 09:00-20:00</span>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-base font-semibold">
                Scopri Tariffe
              </Button>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <svg className="w-full h-20 mt-20 text-muted" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Acquapark Details */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary mb-3">Due Piscine</h3>
              <p className="text-muted-foreground">Piscine esterne ampie e accoglienti, perfette per nuotare, rilassarsi e divertirsi in famiglia.</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary mb-3">Tre Idroscivoli</h3>
              <p className="text-muted-foreground">Due scivoli per adulti e uno dedicato ai bambini. Emozioni e divertimento garantiti!</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary mb-3">Wellness & Relax</h3>
              <p className="text-muted-foreground">Vasche idromassaggio, tavoli ping-pong e aree relax per una giornata perfetta.</p>
            </Card>
          </div>

          {/* Tariffe Section */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="font-display text-3xl font-bold text-primary mb-8">Tariffe Stagione 2026</h2>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-muted/30">
                <TabsTrigger value="tariffe">Tariffe Giornaliere</TabsTrigger>
                <TabsTrigger value="pomeridiano">Pomeridiano</TabsTrigger>
                <TabsTrigger value="family">Family Pack</TabsTrigger>
              </TabsList>

              <TabsContent value="tariffe" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 border-2 border-primary/20 rounded-lg hover:border-primary transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">Adulti</p>
                    <p className="font-display text-3xl font-bold text-primary">€14,00</p>
                  </div>
                  <div className="p-6 border-2 border-accent/20 rounded-lg hover:border-accent transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">Bambini (4-13 anni)</p>
                    <p className="font-display text-3xl font-bold text-accent">€9,00</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="pomeridiano" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 border-2 border-primary/20 rounded-lg hover:border-primary transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">Adulti (dopo le 14:00)</p>
                    <p className="font-display text-3xl font-bold text-primary">€10,00</p>
                  </div>
                  <div className="p-6 border-2 border-accent/20 rounded-lg hover:border-accent transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">Ridotti (dopo le 14:00)</p>
                    <p className="font-display text-3xl font-bold text-accent">€6,00-€7,00</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="family" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-6 border-2 border-primary/20 rounded-lg hover:border-primary transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">2 Adulti + 1 Bambino</p>
                    <p className="font-display text-3xl font-bold text-primary">€35,00</p>
                  </div>
                  <div className="p-6 border-2 border-primary/20 rounded-lg hover:border-primary transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">2 Adulti + 2 Bambini</p>
                    <p className="font-display text-3xl font-bold text-primary">€38,00</p>
                  </div>
                  <div className="p-6 border-2 border-primary/20 rounded-lg hover:border-primary transition-colors">
                    <p className="text-sm text-muted-foreground mb-2">2 Adulti + 3 Bambini</p>
                    <p className="font-display text-3xl font-bold text-primary">€45,00</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Wave Divider */}
        <svg className="w-full h-20 mt-20 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 Q300,100 600,50 T1200,50 L1200,0 L0,0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Tennis Section */}
      <section id="tennis" className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content - Left */}
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-5xl font-bold text-primary mb-4">Circolo Tennis Biella</h2>
                <p className="text-lg text-muted-foreground">
                  La sede ufficiale del Circolo Tennis Biella dal 2018. Un punto di riferimento per principianti e giocatori esperti, con strutture moderne e maestri qualificati.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-primary">Maestro Stefano Veronese</h3>
                <p className="text-muted-foreground">
                  Maestro Nazionale dal 1991, diplomato IDEF e insegnante di Scienze Motorie. Responsabile di tutti i corsi di tennis.
                </p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Contatta il Maestro: 335.5225079
                </Button>
              </div>
            </div>

            {/* Image - Right */}
            <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663454950049/Zdrsh2E85EQMWpZBtCaUx9/hero-tennis-VvVNQ3qbG9HkVoPbZEVo2k.webp"
                alt="Circolo Tennis Biella"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Campi da Tennis */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <Card className="p-8 border-0 shadow-lg">
              <h3 className="font-display text-2xl font-bold text-primary mb-3">3 Campi Terra Battuta</h3>
              <p className="text-muted-foreground">Campi all'aperto in terra battuta, perfetti per l'allenamento tradizionale.</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg">
              <h3 className="font-display text-2xl font-bold text-primary mb-3">2 Campi Indoor</h3>
              <p className="text-muted-foreground">Campi in sintetico/resina al coperto per giocare in qualsiasi condizione meteo.</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg">
              <h3 className="font-display text-2xl font-bold text-primary mb-3">1 Campo Polivalente</h3>
              <p className="text-muted-foreground">Campo tennis/calcio a 5 indoor per versatilità massima.</p>
            </Card>
          </div>

          {/* Corsi */}
          <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
            <h3 className="font-display text-3xl font-bold text-primary mb-6">Corsi di Tennis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-lg text-primary mb-3">Per Ragazzi e Ragazze</h4>
                <p className="text-muted-foreground mb-4">
                  Corsi dedicati dai 5 ai 19 anni, tenuti dal Maestro Veronese nel periodo scolastico (autunno-primavera).
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg text-primary mb-3">Corsi Gratuiti di Prova</h4>
                <p className="text-muted-foreground">
                  Offriamo prove gratuite agli studenti che desiderano avvicinarsi per la prima volta a questo sport.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <svg className="w-full h-20 mt-20 text-muted" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Sport Section */}
      <section id="sport" className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="font-display text-5xl font-bold text-primary mb-16 text-center">Multisport Arena</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            {/* Beach Volley */}
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663454950049/Zdrsh2E85EQMWpZBtCaUx9/hero-beach-volley-S9QBRTftKonVnCGBVgPQ3k.webp"
                alt="Beach Volley"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="space-y-6">
              <h3 className="font-display text-4xl font-bold text-primary">Beach Volley</h3>
              <p className="text-lg text-muted-foreground">
                Tre campi da beach volley su sabbia per partite tra amici e allenamenti sotto il sole. Un'esperienza autentica di sport estivo nel cuore del Biellese.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                Prenota Campo
              </Button>
            </div>
          </div>

          {/* Pickleball & Basket */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 border-0 shadow-lg">
              <h3 className="font-display text-2xl font-bold text-primary mb-4">Pickleball</h3>
              <p className="text-muted-foreground mb-6">
                Ospitamo le attività di Pickleball Biella, uno sport in forte crescita. Prove gratuite con racchette fornite e squadre per tornei come la Coppa Italia (Road to Roma).
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 w-full">
                Scopri Pickleball
              </Button>
            </Card>

            <Card className="p-8 border-0 shadow-lg">
              <h3 className="font-display text-2xl font-bold text-primary mb-4">Basket</h3>
              <p className="text-muted-foreground mb-6">
                Un campo da basket moderno per allenamenti, partite amichevoli e tornei. Perfetto per giocatori di tutte le età e livelli.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 w-full">
                Prenota Campo
              </Button>
            </Card>
          </div>
        </div>

        {/* Wave Divider */}
        <svg className="w-full h-20 mt-20 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 Q300,100 600,50 T1200,50 L1200,0 L0,0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Ristorazione & Eventi */}
      <section id="ristorazione" className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <h2 className="font-display text-5xl font-bold text-primary">Ristorazione & Eventi</h2>
              <p className="text-lg text-muted-foreground">
                Due ristoranti interni per una ristorazione quotidiana di qualità. Pranzi veloci, cene raffinate e location storica per eventi privati, feste e cerimonie.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Utensils className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg text-primary mb-1">Ristoranti Moderni</h4>
                    <p className="text-muted-foreground">Cucina tradizionale e piatti contemporanei in un'atmosfera accogliente.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Calendar className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg text-primary mb-1">Location per Eventi</h4>
                    <p className="text-muted-foreground">Spazi eleganti per matrimoni, compleanni, cene aziendali e serate a tema.</p>
                  </div>
                </div>
              </div>

              <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 py-6 text-base font-semibold">
                Prenota Evento
              </Button>
            </div>

            {/* Image */}
            <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663454950049/Zdrsh2E85EQMWpZBtCaUx9/hero-ristorazione-MaxNhATmAVzV7fhxz5Nouu.webp"
                alt="Ristorazione Alba Marina"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Staff */}
          <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">Responsabile Piscine ed Eventi</h3>
            <p className="text-lg text-muted-foreground">
              <strong>Matteo Mosca</strong> - Istruttore di fitness, personal trainer e responsabile della gestione piscine e dell'organizzazione eventi. Con esperienza decennale nel settore, garantisce il massimo della qualità in ogni aspetto.
            </p>
          </div>
        </div>

        {/* Wave Divider */}
        <svg className="w-full h-20 mt-20 text-muted" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Contatti Section */}
      <section id="contatti" className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="font-display text-5xl font-bold text-primary mb-16 text-center">Contatti & Informazioni</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-8 border-0 shadow-lg text-center">
              <MapPin className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-primary mb-2">Indirizzo</h3>
              <p className="text-muted-foreground text-sm">Via Cristoforo Colombo 33, 13855 Valdengo (BI)</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg text-center">
              <Phone className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-primary mb-2">Telefono</h3>
              <p className="text-muted-foreground text-sm">015.881125</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg text-center">
              <Mail className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-primary mb-2">Email</h3>
              <p className="text-muted-foreground text-sm">info@albamarina.org</p>
            </Card>

            <Card className="p-8 border-0 shadow-lg text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-primary mb-2">Social</h3>
              <p className="text-muted-foreground text-sm">Facebook, Instagram, YouTube</p>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-white">
            <h3 className="font-display text-3xl font-bold mb-4">Pronto per l'avventura?</h3>
            <p className="text-lg mb-8 opacity-90">Scopri tutte le attività e prenota la tua giornata perfetta a Alba Marina.</p>
            <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 text-base font-semibold">
              Visita il Sito Ufficiale
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-display text-lg font-bold mb-4">Alba Marina</h4>
              <p className="text-sm opacity-80">Una meta storica del divertimento, dello sport e del relax nel Biellese.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4 uppercase tracking-wide">Attività</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#acquapark" className="hover:opacity-100 transition-opacity">Acquapark</a></li>
                <li><a href="#tennis" className="hover:opacity-100 transition-opacity">Tennis</a></li>
                <li><a href="#sport" className="hover:opacity-100 transition-opacity">Sport</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4 uppercase tracking-wide">Servizi</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#ristorazione" className="hover:opacity-100 transition-opacity">Ristorazione</a></li>
                <li><a href="#ristorazione" className="hover:opacity-100 transition-opacity">Eventi</a></li>
                <li><a href="#contatti" className="hover:opacity-100 transition-opacity">Contatti</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4 uppercase tracking-wide">Orari</h4>
              <p className="text-sm opacity-80">
                Lun-Ven: 10:00-19:00<br />
                Sab-Dom: 09:00-20:00<br />
                <span className="text-xs">Giugno-Settembre</span>
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2026 Alba Marina Sport Club. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
