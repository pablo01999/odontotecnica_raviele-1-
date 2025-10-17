
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/header";
import { 
  Smile, 
  Cpu, 
  Wrench, 
  Star, 
  Phone, 
  Clock, 
  MapPin,
  ChevronRight,
  Award,
  Users,
  Microscope
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Eccellenza nel Laboratorio{" "}
                  <span className="text-blue-600">Odontotecnico</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Tecnologie avanzate e competenza artigianale al servizio del vostro sorriso. 
                  Specializziamo in estetica, implanto protesi e soluzioni digitali.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/servizi">
                    Scopri i Nostri Servizi
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contatti">Contattaci Ora</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://www.freuding.com/wp-content/uploads/2020/01/1980x1000_image_10.jpg"
                  alt="Laboratorio odontotecnico moderno con attrezzature all'avanguardia"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating Stats Card */}
              <Card className="absolute -bottom-6 -left-6 bg-white shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Award className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">15+</div>
                      <div className="text-sm text-gray-600">Anni di Esperienza</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://blog.pro-craft.com/hubfs/Youtube%20Thumbnail%20-%20Fundamentals%205.png"
                  alt="Mirko Raviele al lavoro nel laboratorio"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Mirko Raviele
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Con oltre 15 anni di esperienza nel settore odontotecnico, guido il nostro 
                  laboratorio con passione e dedizione per l'eccellenza. La mia missione è 
                  fornire soluzioni protesiche di altissima qualità che ridanno il sorriso 
                  ai nostri pazienti.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Microscope className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Precisione</div>
                    <div className="text-sm text-gray-600">Dettagli perfetti</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Clienti</div>
                    <div className="text-sm text-gray-600">500+ soddisfatti</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">I Nostri Servizi</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Offriamo una gamma completa di servizi odontotecnici utilizzando 
              tecnologie all'avanguardia e materiali di prima qualità.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Estetica Service */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="relative aspect-video rounded-lg overflow-hidden mb-6 shadow-md">
                  <Image
                    src="https://theperfectsmilekc.com/wp-content/uploads/2022/06/Porcelain-Veneer-Smile-Spotlight.png"
                    alt="Faccette estetiche e sbiancamento dentale"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Smile className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Estetica</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Faccette, corone estetiche e soluzioni per un sorriso perfetto 
                  con materiali ceramici di ultima generazione.
                </p>
                <Button asChild variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Link href="/servizi#estetica">Scopri di Più</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Implanto Protesi Service */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="relative aspect-video rounded-lg overflow-hidden mb-6 shadow-md">
                  <Image
                    src="https://eurodentalcenter.com/wp-content/uploads/2024/04/Crown-or-Bridge.webp"
                    alt="Protesi su impianti e corone"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Wrench className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Implanto Protesi</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Protesi fisse e mobili su impianti con tecnologie CAD/CAM 
                  per risultati duraturi e funzionali.
                </p>
                <Button asChild variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Link href="/servizi#implanto">Scopri di Più</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Digitale Service */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="relative aspect-video rounded-lg overflow-hidden mb-6 shadow-md">
                  <Image
                    src="https://www.savinadental.com/wp-content/uploads/2022/05/iTero%C2%AE-3D-Scanner-for-Dental-Treatments-in-Malta-savina-dental-clinics.png"
                    alt="Scanner 3D e tecnologie digitali"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Cpu className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Digitale</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Scanner 3D, progettazione digitale e stampa 3D per protesi 
                  precise e tempi di consegna ridotti.
                </p>
                <Button asChild variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Link href="/servizi#digitale">Scopri di Più</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="space-y-6 text-white">
            <h2 className="text-3xl font-bold">
              Pronto a Migliorare il Tuo Sorriso?
            </h2>
            <p className="text-xl opacity-90">
              Contattaci per una consulenza personalizzata sui nostri servizi odontotecnici.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contatti">
                  <Phone className="mr-2 h-5 w-5" />
                  Contattaci
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/dashboard">
                  Carica File STL
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center space-y-3">
              <div className="bg-blue-100 p-4 rounded-full">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Indirizzo</h3>
                <p className="text-gray-600">Via Casilina km 111.800, Arce</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center space-y-3">
              <div className="bg-blue-100 p-4 rounded-full">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Orari</h3>
                <p className="text-gray-600">Lunedì-Venerdì 9:00-17:00</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center space-y-3">
              <div className="bg-blue-100 p-4 rounded-full">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Seguici</h3>
                <p className="text-gray-600">@odontotecnicaraviele</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Smile className="h-6 w-6" />
              <span className="text-lg font-semibold">Odontotecnica Raviele</span>
            </div>
            <p className="text-gray-400">
              Laboratorio Odontotecnico Professionale - Via Casilina km 111.800, Arce
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
