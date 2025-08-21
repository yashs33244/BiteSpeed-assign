"use client"
import { X, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorToastProps {
  message: string
  onClose: () => void
}

// Error toast component for validation messages
export function ErrorToast({ message, onClose }: ErrorToastProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg max-w-md">
      <div className="flex items-start gap-3">
        <AlertCircle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="font-medium text-red-800 mb-1">Cannot save Flow</h4>
          <p className="text-sm text-red-700">{message}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="p-1 h-6 w-6 text-red-600 hover:bg-red-100">
          <X size={14} />
        </Button>
      </div>
    </div>
  )
}
