from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.core.security import get_current_admin, get_current_driver
from app.models.trip import Trip
from app.models.trip_expense import TripExpense
from app.schemas.trip import TripBillingUpdateRequest, TripEndRequest, TripRead
from app.schemas.trip_expense import TripExpenseCreate, TripExpenseRead
from app.services.pnl_service import PnLService

router = APIRouter(prefix="/trips", tags=["Trips"])


def _build_trip_read(trip: Trip) -> TripRead:
    pnl = PnLService.calculate_trip_pnl(
        start_km=trip.start_km,
        end_km=trip.end_km,
        cash_received_inr=trip.cash_received_inr,
        tolls_and_extras_inr=trip.tolls_and_extras_inr,
        fuel_receipts=trip.fuel_receipts,
        driver_bata_inr=trip.driver_bata_inr or 0.0,
        driver_username=trip.driver_username,
        expenses=getattr(trip, "expenses", None),
        billing_mode=getattr(trip, "billing_mode", "per_km") or "per_km",
        rate_per_km=getattr(trip, "rate_per_km", 25.0) or 0.0,
        day_rent_rate=getattr(trip, "day_rent_rate", 6000.0) or 0.0,
        num_days=getattr(trip, "num_days", 1.0) or 0.0,
        custom_total_rent=getattr(trip, "custom_total_rent", None),
        include_toll_parking_in_bill=bool(getattr(trip, "include_toll_parking_in_bill", True)),
        advance_amount=getattr(trip, "advance_amount", 0.0) or 0.0,
        manual_total_km=getattr(trip, "manual_total_km", None),
        toll_amount_inr=trip.toll_amount_inr or 0.0,
        rto_amount_inr=trip.rto_amount_inr or 0.0,
        parking_amount_inr=trip.parking_amount_inr or 0.0,
        other_expenses_inr=trip.other_expenses_inr or 0.0,
    )

    tr = TripRead.model_validate(trip)
    tr.total_km = pnl.total_km
    tr.total_fuel_amount_inr = pnl.total_fuel_amount_inr
    tr.total_fuel_liters = pnl.total_fuel_liters
    tr.driver_bata_inr = pnl.driver_bata_inr
    tr.net_profit_inr = pnl.net_profit_inr
    tr.mileage_kmpl = pnl.mileage_kmpl
    tr.total_diesel = pnl.total_diesel
    tr.total_toll = pnl.total_toll
    tr.total_parking = pnl.total_parking
    tr.total_other_expenses = pnl.total_other_expenses
    tr.base_rent = pnl.base_rent
    tr.total_customer_bill = pnl.total_customer_bill
    tr.balance_due = pnl.balance_due
    tr.net_profit = pnl.net_profit
    return tr


@router.get("", response_model=list[TripRead])
async def list_trips(
    customer_name: Optional[str] = Query(None, description="Search by customer name"),
    status: Optional[str] = Query(None, description="Filter by status: IN_PROGRESS or COMPLETED"),
    admin: str = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Trip)
        .options(selectinload(Trip.fuel_receipts), selectinload(Trip.expenses))
        .order_by(Trip.created_at.desc())
    )

    if customer_name:
        safe_customer_name = customer_name.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_").strip()
        stmt = stmt.where(Trip.customer_name.ilike(f"%{safe_customer_name}%"))
    if status:
        stmt = stmt.where(Trip.status == status)

    result = await db.execute(stmt)
    trips = result.scalars().all()
    return [_build_trip_read(trip) for trip in trips]


@router.get("/active", response_model=Optional[TripRead])
async def get_active_trip(
    driver: dict = Depends(get_current_driver),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Trip)
        .options(selectinload(Trip.fuel_receipts), selectinload(Trip.expenses))
        .where(Trip.status == "IN_PROGRESS")
        .order_by(Trip.created_at.desc())
        .limit(1)
    )
    result = await db.execute(stmt)
    trip = result.scalars().first()
    if not trip:
        return None
    return _build_trip_read(trip)


@router.get("/{trip_id}", response_model=TripRead)
async def get_trip(
    trip_id: str,
    driver: dict = Depends(get_current_driver),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Trip)
        .options(selectinload(Trip.fuel_receipts), selectinload(Trip.expenses))
        .where((Trip.id == trip_id) | (Trip.client_event_id == trip_id))
    )
    result = await db.execute(stmt)
    trip = result.scalars().first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return _build_trip_read(trip)


@router.patch("/{trip_id}/billing", response_model=TripRead)
async def update_trip_billing(
    trip_id: str,
    payload: TripBillingUpdateRequest,
    driver: dict = Depends(get_current_driver),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Trip)
        .options(selectinload(Trip.fuel_receipts), selectinload(Trip.expenses))
        .where((Trip.id == trip_id) | (Trip.client_event_id == trip_id))
    )
    result = await db.execute(stmt)
    trip = result.scalars().first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")

    if payload.billing_mode is not None:
        trip.billing_mode = payload.billing_mode
    if payload.rate_per_km is not None:
        trip.rate_per_km = payload.rate_per_km
    if payload.day_rent_rate is not None:
        trip.day_rent_rate = payload.day_rent_rate
    if payload.num_days is not None:
        trip.num_days = payload.num_days
    if payload.custom_total_rent is not None:
        trip.custom_total_rent = payload.custom_total_rent
    if payload.include_toll_parking_in_bill is not None:
        trip.include_toll_parking_in_bill = payload.include_toll_parking_in_bill
    if payload.advance_amount is not None:
        trip.advance_amount = payload.advance_amount
    if payload.start_km is not None:
        trip.start_km = payload.start_km
    if payload.end_km is not None:
        trip.end_km = payload.end_km
        if trip.end_km >= trip.start_km:
            trip.total_km = round(trip.end_km - trip.start_km, 2)
    if payload.manual_total_km is not None:
        trip.manual_total_km = payload.manual_total_km

    if payload.driver_bata_inr is not None:
        if trip.driver_username and trip.driver_username.strip().lower() == "senthilraja":
            trip.driver_bata_inr = 0.0
        else:
            trip.driver_bata_inr = payload.driver_bata_inr

    await db.commit()
    await db.refresh(trip)
    return _build_trip_read(trip)


