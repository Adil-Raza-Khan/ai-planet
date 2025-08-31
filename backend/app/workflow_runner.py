def run_workflow(request):
  q = request['query']
  nodes = request.get('nodes', [])
  has_kb = any(n['type']=='kb' for n in nodes)
  context = ''
  if has_kb:
   context = 'Relevant doc content (mock)'

  llm_nodes = [n for n in nodes if n['type']=='llm']
  prompt = f"User: {q}\nContext: {context}\nAnswer:"
  answer = f"(mocked LLM response) Based on your query '{q}' and context: {context[:120]}"
  return {'answer': answer}