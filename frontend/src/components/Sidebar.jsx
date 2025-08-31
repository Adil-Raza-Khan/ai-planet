import React from 'react'


const components = [
{type: 'user_query', label: 'User Query'},
{type: 'kb', label: 'KnowledgeBase'},
{type: 'llm', label: 'LLM Engine'},
{type: 'output', label: 'Output'}
]


export default function Sidebar({setNodes}){
function onAdd(t){
// minimal add logic: push a node object
setNodes(prev=>[...prev,{id:`node_${Date.now()}`, type:t, data:{label:t}, position:{x:100,y:100}}])
}


return (
<aside className="sidebar">
<h3>Components</h3>
{components.map(c=> (
<div key={c.type} className="comp" onClick={()=>onAdd(c.type)}>{c.label}</div>
))}
</aside>
)
}