@router.post("/{trip_id}/end", response_model=TripRead)
async def end_trip(
    trip_id: str,
    payload: TripEndRequest,
    admin: str = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Trip)
        .options(selectinload(Trip.fuel_receipts), selectinload(Trip.expenses))
        .where(Trip.id == trip_id)
    )
    result = await db.execute(stmt)
    trip = result.scalars().first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")

    if payload.end_km <= trip.start_km:
        raise HTTPException(
            status_code=400,
            detail=f"End KM ({payload.end_km}) must be greater than Start KM ({trip.start_km})",
        )

    trip.end_km = payload.end_km
    trip.total_km = round(payload.end_km - trip.start_km, 2)
    trip.cash_received_inr = payload.cash_received_inr

    trip.toll_amount_inr = payload.toll_amount_inr
    trip.rto_amount_inr = payload.rto_amount_inr
    trip.parking_amount_inr = payload.parking_amount_inr
    trip.other_expenses_inr = payload.other_expenses_inr
    itemized_total = round(
        payload.toll_amount_inr + payload.rto_amount_inr + payload.parking_amount_inr + payload.other_expenses_inr, 2
    )
    trip.tolls_and_extras_inr = itemized_total if itemized_total > 0 else payload.tolls_and_extras_inr

    if payload.billing_mode is not None:
        trip.billing_mode = payload.billing_mode
    if payload.rate_per_km is not None:
        trip.rate_per_km = payload.rate_per_km
    if payload.day_rent_rate is not None:
        trip.day_rent_rate = payload.day_rent_rate
    if payload.num_days is not None:
        trip.num_days = payload.num_days
    if payload.custom_total_rent is not None:
        trip.custom_total_rent = payload.custom_total_rent
    if payload.include_toll_parking_in_bill is not None:
        trip.include_toll_parking_in_bill = payload.include_toll_parking_in_bill
    if payload.advance_amount is not None:
        trip.advance_amount = payload.advance_amount
    if payload.manual_total_km is not None:
        trip.manual_total_km = payload.manual_total_km

    # Enforce Owner-Driver Bata Rule
    if trip.driver_username and trip.driver_username.strip().lower() == "senthilraja":
        trip.driver_bata_inr = 0.0
    else:
        trip.driver_bata_inr = payload.driver_bata_inr
    trip.status = "COMPLETED"
    if payload.end_time:
        trip.end_time = payload.end_time

    await db.commit()
    await db.refresh(trip)
    return _build_trip_read(trip)


# ==============================================================================
# MULTI-ENTRY TRIP EXPENSES CRUD (/api/v1/trips/{trip_id}/expenses)
# ==============================================================================

async def _resolve_trip(db: AsyncSession, trip_id: str) -> Trip:
    stmt = select(Trip).where((Trip.id == trip_id) | (Trip.client_event_id == trip_id))
    res = await db.execute(stmt)
    trip = res.scalars().first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return trip


@router.get("/{trip_id}/expenses", response_model=list[TripExpenseRead])
async def list_trip_expenses(
    trip_id: str,
    driver: dict = Depends(get_current_driver),
    db: AsyncSession = Depends(get_db),
):
    trip = await _resolve_trip(db, trip_id)
    stmt = (
        select(TripExpense)
        .where(TripExpense.trip_id == trip.id)
        .order_by(TripExpense.logged_at.desc())
    )
    res = await db.execute(stmt)
    return [TripExpenseRead.model_validate(e) for e in res.scalars().all()]


@router.post("/{trip_id}/expenses", response_model=TripExpenseRead, status_code=201)
async def create_trip_expense(
    trip_id: str,
    payload: TripExpenseCreate,
    driver: dict = Depends(get_current_driver),
    db: AsyncSession = Depends(get_db),
):
    trip = await _resolve_trip(db, trip_id)

    # Idempotency check by client_uuid
    existing_stmt = select(TripExpense).where(TripExpense.client_uuid == payload.client_uuid)
    existing_res = await db.execute(existing_stmt)
    existing = existing_res.scalars().first()
    if existing:
        return TripExpenseRead.model_validate(existing)

    expense = TripExpense(
        trip_id=trip.id,
        client_uuid=payload.client_uuid,
        category=payload.category,
        amount=payload.amount,
        liters=payload.liters if payload.category == "diesel" else None,
        note=payload.note,
        receipt_url=payload.receipt_url,
        logged_at=payload.logged_at or datetime.now(timezone.utc),
    )
    db.add(expense)
    await db.commit()
    await db.refresh(expense)
    return TripExpenseRead.model_validate(expense)


@router.delete("/{trip_id}/expenses/{expense_id}", status_code=204)
async def delete_trip_expense(
    trip_id: str,
    expense_id: str,
    driver: dict = Depends(get_current_driver),
    db: AsyncSession = Depends(get_db),
):
    trip = await _resolve_trip(db, trip_id)
    stmt = select(TripExpense).where(
        TripExpense.trip_id == trip.id,
        (TripExpense.id == expense_id) | (TripExpense.client_uuid == expense_id),
    )
    res = await db.execute(stmt)
    expense = res.scalars().first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")

    await db.delete(expense)
    await db.commit()
    return None
