
"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, File, X, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface FileWithStatus {
  file: File;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
  error?: string;
}

export function FileUploadArea() {
  const [files, setFiles] = useState<FileWithStatus[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      addFiles(selectedFiles);
    }
  };

  const addFiles = (newFiles: File[]) => {
    const stlFiles = newFiles.filter(file => {
      const isSTL = file.name.toLowerCase().endsWith('.stl');
      const isValidSize = file.size <= 50 * 1024 * 1024; // 50MB limit
      
      if (!isSTL) {
        toast.error(`${file.name}: Solo file .STL sono accettati`);
        return false;
      }
      
      if (!isValidSize) {
        toast.error(`${file.name}: Il file supera i 50MB`);
        return false;
      }
      
      return true;
    });

    const filesWithStatus: FileWithStatus[] = stlFiles.map(file => ({
      file,
      status: 'pending',
      progress: 0
    }));

    setFiles(prev => [...prev, ...filesWithStatus]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const uploadFiles = async () => {
    if (files.length === 0) {
      toast.error("Seleziona almeno un file STL");
      return;
    }

    // Update all files to uploading status
    setFiles(prev => prev.map(f => ({ ...f, status: 'uploading' as const, progress: 0 })));

    for (let i = 0; i < files.length; i++) {
      try {
        const formData = new FormData();
        formData.append('file', files[i].file);

        // Simulate progress
        const progressInterval = setInterval(() => {
          setFiles(prev => prev.map((f, idx) => 
            idx === i ? { ...f, progress: Math.min(f.progress + 10, 90) } : f
          ));
        }, 200);

        const response = await fetch('/api/upload-stl', {
          method: 'POST',
          body: formData,
        });

        clearInterval(progressInterval);

        if (response.ok) {
          setFiles(prev => prev.map((f, idx) => 
            idx === i ? { ...f, status: 'success' as const, progress: 100 } : f
          ));
          toast.success(`${files[i].file.name} caricato con successo`);
        } else {
          const error = await response.json();
          setFiles(prev => prev.map((f, idx) => 
            idx === i ? { 
              ...f, 
              status: 'error' as const, 
              progress: 0,
              error: error.error 
            } : f
          ));
          toast.error(`Errore caricamento ${files[i].file.name}: ${error.error}`);
        }
      } catch (error) {
        setFiles(prev => prev.map((f, idx) => 
          idx === i ? { 
            ...f, 
            status: 'error' as const, 
            progress: 0,
            error: 'Errore di rete'
          } : f
        ));
        toast.error(`Errore caricamento ${files[i].file.name}`);
      }
    }

    // Refresh the page data after uploads
    router.refresh();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status: FileWithStatus['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <File className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Trascina i file STL qui
        </h3>
        <p className="text-gray-600 mb-4">
          oppure clicca per selezionare i file dal computer
        </p>
        <Button 
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
        >
          Seleziona File
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".stl"
          onChange={handleFileSelect}
          className="hidden"
        />
        <div className="mt-4 text-sm text-gray-500">
          Formati accettati: .STL | Dimensione massima: 50MB per file
        </div>
      </div>

      {/* Files List */}
      {files.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">File Selezionati</h3>
          <div className="space-y-2">
            {files.map((fileWithStatus, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                {getStatusIcon(fileWithStatus.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {fileWithStatus.file.name}
                    </p>
                    <span className="text-xs text-gray-500">
                      {formatFileSize(fileWithStatus.file.size)}
                    </span>
                  </div>
                  {fileWithStatus.status === 'uploading' && (
                    <Progress value={fileWithStatus.progress} className="mt-2" />
                  )}
                  {fileWithStatus.status === 'error' && (
                    <p className="text-xs text-red-600 mt-1">
                      {fileWithStatus.error}
                    </p>
                  )}
                </div>
                {fileWithStatus.status === 'pending' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setFiles([])}
              disabled={files.some(f => f.status === 'uploading')}
            >
              Cancella Tutti
            </Button>
            <Button
              onClick={uploadFiles}
              disabled={files.some(f => f.status === 'uploading')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Carica File ({files.filter(f => f.status === 'pending').length})
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
