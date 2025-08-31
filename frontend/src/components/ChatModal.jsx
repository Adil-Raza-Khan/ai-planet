import React, {useState} from 'react'
import axios from 'axios'


export default function ChatModal({onClose,nodes,edges}){
const [messages,setMessages] = useState([])
const [input,setInput] = useState('')
const [loading,setLoading] = useState(false)


async function send(){
const query = input
setMessages(prev=>[...prev,{from:'user',text:query}])
setInput('')
setLoading(true)


try{
const payload = { query, nodes, edges }
const res = await axios.post('/api/run_workflow', payload)
setMessages(prev=>[...prev,{from:'bot',text:res.data.answer}])
}catch(e){
setMessages(prev=>[...prev,{from:'bot',text:'Error running workflow'}])
}finally{setLoading(false)}
}


return (
<div className="chat-modal">
<div className="chat-header">
<h3>Chat</h3>
<button onClick={onClose}>Close</button>
</div>
<div className="chat-body">
{messages.map((m,i)=>(<div key={i} className={m.from}>{m.text}</div>))}
</div>
<div className="chat-input">
<input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask something..." />
<button onClick={send} disabled={loading}>Send</button>
</div>
</div>
)
}