"use client"
import { Handle, Position, type NodeProps } from "@xyflow/react"
import { MessageCircle } from "lucide-react"

// Text node component with source and target handles
export function TextNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`px-4 py-2 shadow-md rounded-md bg-white border-2 min-w-[200px] ${
        selected ? "border-blue-500" : "border-gray-200"
      }`}
    >
      {/* Target handle - can have multiple incoming connections */}
      <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-gray-400" />

      {/* Node header */}
      <div className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-600 bg-green-100 px-2 py-1 rounded">
        <MessageCircle size={16} className="text-green-600" />
        <span>Send Message</span>
        <div className="w-2 h-2 bg-green-500 rounded-full ml-auto"></div>
      </div>

      {/* Node content */}
      <div className="text-sm text-gray-800 bg-gray-50 p-2 rounded border">
        {data.text || "Enter your message here..."}
      </div>

      {/* Source handle - only one outgoing connection allowed */}
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-gray-400" />
    </div>
  )
}
