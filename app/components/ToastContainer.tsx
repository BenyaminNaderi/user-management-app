"use client";
import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { Toast } from '@/hooks/useToast';

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  if (toasts.length === 0) return null;

  const getIcon = (variant: Toast['variant']) => {
    switch (variant) {
      case 'success':
        return <CheckCircle className="h-4 w-4" />;
      case 'destructive':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <Alert
          key={toast.id}
          variant={toast.variant}
          className="relative animate-in slide-in-from-right-full duration-300 shadow-lg"
        >
          <div className="flex items-start gap-2">
            {getIcon(toast.variant)}
            <div className="flex-1">
              <AlertTitle className="text-sm font-medium">
                {toast.title}
              </AlertTitle>
              {toast.description && (
                <AlertDescription className="text-xs mt-1">
                  {toast.description}
                </AlertDescription>
              )}
            </div>
            <button
              onClick={() => onRemove(toast.id)}
              className="absolute top-2 right-2 p-1 rounded-full hover:bg-black/10 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </Alert>
      ))}
    </div>
  );
};

export default ToastContainer;
