import json
from pathlib import Path
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

app = FastAPI(title="C-Drama API", description="API for 100+ curated C-Dramas", version="1.0")

# Allow frontend access (for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load curated_dramas.json on startup
BASE_DIR = Path(__file__).resolve().parent
DRAMAS_FILE = BASE_DIR / "curated_dramas.json"

with open(DRAMAS_FILE, "r", encoding="utf-8") as f:
    DRAMAS = json.load(f)

# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Welcome to the C-Drama API!",
        "endpoints": {
            "/dramas": "Get all dramas",
            "/dramas/{drama_name}": "Get drama details by name",
            "/search": "Search dramas by name, genre, or year",
            "/download": "Download the full JSON file"
        }
    }

@app.get("/dramas")
def get_dramas(skip: int = 0, limit: int = 20):
    return DRAMAS[skip : skip + limit]


# Get all dramas
@app.get("/dramas")
def get_dramas():
    return DRAMAS

# Get single drama by name (case-insensitive)
@app.get("/dramas/{drama_name}")
def get_drama(drama_name: str):
    drama = next((d for d in DRAMAS if drama_name.lower() in d.get("name","").lower()), None)
    if not drama:
        raise HTTPException(status_code=404, detail="Drama not found")
    return drama

# Search dramas by name, genre, or year
@app.get("/search")
def search_dramas(
    name: str = Query(None, description="Drama name to search"),
    genre: str = Query(None, description="Drama genre"),
    year: int = Query(None, description="Drama release year")
):
    results = DRAMAS
    if name:
        results = [d for d in results if name.lower() in d.get("name","").lower()]
    if genre:
        results = [d for d in results if genre.lower() in [g.lower() for g in d.get("genre", [])]]
    if year:
        results = [d for d in results if d.get("year") == year]
    
    if not results:
        raise HTTPException(status_code=404, detail="No dramas found matching your search")
    
    return results

# Download JSON file
@app.get("/download")
def download_json():
    return FileResponse(DRAMAS_FILE, media_type="application/json", filename="curated_dramas.json")
