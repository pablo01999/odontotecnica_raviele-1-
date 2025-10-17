
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/header";
import { 
  Smile, 
  Cpu, 
  Wrench, 
  CheckCircle,
  ArrowRight,
  Clock,
  Award,
  Zap
} from "lucide-react";

export default function ServiziPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              I Nostri <span className="text-blue-600">Servizi</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluzioni odontotecniche complete con tecnologie all'avanguardia 
              per ogni esigenza protesica. Qualità, precisione e innovazione al vostro servizio.
            </p>
          </div>
        </div>
      </section>

      {/* Estetica Service */}
      <section id="estetica" className="py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Smile className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Estetica Dentale</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Creiamo sorrisi perfetti attraverso soluzioni estetiche avanzate. 
                Utilizziamo ceramiche di ultima generazione per risultati naturali 
                e duraturi che rispettano l'armonia del viso.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Faccette in ceramica ultrasottili</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Corone estetiche metal-free</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Intarsi e onlay in ceramica</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Ponti estetici con struttura in zirconia</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">5-7</div>
                  <div className="text-sm text-gray-600">Giorni lavorativi</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">10+</div>
                  <div className="text-sm text-gray-600">Anni garanzia</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://theperfectsmilekc.com/wp-content/uploads/2022/06/Porcelain-Veneer-Smile-Spotlight.png"
                  alt="Risultati estetici con faccette in ceramica"
                  fill
                  className="object-cover"
                />
              </div>
              <Card className="absolute -bottom-6 -right-6 bg-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Award className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Risultati</div>
                      <div className="text-sm text-gray-600">Eccellenti</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Implanto Protesi Service */}
      <section id="implanto" className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative lg:order-1">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://eurodentalcenter.com/wp-content/uploads/2024/04/Crown-or-Bridge.webp"
                  alt="Protesi su impianti e corone personalizzate"
                  fill
                  className="object-cover"
                />
              </div>
              <Card className="absolute -bottom-6 -left-6 bg-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Tempi</div>
                      <div className="text-sm text-gray-600">Rapidi</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6 lg:order-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Wrench className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Implanto Protesi</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Soluzioni protesiche avanzate su impianti per ripristinare 
                completamente la funzione masticatoria. Utilizziamo materiali 
                biocompatibili e tecnologie CAD/CAM per precisione ottimale.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Corone su impianti in zirconia</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Ponti fissi su impianti multipli</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Protesi ibride All-on-4 e All-on-6</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Abutment personalizzati</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">7-10</div>
                  <div className="text-sm text-gray-600">Giorni lavorativi</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-gray-600">Anni durata</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digitale Service */}
      <section id="digitale" className="py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Cpu className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Tecnologie Digitali</h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                All'avanguardia nella digitalizzazione del workflow protesico. 
                Scanner 3D, progettazione assistita e fresatura automatizzata 
                per risultati precisi e tempi ridotti.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Scanner intraorali e da banco</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Progettazione CAD 3D</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Fresatura CAM multi-asse</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Stampa 3D per guide chirurgiche</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">3-5</div>
                  <div className="text-sm text-gray-600">Giorni lavorativi</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">±10μm</div>
                  <div className="text-sm text-gray-600">Precisione</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://www.savinadental.com/wp-content/uploads/2022/05/iTero%C2%AE-3D-Scanner-for-Dental-Treatments-in-Malta-savina-dental-clinics.png"
                  alt="Scanner 3D e tecnologie di progettazione digitale"
                  fill
                  className="object-cover"
                />
              </div>
              <Card className="absolute -bottom-6 -right-6 bg-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Zap className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Velocità</div>
                      <div className="text-sm text-gray-600">Ottimale</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="space-y-6 text-white">
            <h2 className="text-3xl font-bold">
              Hai Bisogno di Una Consulenza?
            </h2>
            <p className="text-xl opacity-90">
              Contattaci per discutere delle tue esigenze protesiche specifiche.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contatti">
                Contattaci Ora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
