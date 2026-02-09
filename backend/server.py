from fastapi import FastAPI
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from routes import router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Include routes
app.include_router(router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db():
    """Initialize database with sample data if empty"""
    vehicles_collection = db.vehicles
    count = await vehicles_collection.count_documents({})
    
    if count == 0:
        logger.info("Initializing database with sample vehicles...")
        
        sample_vehicles = [
            {
                "id": "1",
                "name": "Traveller 600",
                "description": "Compact et moderne",
                "couchages": "2-4 couchages",
                "price": 120.0,
                "image": "https://images.unsplash.com/photo-1655827268198-aee7f7ace729?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwzfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85",
                "features": ["Cuisine équipée", "Salle de bain", "Climatisation", "GPS intégré"],
                "specifications": {
                    "longueur": "6.0m",
                    "largeur": "2.3m",
                    "hauteur": "2.8m",
                    "poids": "3500kg",
                    "motorisation": "Diesel 2.3L 140ch",
                    "reservoir_eau": "100L",
                    "reservoir_carburant": "75L"
                },
                "available": True
            },
            {
                "id": "2",
                "name": "Voyage 650",
                "description": "Confortable et spacieux",
                "couchages": "4 couchages",
                "price": 150.0,
                "image": "https://images.unsplash.com/photo-1513311068348-19c8fbdc0bb6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwxfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85",
                "features": ["Cuisine équipée", "Salle de bain complète", "Climatisation", "TV satellite", "Grand réfrigérateur"],
                "specifications": {
                    "longueur": "6.5m",
                    "largeur": "2.3m",
                    "hauteur": "2.9m",
                    "poids": "3500kg",
                    "motorisation": "Diesel 2.3L 150ch",
                    "reservoir_eau": "120L",
                    "reservoir_carburant": "80L"
                },
                "available": True
            },
            {
                "id": "3",
                "name": "Explorer 700",
                "description": "Évlopie pour ur aventure",
                "couchages": "4-6 couchages",
                "price": 153.0,
                "image": "https://images.unsplash.com/photo-1596470689751-54f9687c1b7f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxSVnxlbnwwfHx8fDE3NzA2NjkxMzJ8MA&ixlib=rb-4.1.0&q=85",
                "features": ["Cuisine équipée premium", "Salle de bain spacieuse", "Climatisation", "TV satellite", "Grand réfrigérateur", "Panneaux solaires"],
                "specifications": {
                    "longueur": "7.0m",
                    "largeur": "2.3m",
                    "hauteur": "3.0m",
                    "poids": "3500kg",
                    "motorisation": "Diesel 2.3L 160ch",
                    "reservoir_eau": "140L",
                    "reservoir_carburant": "90L"
                },
                "available": True
            },
            {
                "id": "4",
                "name": "Family 750",
                "description": "Parfait pour toute la famille",
                "couchages": "5-6 couchages",
                "price": 180.0,
                "image": "https://images.unsplash.com/photo-1596470693312-9a3686a0af0f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxSVnxlbnwwfHx8fDE3NzA2NjkxMzJ8MA&ixlib=rb-4.1.0&q=85",
                "features": ["Cuisine équipée premium", "2 salles de bain", "Climatisation", "TV satellite", "Grand réfrigérateur", "Panneaux solaires", "Système audio"],
                "specifications": {
                    "longueur": "7.5m",
                    "largeur": "2.3m",
                    "hauteur": "3.1m",
                    "poids": "3500kg",
                    "motorisation": "Diesel 2.3L 180ch",
                    "reservoir_eau": "160L",
                    "reservoir_carburant": "100L"
                },
                "available": True
            },
            {
                "id": "5",
                "name": "Compact 550",
                "description": "Idéal pour couples",
                "couchages": "2 couchages",
                "price": 95.0,
                "image": "https://images.unsplash.com/photo-1613142078060-88d5609458c4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwyfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85",
                "features": ["Kitchenette", "Salle de bain", "Climatisation", "GPS"],
                "specifications": {
                    "longueur": "5.5m",
                    "largeur": "2.2m",
                    "hauteur": "2.7m",
                    "poids": "3500kg",
                    "motorisation": "Diesel 2.0L 120ch",
                    "reservoir_eau": "80L",
                    "reservoir_carburant": "70L"
                },
                "available": True
            },
            {
                "id": "6",
                "name": "Luxury 800",
                "description": "Le summum du confort",
                "couchages": "4-6 couchages",
                "price": 220.0,
                "image": "https://images.unsplash.com/photo-1626680114529-3f6ffa002b80?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHw0fHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85",
                "features": ["Cuisine équipée luxe", "2 salles de bain", "Climatisation automatique", "TV satellite", "Grand réfrigérateur", "Panneaux solaires", "Système audio premium", "Chauffage au sol"],
                "specifications": {
                    "longueur": "8.0m",
                    "largeur": "2.35m",
                    "hauteur": "3.2m",
                    "poids": "3500kg",
                    "motorisation": "Diesel 3.0L 200ch",
                    "reservoir_eau": "200L",
                    "reservoir_carburant": "120L"
                },
                "available": True
            }
        ]
        
        await vehicles_collection.insert_many(sample_vehicles)
        logger.info(f"Inserted {len(sample_vehicles)} sample vehicles")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
