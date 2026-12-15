import re
from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator


def sanitize_text(value: Optional[str]) -> Optional[str]:
    if value is None:
        return None
    cleaned = value.replace("\x00", "").strip()
    # Remove script and style tags and their contents
    cleaned = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", cleaned, flags=re.DOTALL | re.IGNORECASE)
    # Strip any remaining HTML tags
    cleaned = re.sub(r"<[^>]*>", "", cleaned)
    # Strip javascript: URI schemes
    cleaned = re.sub(r"javascript:\s*", "", cleaned, flags=re.IGNORECASE)
    return cleaned.strip()


class TripBase(BaseModel):
    customer_name: str = Field(..., min_length=1, max_length=100, description="Customer or group booking name")
    destination: str = Field(..., min_length=1, max_length=200, description="Destination or route")
    start_km: float = Field(..., ge=0, description="Odometer reading at trip start")
    calendar_event_id: Optional[str] = Field(None, max_length=100, description="Linked Google Calendar Slot ID")
    driver_username: Optional[str] = Field(None, max_length=50, description="Username of assigned driver")
    billing_mode: Literal["per_km", "day_rent", "custom_package"] = "per_km"
    rate_per_km: float = Field(default=25.0, ge=0)
    day_rent_rate: float = Field(default=6000.0, ge=0)
    num_days: float = Field(default=1.0, ge=0)
    custom_total_rent: Optional[float] = Field(default=None, ge=0)
    include_toll_parking_in_bill: bool = True
    advance_amount: float = Field(default=0.0, ge=0)
    manual_total_km: Optional[float] = Field(default=None, ge=0)
    booking_id: Optional[str] = Field(default=None, max_length=36)

    @field_validator("customer_name", "destination", "calendar_event_id", "driver_username", mode="before")
    @classmethod
    def clean_inputs(cls, v: Optional[str]) -> Optional[str]:
        return sanitize_text(v)


class TripCreate(TripBase):
    client_event_id: str = Field(..., description="Client UUIDv4 for idempotency")
    vehicle_id: Optional[str] = "BUS-14-23STR"
    start_time: Optional[datetime] = None


class TripEndRequest(BaseModel):
    end_km: float = Field(..., ge=0, description="Odometer reading at trip end")
    cash_received_inr: float = Field(default=0.0, ge=0, description="Total cash collected")
    tolls_and_extras_inr: float = Field(default=0.0, ge=0, description="Tolls, parking, and permit fees")
    toll_amount_inr: float = Field(default=0.0, ge=0, description="Toll gate charges")
    rto_amount_inr: float = Field(default=0.0, ge=0, description="RTO permit fees & checkpost taxes")
    parking_amount_inr: float = Field(default=0.0, ge=0, description="Parking fees")
    other_expenses_inr: float = Field(default=0.0, ge=0, description="Miscellaneous extras")
    driver_bata_inr: float = Field(default=0.0, ge=0, description="Driver bata allowance (enforced 0 for owner senthilraja)")
    billing_mode: Optional[Literal["per_km", "day_rent", "custom_package"]] = None
    rate_per_km: Optional[float] = Field(default=None, ge=0)
    day_rent_rate: Optional[float] = Field(default=None, ge=0)
    num_days: Optional[float] = Field(default=None, ge=0)
    custom_total_rent: Optional[float] = Field(default=None, ge=0)
    include_toll_parking_in_bill: Optional[bool] = None
    advance_amount: Optional[float] = Field(default=None, ge=0)
    manual_total_km: Optional[float] = Field(default=None, ge=0)
    end_time: Optional[datetime] = None


class TripBillingUpdateRequest(BaseModel):
    billing_mode: Optional[Literal["per_km", "day_rent", "custom_package"]] = None
    rate_per_km: Optional[float] = Field(default=None, ge=0)
    day_rent_rate: Optional[float] = Field(default=None, ge=0)
    num_days: Optional[float] = Field(default=None, ge=0)
    custom_total_rent: Optional[float] = Field(default=None, ge=0)
    include_toll_parking_in_bill: Optional[bool] = None
    advance_amount: Optional[float] = Field(default=None, ge=0)
    driver_bata_inr: Optional[float] = Field(default=None, ge=0)
    start_km: Optional[float] = Field(default=None, ge=0)
    end_km: Optional[float] = Field(default=None, ge=0)
    manual_total_km: Optional[float] = Field(default=None, ge=0)


class TripRead(TripBase):
    id: str
    client_event_id: str
    vehicle_id: str
    end_km: Optional[float] = None
    total_km: Optional[float] = None
    cash_received_inr: float
    tolls_and_extras_inr: float
    toll_amount_inr: float = 0.0
    rto_amount_inr: float = 0.0
    parking_amount_inr: float = 0.0
    other_expenses_inr: float = 0.0
    driver_bata_inr: float = 0.0
    driver_username: Optional[str] = None
    status: str
    start_time: datetime
    end_time: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    
    # Computed metrics
    total_fuel_amount_inr: Optional[float] = 0.0
    total_fuel_liters: Optional[float] = 0.0
    net_profit_inr: Optional[float] = 0.0
    mileage_kmpl: Optional[float] = 0.0

    # Flexible billing & itemized expense summary
    total_diesel: float = 0.0
    total_toll: float = 0.0
    total_parking: float = 0.0
    total_other_expenses: float = 0.0
    base_rent: float = 0.0
    total_customer_bill: float = 0.0
    balance_due: float = 0.0
    net_profit: float = 0.0

    model_config = ConfigDict(from_attributes=True)
