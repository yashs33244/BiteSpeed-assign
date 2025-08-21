"use client"
import { Button } from "@/components/ui/button"

interface SaveButtonProps {
  onSave: () => void
}

// Save button component
export function SaveButton({ onSave }: SaveButtonProps) {
  return (
    <Button onClick={onSave} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2">
      Save Changes
    </Button>
  )
}
