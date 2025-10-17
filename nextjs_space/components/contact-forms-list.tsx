
"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  Calendar,
  Eye,
  Reply
} from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ContactForm {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'NEW' | 'READ' | 'REPLIED';
  createdAt: string;
}

export function ContactFormsList() {
  const [forms, setForms] = useState<ContactForm[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedForm, setSelectedForm] = useState<ContactForm | null>(null);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const response = await fetch('/api/admin/contact-forms');
      if (response.ok) {
        const data = await response.json();
        setForms(data.forms || []);
      }
    } catch (error) {
      console.error("Error fetching contact forms:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (formId: string) => {
    try {
      const response = await fetch(`/api/admin/contact-forms/${formId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'READ' })
      });

      if (response.ok) {
        fetchForms();
      }
    } catch (error) {
      console.error("Error updating form:", error);
    }
  };

  const handleView = (form: ContactForm) => {
    setSelectedForm(form);
    if (form.status === 'NEW') {
      markAsRead(form.id);
    }
  };

  const getStatusBadge = (status: ContactForm['status']) => {
    const statusConfig = {
      NEW: { color: "bg-green-100 text-green-800", label: "Nuovo" },
      READ: { color: "bg-blue-100 text-blue-800", label: "Letto" },
      REPLIED: { color: "bg-gray-100 text-gray-800", label: "Risposto" }
    };

    const config = statusConfig[status];
    return (
      <Badge className={config.color}>
        {config.label}
      </Badge>
    );
  };

  const handleEmailReply = (email: string, subject: string) => {
    const mailtoLink = `mailto:${email}?subject=Re: ${encodeURIComponent(subject)}`;
    window.open(mailtoLink, '_blank');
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

  return (
    <div>
      <div className="divide-y divide-gray-200">
        {forms.map((form) => (
          <div key={form.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  <h3 className="text-sm font-medium text-gray-900 truncate">
                    {form.subject}
                  </h3>
                  {getStatusBadge(form.status)}
                </div>
                
                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                  <span className="flex items-center space-x-1">
                    <Mail className="h-3 w-3" />
                    <span>{form.name}</span>
                  </span>
                  <span>{form.email}</span>
                  {form.phone && (
                    <span className="flex items-center space-x-1">
                      <Phone className="h-3 w-3" />
                      <span>{form.phone}</span>
                    </span>
                  )}
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>
                      {format(new Date(form.createdAt), 'dd MMM yyyy HH:mm', { locale: it })}
                    </span>
                  </span>
                </div>

                <p className="text-sm text-gray-700 line-clamp-2">
                  {form.message}
                </p>
              </div>

              <div className="ml-4 flex-shrink-0 flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleView(form)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Leggi
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEmailReply(form.email, form.subject)}
                >
                  <Reply className="h-4 w-4 mr-2" />
                  Rispondi
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {forms.length === 0 && (
        <div className="p-8 text-center">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nessun messaggio
          </h3>
          <p className="text-gray-600">
            I messaggi di contatto ricevuti appariranno qui.
          </p>
        </div>
      )}

      {/* View Dialog */}
      <Dialog open={!!selectedForm} onOpenChange={(open) => !open && setSelectedForm(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Messaggio di Contatto</DialogTitle>
          </DialogHeader>
          
          {selectedForm && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Nome</label>
                  <p className="text-sm text-gray-900">{selectedForm.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <p className="text-sm text-gray-900">{selectedForm.email}</p>
                </div>
              </div>

              {selectedForm.phone && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Telefono</label>
                  <p className="text-sm text-gray-900">{selectedForm.phone}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-700">Oggetto</label>
                <p className="text-sm text-gray-900">{selectedForm.subject}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Messaggio</label>
                <div className="mt-1 p-3 bg-gray-50 rounded-lg text-sm text-gray-900 whitespace-pre-wrap">
                  {selectedForm.message}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-2">
                  {getStatusBadge(selectedForm.status)}
                  <span className="text-xs text-gray-500">
                    {format(new Date(selectedForm.createdAt), 'dd MMM yyyy HH:mm', { locale: it })}
                  </span>
                </div>
                
                <Button
                  onClick={() => handleEmailReply(selectedForm.email, selectedForm.subject)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Reply className="h-4 w-4 mr-2" />
                  Rispondi via Email
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
