
import React, {useState} from 'react'
import Sidebar from './components/Sidebar'
import FlowCanvas from './components/FlowCanvas'
import ChatModal from './components/ChatModal'


export default function App(){
const [nodes,setNodes] = useState([])
const [edges,setEdges] = useState([])
const [showChat,setShowChat] = useState(false)


return (
<div className="app-root">
<Sidebar setNodes={setNodes} />
<FlowCanvas nodes={nodes} setNodes={setNodes} edges={edges} setEdges={setEdges} />
<div className="controls">
<button onClick={()=>setShowChat(true)}>Chat with Stack</button>
</div>
{showChat && <ChatModal onClose={()=>setShowChat(false)} nodes={nodes} edges={edges}/>}
</div>
)
}