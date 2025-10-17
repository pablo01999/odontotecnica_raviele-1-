
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Header } from "@/components/header";
import { AdminFilesList } from "@/components/admin-files-list";
import { AdminStats } from "@/components/admin-stats";
import { ContactFormsList } from "@/components/contact-forms-list";
import { Settings, FileText, MessageSquare, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect("/auth/signin");
  }

  // Check if user is admin
  if ((session.user as any)?.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-full">
              <Settings className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Dashboard Amministrativa
              </h1>
              <p className="text-gray-600">
                Gestione file STL, clienti e comunicazioni - Odontotecnica Raviele
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="files" className="space-y-6">
          <TabsList className="grid w-full lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="files" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>File STL</span>
            </TabsTrigger>
            <TabsTrigger value="contacts" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>Messaggi</span>
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Statistiche</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="files" className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-900">
                  Gestione File STL
                </h2>
                <p className="text-gray-600 mt-1">
                  Visualizza, gestisci e aggiorna lo stato di tutti i file caricati dai clienti
                </p>
              </div>
              <AdminFilesList />
            </div>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-900">
                  Messaggi di Contatto
                </h2>
                <p className="text-gray-600 mt-1">
                  Gestisci le richieste di contatto ricevute tramite il sito web
                </p>
              </div>
              <ContactFormsList />
            </div>
          </TabsContent>

          <TabsContent value="stats" className="space-y-6">
            <AdminStats />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
