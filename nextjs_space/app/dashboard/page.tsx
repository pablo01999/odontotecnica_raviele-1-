
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Header } from "@/components/header";
import { FileUploadArea } from "@/components/file-upload-area";
import { UserFilesList } from "@/components/user-files-list";
import { Upload, FileText, Clock } from "lucide-react";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Benvenuto, {session.user?.name || session.user?.email}
          </h1>
          <p className="text-gray-600">
            Carica i tuoi file STL e monitora lo stato dei tuoi lavori
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Upload className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Carica File STL
                  </h2>
                  <p className="text-gray-600">
                    Seleziona i tuoi file STL per iniziare il lavoro
                  </p>
                </div>
              </div>
              
              <FileUploadArea />
            </div>

            {/* Files List */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      I Tuoi File
                    </h2>
                    <p className="text-gray-600">
                      Monitoraggio dello stato dei lavori in corso
                    </p>
                  </div>
                </div>
              </div>
              
              <UserFilesList userId={session.user?.id || ""} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Legend */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-blue-600" />
                Stati Lavorazione
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-sm text-gray-700">In Attesa</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">In Lavorazione</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Completato</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Consegnato</span>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-2">
                Informazioni Utili
              </h3>
              <div className="space-y-2 text-sm text-blue-800">
                <p>• Formati accettati: .STL</p>
                <p>• Dimensione massima: 50MB</p>
                <p>• Tempi di lavorazione: 5-10 giorni</p>
                <p>• Riceverai notifiche via email</p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                Hai Domande?
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Contattaci per qualsiasi dubbio sui tuoi lavori.
              </p>
              <a 
                href="/contatti" 
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Contattaci →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
