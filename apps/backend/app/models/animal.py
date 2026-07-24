from typing import Optional

from pydantic import BaseModel, Field


class Animal(BaseModel):
    id: int
    name: str
    description: str
    category: str


class AnimalCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    description: Optional[str] = None
    category: str = Field(..., min_length=2, max_length=50)


class AnimalUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    description: Optional[str] = None
    category: Optional[str] = Field(None, min_length=2, max_length=50)