# <-- Added File, UploadFile, Form
from fastapi import APIRouter, Depends, File, UploadFile, Form
from sqlmodel import Session
from ..database import get_session
from ..models import House
import shutil
import os

router = APIRouter(prefix="/houses", tags=["Houses"])

# Create an uploads folder if it doesn't exist
UPLOAD_DIR = "static/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/")
def create_house(
    title: str = Form(...),
    price: float = Form(...),
    location: str = Form(...),
    image: UploadFile = File(...),  # <-- This catches the raw image file
    session: Session = Depends(get_session)
):
    # 1. Create a unique file path on your computer
    file_path = os.path.join(UPLOAD_DIR, image.filename)

    # 2. Save the raw file data locally
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    # 3. Save the local path string to your database
    # We use a web-friendly URL path format
    web_image_url = f"http://127.0.0.1:8000/static/uploads/{image.filename}"

    new_house = House(
        title=title,
        price=price,
        location=location,
        image_url=web_image_url,
        agent_id="1"  # For simplicity, we're assigning all houses to the default agent with ID 1
    )

    session.add(new_house)
    session.commit()
    session.refresh(new_house)
    return new_house
