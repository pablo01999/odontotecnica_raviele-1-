
"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  FileText, 
  Calendar, 
  Download,
  Clock,
  CheckCircle,
  Package,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";

interface StlFile {
  id: string;
  filename: string;
  originalName: string;
  fileSize: number;
  uploadedAt: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELIVERED' | 'CANCELLED';
  notes?: string;
  estimatedCompletion?: string;
}

interface UserFilesListProps {
  userId: string;
}

export function UserFilesList({ userId }: UserFilesListProps) {
  const [files, setFiles] = useState<StlFile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFiles();
  }, [userId]);

  const fetchFiles = async () => {
    try {
      const response = await fetch(`/api/user-files?userId=${userId}`);
      if (response.ok) {
        const data = await response.json();
        setFiles(data.files || []);
      }
    } catch (error) {
      console.error("Error fetching files:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (fileId: string, filename: string) => {
    try {
      const response = await fetch(`/api/download-stl/${fileId}`);
      if (response.ok) {
        const signedUrl = await response.text();
        // Create a temporary link to trigger download
        const link = document.createElement('a');
        link.href = signedUrl;
        link.target = '_blank';
        link.click();
      }
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  const getStatusBadge = (status: StlFile['status']) => {
    const statusConfig = {
      PENDING: { color: "bg-yellow-100 text-yellow-800", label: "In Attesa", icon: Clock },
      IN_PROGRESS: { color: "bg-blue-100 text-blue-800", label: "In Lavorazione", icon: Clock },
      COMPLETED: { color: "bg-green-100 text-green-800", label: "Completato", icon: CheckCircle },
      DELIVERED: { color: "bg-purple-100 text-purple-800", label: "Consegnato", icon: Package },
      CANCELLED: { color: "bg-red-100 text-red-800", label: "Annullato", icon: AlertCircle }
    };

    const config = statusConfig[status];
    const IconComponent = config.icon;

    return (
      <Badge className={`${config.color} flex items-center space-x-1`}>
        <IconComponent className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-16 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className="p-8 text-center">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Nessun file caricato
        </h3>
        <p className="text-gray-600">
          I file STL che caricherai appariranno qui con il loro stato di lavorazione.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200">
      {files.map((file) => (
        <div key={file.id} className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {file.originalName}
                </h3>
                {getStatusBadge(file.status)}
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>
                    {format(new Date(file.uploadedAt), 'dd MMM yyyy', { locale: it })}
                  </span>
                </span>
                <span>{formatFileSize(file.fileSize)}</span>
                {file.estimatedCompletion && (
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>
                      Consegna: {format(new Date(file.estimatedCompletion), 'dd MMM yyyy', { locale: it })}
                    </span>
                  </span>
                )}
              </div>

              {file.notes && (
                <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700">
                  <strong>Note:</strong> {file.notes}
                </div>
              )}
            </div>

            <div className="ml-4 flex-shrink-0">
              {(file.status === 'COMPLETED' || file.status === 'DELIVERED') && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownload(file.id, file.originalName)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Scarica
                </Button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
