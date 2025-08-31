from fastapi import FastAPI, UploadFile, File, Depends
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from .schemas import RunWorkflowRequest
from .workflow_runner import run_workflow
import fitz # PyMuPDF
from .db import SessionLocal, engine,Base
from .models import Document
from sqlalchemy.orm import Session


app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

Base.metadata.create_all(bind=engine)


# simple startup: create tables
Document.metadata.create_all(bind=engine)


@app.post('/upload')
async def upload(file: UploadFile = File(...)):
   contents = await file.read()
 # extract with PyMuPDF
   doc = fitz.open(stream=contents, filetype='pdf')
   text = ''
   for page in doc:
      text += page.get_text()
# store in DB - basic
   db = SessionLocal()
   doc_model = Document(filename=file.filename, text=text)
   db.add(doc_model)
   db.commit()
   db.refresh(doc_model)
   db.close()
   return {'id': doc_model.id, 'filename': file.filename}


@app.post('/run_workflow')
async def run_wf(req: RunWorkflowRequest):
# convert to plain dict for runner
  resp = run_workflow(req.dict())
  return resp