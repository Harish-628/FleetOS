from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.schemas.trip import sanitize_text

ExpenseCategory = Literal["diesel", "toll", "parking", "other"]


class TripExpenseCreate(BaseModel):
    client_uuid: str = Field(..., min_length=4, max_length=64, description="Client UUID for idempotent offline sync")
    category: ExpenseCategory
    amount: float = Field(..., gt=0, description="Expense amount in INR")
    liters: Optional[float] = Field(None, ge=0, description="Diesel liters if category is diesel")
    note: Optional[str] = Field(None, max_length=255)
    receipt_url: Optional[str] = Field(None, max_length=500)
    logged_at: Optional[datetime] = None

    @field_validator("note", "receipt_url", mode="before")
    @classmethod
    def clean_note(cls, v: Optional[str]) -> Optional[str]:
        return sanitize_text(v)


class TripExpenseRead(BaseModel):
    id: str
    trip_id: str
    client_uuid: str
    category: str
    amount: float
    liters: Optional[float] = None
    note: Optional[str] = None
    receipt_url: Optional[str] = None
    logged_at: datetime
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
