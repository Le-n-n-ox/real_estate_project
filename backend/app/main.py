from fastapi import FastAPI, Depends
from sqlmodel import Session

from app.routers import houses
from .database import engine, init_db, get_session
from .models import House

app = FastAPI()

# Create tables on startup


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
