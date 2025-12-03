from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# Product Schemas
class ProductBase(BaseModel):
    title: str
    description: str
    image: str
    features: List[str]
    tags: List[str]

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int

    class Config:
        orm_mode = True

# Contact Schemas
class ContactBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    message: str

class ContactCreate(ContactBase):
    pass

class ContactSubmission(ContactBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
