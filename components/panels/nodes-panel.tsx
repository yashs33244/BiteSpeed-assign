"use client"

import type React from "react"
import { MessageCircle } from "lucide-react"

// Extensible nodes panel - easy to add new node types
export function NodesPanel() {
  // Handle drag start for node types
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType)
    event.dataTransfer.effectAllowed = "move"
  }

  // Define available node types - easily extensible
  const nodeTypes = [
    {
      type: "textNode",
      label: "Message",
      icon: MessageCircle,
      description: "Send a text message",
    },
    // Future node types can be added here:
    // {
    //   type: 'conditionNode',
    //   label: 'Condition',
    //   icon: GitBranch,
    //   description: 'Branch based on condition'
    // }
  ]

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Nodes Panel</h3>

      <div className="space-y-2">
        {nodeTypes.map((nodeType) => {
          const IconComponent = nodeType.icon

          return (
            <div
              key={nodeType.type}
              className="flex items-center gap-3 p-3 border-2 border-dashed border-gray-300 rounded-lg cursor-grab hover:border-blue-400 hover:bg-blue-50 transition-colors"
              draggable
              onDragStart={(event) => onDragStart(event, nodeType.type)}
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <IconComponent size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-800">{nodeType.label}</div>
                <div className="text-xs text-gray-500">{nodeType.description}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600">Drag and drop nodes onto the canvas to build your chatbot flow.</p>
      </div>
    </div>
  )
}
