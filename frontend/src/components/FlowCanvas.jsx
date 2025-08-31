import React from 'react'
import ReactFlow, { Background } from 'reactflow'


export default function FlowCanvas({nodes,setNodes,edges,setEdges}){
return (
<div className="canvas">
<ReactFlow nodes={nodes} edges={edges} onNodesChange={(changes)=>{/* simple */}} onEdgesChange={(c)=>{}} fitView>
<Background />
</ReactFlow>
</div>
)
}