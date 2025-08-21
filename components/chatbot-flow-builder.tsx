"use client"

import React, { useState, useCallback, useRef } from "react"
import {
  ReactFlow,
  type Node,
  type Edge,
  addEdge,
  type Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  ReactFlowProvider,
  type ReactFlowInstance,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"

import { TextNode } from "./nodes/text-node"
import { NodesPanel } from "./panels/nodes-panel"
import { SettingsPanel } from "./panels/settings-panel"
import { SaveButton } from "./save-button"
import { ErrorToast } from "./error-toast"

// Define node types for extensibility
const nodeTypes = {
  textNode: TextNode,
}

// Initial nodes and edges
const initialNodes: Node[] = []
const initialEdges: Edge[] = []

export function ChatbotFlowBuilder() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Handle edge connections
  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges])

  // Handle node selection
  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  // Handle clicking on empty space to deselect
  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])

  // Handle drag over for drop functionality
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
  }, [])

  // Handle dropping nodes from the panel
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect()
      const type = event.dataTransfer.getData("application/reactflow")

      if (typeof type === "undefined" || !type || !reactFlowInstance || !reactFlowBounds) {
        return
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      })

      // Create new node
      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: {
          label: type === "textNode" ? "New Message" : "New Node",
          text: type === "textNode" ? "Enter your message here..." : "",
        },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [reactFlowInstance, setNodes],
  )

  // Update node data when editing in settings panel
  const updateNodeData = useCallback(
    (nodeId: string, newData: any) => {
      setNodes((nds) =>
        nds.map((node) => (node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node)),
      )
    },
    [setNodes],
  )

  // Validate flow before saving
  const validateFlow = useCallback(() => {
    if (nodes.length <= 1) {
      return true // Single node or empty flow is valid
    }

    // Find nodes that don't have incoming edges (no target connections)
    const nodesWithoutIncomingEdges = nodes.filter((node) => {
      return !edges.some((edge) => edge.target === node.id)
    })

    // If more than one node has no incoming edges, it's invalid
    if (nodesWithoutIncomingEdges.length > 1) {
      setError("Cannot save flow: More than one node has empty target handles. Please connect all nodes properly.")
      return false
    }

    return true
  }, [nodes, edges])

  // Handle save button click
  const handleSave = useCallback(() => {
    if (validateFlow()) {
      setError(null)
      // Here you would typically save the flow to a backend
      console.log("Flow saved successfully!", { nodes, edges })
      alert("Flow saved successfully!")
    }
  }, [validateFlow, nodes, edges])

  // Clear error after timeout
  React.useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [error])

  return (
    <div className="flex h-full">
      {/* Main flow area */}
      <div className="flex-1 relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <Background />
        </ReactFlow>

        {/* Save button positioned in top right */}
        <div className="absolute top-4 right-4 z-10">
          <SaveButton onSave={handleSave} />
        </div>

        {/* Error toast */}
        {error && (
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 z-20">
            <ErrorToast message={error} onClose={() => setError(null)} />
          </div>
        )}
      </div>

      {/* Right panel - either nodes panel or settings panel */}
      <div className="w-80 border-l border-gray-200 bg-white">
        {selectedNode ? (
          <SettingsPanel node={selectedNode} onUpdateNode={updateNodeData} onClose={() => setSelectedNode(null)} />
        ) : (
          <NodesPanel />
        )}
      </div>
    </div>
  )
}

// Wrap with ReactFlowProvider
export default function ChatbotFlowBuilderWrapper() {
  return (
    <ReactFlowProvider>
      <ChatbotFlowBuilder />
    </ReactFlowProvider>
  )
}
