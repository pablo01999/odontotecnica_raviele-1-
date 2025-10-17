
import Image from "next/image";
import { Header } from "@/components/header";
import { ContactForm } from "@/components/contact-form";
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail,
  Instagram,
  Navigation
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ContattiPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              <span className="text-blue-600">Contattaci</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Siamo sempre disponibili per rispondere alle vostre domande e 
              fornire consulenze personalizzate sui nostri servizi odontotecnici.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Invia un Messaggio
                </h2>
                <p className="text-gray-600">
                  Compila il form sottostante e ti ricontatteremo entro 24 ore.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Informazioni di Contatto
                </h2>
              </div>

              <div className="space-y-6">
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Indirizzo</h3>
                        <p className="text-gray-600">
                          Via Casilina km 111.800<br />
                          Arce (FR), Italia
                        </p>
                        <Button variant="outline" size="sm" className="mt-3">
                          <Navigation className="h-4 w-4 mr-2" />
                          Ottieni Indicazioni
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <Clock className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Orari di Apertura</h3>
                        <div className="space-y-1 text-gray-600">
                          <p>Lunedì - Venerdì: 9:00 - 17:00</p>
                          <p>Sabato e Domenica: Chiuso</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <Instagram className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Social Media</h3>
                        <p className="text-gray-600 mb-3">
                          Seguici su Instagram per vedere i nostri lavori più recenti
                        </p>
                        <Button asChild variant="outline" size="sm">
                          <a 
                            href="https://instagram.com/odontotecnicaraviele" 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <Instagram className="h-4 w-4 mr-2" />
                            @odontotecnicaraviele
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Professional Image */}
              <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://ameldental.com/wp-content/uploads/2020/06/02-min-scaled-e1592552627573.jpg"
                  alt="Studio odontotecnico moderno con attrezzature professionali"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Come Raggiungerci
            </h2>
            <p className="text-gray-600">
              Il nostro laboratorio si trova in una posizione facilmente raggiungibile lungo la Via Casilina.
            </p>
          </div>
          
          {/* Embedded Google Map */}
          <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48388.03771910451!2d13.51396!3d41.63197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f0c88c9e7b123%3A0x2b0e1c8e4d3a5f7!2sVia%20Casilina%2C%20Arce%20FR%2C%20Italy!5e0!3m2!1sen!2sus!4v1621234567890!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mappa - Odontotecnica Raviele"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
