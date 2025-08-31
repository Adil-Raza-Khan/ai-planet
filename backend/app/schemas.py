from pydantic import BaseModel
from typing import List, Optional


class WorkflowNode(BaseModel):
  id: str
  type: str
  data: dict


class RunWorkflowRequest(BaseModel):
  query: str
  nodes: List[WorkflowNode]
  edges: Optional[List[dict]] = None