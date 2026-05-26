from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from ..database import get_session
from ..models import House

# This name must be 'router'
router = APIRouter(prefix="/houses", tags=["Houses"])


@router.post("/", response_model=House)
def create_house(house: House, session: Session = Depends(get_session)):
    session.add(house)
    session.commit()
    session.refresh(house)
    return house


@router.get("/")
def read_houses(session: Session = Depends(get_session)):
    houses = session.exec(select(House)).all()
    return houses
