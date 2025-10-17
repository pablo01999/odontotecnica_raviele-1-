
"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  FileText, 
  Calendar, 
  Download,
  Edit,
  User,
  Save,
  X
} from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { toast } from "sonner";

interface StlFile {
  id: string;
  filename: string;
  originalName: string;
  fileSize: number;
  uploadedAt: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELIVERED' | 'CANCELLED';
  notes?: string;
  estimatedCompletion?: string;
  user: {
    id: string;
    name?: string;
    email?: string;
  };
}

export function AdminFilesList() {
  const [files, setFiles] = useState<StlFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingFile, setEditingFile] = useState<StlFile | null>(null);
  const [formData, setFormData] = useState({
    status: '',
    notes: '',
    estimatedCompletion: ''
  });

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await fetch('/api/admin/files');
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

  const handleEdit = (file: StlFile) => {
    setEditingFile(file);
    setFormData({
      status: file.status,
      notes: file.notes || '',
      estimatedCompletion: file.estimatedCompletion 
        ? format(new Date(file.estimatedCompletion), 'yyyy-MM-dd')
        : ''
    });
  };

  const handleSave = async () => {
    if (!editingFile) return;

    try {
      const response = await fetch(`/api/admin/files/${editingFile.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: formData.status,
          notes: formData.notes,
          estimatedCompletion: formData.estimatedCompletion || null
        })
      });

      if (response.ok) {
        toast.success("File aggiornato con successo");
        setEditingFile(null);
        fetchFiles();
      } else {
        toast.error("Errore nell'aggiornamento del file");
      }
    } catch (error) {
      toast.error("Errore di rete");
    }
  };

  const handleDownload = async (fileId: string, filename: string) => {
    try {
      const response = await fetch(`/api/download-stl/${fileId}`);
      if (response.ok) {
        const signedUrl = await response.text();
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
      PENDING: { color: "bg-yellow-100 text-yellow-800", label: "In Attesa" },
      IN_PROGRESS: { color: "bg-blue-100 text-blue-800", label: "In Lavorazione" },
      COMPLETED: { color: "bg-green-100 text-green-800", label: "Completato" },
      DELIVERED: { color: "bg-purple-100 text-purple-800", label: "Consegnato" },
      CANCELLED: { color: "bg-red-100 text-red-800", label: "Annullato" }
    };

    const config = statusConfig[status];
    return (
      <Badge className={config.color}>
        {config.label}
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
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-20 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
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
                
                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                  <span className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>{file.user?.name || file.user?.email}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>
                      {format(new Date(file.uploadedAt), 'dd MMM yyyy HH:mm', { locale: it })}
                    </span>
                  </span>
                  <span>{formatFileSize(file.fileSize)}</span>
                  {file.estimatedCompletion && (
                    <span className="text-blue-600">
                      Consegna: {format(new Date(file.estimatedCompletion), 'dd MMM yyyy', { locale: it })}
                    </span>
                  )}
                </div>

                {file.notes && (
                  <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700">
                    <strong>Note:</strong> {file.notes}
                  </div>
                )}
              </div>

              <div className="ml-4 flex-shrink-0 flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(file)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Modifica
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownload(file.id, file.originalName)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Scarica
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {files.length === 0 && (
        <div className="p-8 text-center">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nessun file caricato
          </h3>
          <p className="text-gray-600">
            I file STL caricati dai clienti appariranno qui.
          </p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editingFile} onOpenChange={(open) => !open && setEditingFile(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Modifica File</DialogTitle>
          </DialogHeader>
          
          {editingFile && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  File
                </label>
                <p className="text-sm text-gray-900">{editingFile.originalName}</p>
                <p className="text-xs text-gray-500">
                  Cliente: {editingFile.user?.name || editingFile.user?.email}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Stato
                </label>
                <Select value={formData.status} onValueChange={(value) => 
                  setFormData(prev => ({ ...prev, status: value }))
                }>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PENDING">In Attesa</SelectItem>
                    <SelectItem value="IN_PROGRESS">In Lavorazione</SelectItem>
                    <SelectItem value="COMPLETED">Completato</SelectItem>
                    <SelectItem value="DELIVERED">Consegnato</SelectItem>
                    <SelectItem value="CANCELLED">Annullato</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Data Consegna Stimata
                </label>
                <Input
                  type="date"
                  value={formData.estimatedCompletion}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    estimatedCompletion: e.target.value 
                  }))}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Note
                </label>
                <Textarea
                  placeholder="Aggiungi note per il cliente..."
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    notes: e.target.value 
                  }))}
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setEditingFile(null)}
                >
                  <X className="h-4 w-4 mr-2" />
                  Annulla
                </Button>
                <Button onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Salva
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
