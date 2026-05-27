from fastapi import FastAPI, Depends
from sqlmodel import Session
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.routers import houses
from .database import engine, init_db, get_session
from .models import House

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Create tables on startup

app.mount("/static", StaticFiles(directory="static"), name="static")


@app.on_event("startup")
def on_startup():
    init_db()


# Register the router
app.include_router(houses.router)


@app.get("/")
def read_root():
    return {"message": "Welcome to the Kenya Real Estate API"}

# Example route to post a house


@app.post("/houses/")
def create_house(house: House, session: Session = Depends(get_session)):
    session.add(house)
    session.commit()
    session.refresh(house)
    return house
