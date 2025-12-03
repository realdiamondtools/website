from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import crud, models, schemas, database

router = APIRouter(
    prefix="/api/contact",
    tags=["contact"]
)

@router.post("/", response_model=schemas.ContactSubmission)
def create_contact(contact: schemas.ContactCreate, db: Session = Depends(database.get_db)):
    return crud.create_contact_submission(db=db, contact=contact)
