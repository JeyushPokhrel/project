from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from search_engine import search_legal_documents

import json
import os

# =========================================
# FASTAPI APP
# =========================================

app = FastAPI()

# =========================================
# CORS
# =========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================
# REQUEST MODEL
# =========================================

class ChatRequest(BaseModel):
    message: str

# =========================================
# ROOT ROUTE
# =========================================

@app.get("/")
async def root():

    return {
        "message": "AI Legal Assistant Running"
    }

# =========================================
# CHAT ROUTE
# =========================================

@app.post("/chat")
async def chat(request: ChatRequest):

    try:

        question = request.message

        result = search_legal_documents(question)

        return {
            "reply": result
        }

    except Exception as e:

        print(e)

        return {
            "error": str(e)
        }

# =========================================
# DOCUMENTS ROUTE
# =========================================

@app.get("/documents/{law_name}")
async def get_documents(law_name: str):

    try:

        # path to JSON file
        file_path = f"data/{law_name}.json"

        # check file exists
        if not os.path.exists(file_path):

            return {
                "error": "Law file not found"
            }

        # open json file
        with open(file_path, "r", encoding="utf-8") as file:

            data = json.load(file)

        documents = []

        # loop through sections
        for section_name, section_data in data.items():

            documents.append({

                "section": section_name,

                "title": section_data.get("title", ""),

                "content": section_data.get("content", "")

            })

        return documents

    except Exception as e:

        print(e)

        return {
            "error": str(e)
        }