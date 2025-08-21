"use client"

import { useState, useEffect } from "react"
import type { Node } from "@xyflow/react"
import { ArrowLeft, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface SettingsPanelProps {
  node: Node
  onUpdateNode: (nodeId: string, newData: any) => void
  onClose: () => void
}

// Settings panel for editing selected nodes
export function SettingsPanel({ node, onUpdateNode, onClose }: SettingsPanelProps) {
  const [text, setText] = useState(node.data.text || "")

  // Update local state when node changes
  useEffect(() => {
    setText(node.data.text || "")
  }, [node.data.text])

  // Handle text change and update node
  const handleTextChange = (newText: string) => {
    setText(newText)
    onUpdateNode(node.id, { text: newText })
  }

  // Render different settings based on node type
  const renderNodeSettings = () => {
    switch (node.type) {
      case "textNode":
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="message-text" className="text-sm font-medium text-gray-700">
                Text
              </Label>
              <Textarea
                id="message-text"
                value={text}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Enter your message here..."
                className="mt-1 min-h-[100px] resize-none"
              />
            </div>
          </div>
        )

      // Future node types can add their settings here:
      // case 'conditionNode':
      //   return <ConditionNodeSettings node={node} onUpdate={onUpdateNode} />

      default:
        return <div className="text-sm text-gray-500">No settings available for this node type.</div>
    }
  }

  return (
    <div className="p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="sm" onClick={onClose} className="p-1 h-8 w-8">
          <ArrowLeft size={16} />
        </Button>
        <div className="flex items-center gap-2">
          <MessageCircle size={16} className="text-blue-600" />
          <h3 className="font-semibold text-gray-800">Message</h3>
        </div>
      </div>

      {/* Settings content */}
      <div className="flex-1">{renderNodeSettings()}</div>

      {/* Footer info */}
      <div className="mt-6 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600">Changes are saved automatically as you type.</p>
      </div>
    </div>
  )
}
