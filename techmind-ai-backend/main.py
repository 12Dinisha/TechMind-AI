import json
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="C-Drama API")

# CORS - allow frontend (for dev: allow all)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load curated_dramas.json
BASE_DIR = Path(__file__).resolve().parent
DRAMAS_FILE = BASE_DIR / "curated_dramas.json"

with open(DRAMAS_FILE, "r", encoding="utf-8") as f:
    DRAMAS = json.load(f)

# Root - now returns all dramas
@app.get("/")
def root():
    return DRAMAS

# Get all dramas
@app.get("/dramas")
def get_dramas():
    return DRAMAS

# Get a single drama by name (case-insensitive)
@app.get("/dramas/{drama_name}")
def get_drama(drama_name: str):
    drama = next((d for d in DRAMAS if drama_name.lower() in d.get("name","").lower()), None)
    if not drama:
        raise HTTPException(status_code=404, detail="Drama not found")
    return drama

# Download JSON
@app.get("/download")
def download_json():
    return DRAMAS
