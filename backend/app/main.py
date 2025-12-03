from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import products, contact

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="RDT Backend")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(products.router)
app.include_router(contact.router)

@app.get("/api/health")
def health_check():
    return {"status": "ok"}
