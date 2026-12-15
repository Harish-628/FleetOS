from datetime import datetime, timezone
import uuid
from sqlalchemy import Column, DateTime, Float, ForeignKey, String
from sqlalchemy.orm import relationship

from app.core.database import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class TripExpense(Base):
    __tablename__ = "trip_expenses"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    trip_id = Column(String(36), ForeignKey("trips.id", ondelete="CASCADE"), nullable=False, index=True)
    client_uuid = Column(String(36), unique=True, index=True, nullable=False)
    category = Column(String(20), nullable=False, index=True)  # diesel | toll | parking | other
    amount = Column(Float, nullable=False)
    liters = Column(Float, nullable=True)
    note = Column(String(255), nullable=True)
    receipt_url = Column(String(500), nullable=True)
    logged_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)

    trip = relationship("Trip", back_populates="expenses")
