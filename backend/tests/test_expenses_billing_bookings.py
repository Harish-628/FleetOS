import uuid
from datetime import datetime, timedelta, timezone
import pytest
from httpx import AsyncClient

from app.core.config import settings
from app.core.security import create_access_token


@pytest.mark.asyncio
async def test_trip_expenses_crud_and_sync_idempotency(client: AsyncClient):
    driver_headers = {"X-Driver-Key": settings.DRIVER_QR_SECRET}

    # 1. Start a trip via sync/batch
    trip_uuid = str(uuid.uuid4())
    start_resp = await client.post(
        "/api/v1/sync/batch",
        headers=driver_headers,
        json={
            "client_device_id": "test-dev",
            "batch_id": str(uuid.uuid4()),
            "sent_at": datetime.now(timezone.utc).isoformat(),
            "events": [
                {
                    "client_event_id": trip_uuid,
                    "event_type": "TRIP_START",
                    "recorded_at": datetime.now(timezone.utc).isoformat(),
                    "payload": {
                        "customer_name": "Kovai Family",
                        "destination": "Munnar",
                        "start_km": 10000,
                        "driver_username": "senthilraja",
                        "billing_mode": "day_rent",
                        "day_rent_rate": 6500,
                        "num_days": 3,
                        "advance_amount": 5000,
                    },
                }
            ],
        },
    )
    assert start_resp.status_code == 200
    assert start_resp.json()["processed_count"] == 1

    # 2. Log expenses via EXPENSE_LOG batch sync (diesel + toll + parking)
    exp1_uuid = str(uuid.uuid4())
    exp2_uuid = str(uuid.uuid4())
    exp_sync = await client.post(
        "/api/v1/sync/batch",
        headers=driver_headers,
        json={
            "client_device_id": "test-dev",
            "batch_id": str(uuid.uuid4()),
            "sent_at": datetime.now(timezone.utc).isoformat(),
            "events": [
                {
                    "client_event_id": exp1_uuid,
                    "event_type": "EXPENSE_LOG",
                    "recorded_at": datetime.now(timezone.utc).isoformat(),
                    "payload": {"trip_id": trip_uuid, "category": "diesel", "amount": 4500, "liters": 48},
                },
                {
                    "client_event_id": exp2_uuid,
                    "event_type": "EXPENSE_LOG",
                    "recorded_at": datetime.now(timezone.utc).isoformat(),
                    "payload": {"trip_id": trip_uuid, "category": "toll", "amount": 650, "note": "Walayar Toll"},
                },
            ],
        },
    )
    assert exp_sync.status_code == 200
    assert exp_sync.json()["processed_count"] == 2

    # Duplicate batch must deduplicate
    dup_sync = await client.post(
        "/api/v1/sync/batch",
        headers=driver_headers,
        json={
            "client_device_id": "test-dev",
            "batch_id": str(uuid.uuid4()),
            "sent_at": datetime.now(timezone.utc).isoformat(),
            "events": [
                {
                    "client_event_id": exp2_uuid,
                    "event_type": "EXPENSE_LOG",
                    "recorded_at": datetime.now(timezone.utc).isoformat(),
                    "payload": {"trip_id": trip_uuid, "category": "toll", "amount": 650},
                }
            ],
        },
    )
    assert dup_sync.status_code == 200
    assert dup_sync.json()["deduplicated_count"] == 1

    # 3. Direct REST POST & GET /api/v1/trips/{trip_id}/expenses
    exp3_uuid = str(uuid.uuid4())
    post_exp = await client.post(
        f"/api/v1/trips/{trip_uuid}/expenses",
        headers=driver_headers,
        json={"client_uuid": exp3_uuid, "category": "parking", "amount": 150, "note": "Tea Estate"},
    )
    assert post_exp.status_code == 201
    assert post_exp.json()["amount"] == 150

    list_exp = await client.get(f"/api/v1/trips/{trip_uuid}/expenses", headers=driver_headers)
    assert list_exp.status_code == 200
    assert len(list_exp.json()) == 3

    # 4. Verify computed billing & balance on GET /api/v1/trips/{trip_id}
    # base_rent = 3 * 6500 = 19500; toll+parking = 650+150 = 800; total_customer_bill = 20300; balance_due = 20300 - 5000 = 15300
    trip_resp = await client.get(f"/api/v1/trips/{trip_uuid}", headers=driver_headers)
    assert trip_resp.status_code == 200
    tdata = trip_resp.json()
    assert tdata["total_diesel"] == 4500.0
    assert tdata["total_toll"] == 650.0
    assert tdata["total_parking"] == 150.0
    assert tdata["base_rent"] == 19500.0
    assert tdata["total_customer_bill"] == 20300.0
    assert tdata["balance_due"] == 15300.0
    assert tdata["driver_bata_inr"] == 0.0

    # 5. Toggle include_toll_parking_in_bill = False via PATCH /billing
    patch_resp = await client.patch(
        f"/api/v1/trips/{trip_uuid}/billing",
        headers=driver_headers,
        json={"include_toll_parking_in_bill": False},
    )
    assert patch_resp.status_code == 200
    pdata = patch_resp.json()
    assert pdata["total_customer_bill"] == 19500.0
    assert pdata["balance_due"] == 14500.0

    # 6. Delete parking expense and verify
    del_resp = await client.delete(f"/api/v1/trips/{trip_uuid}/expenses/{exp3_uuid}", headers=driver_headers)
    assert del_resp.status_code == 204


@pytest.mark.asyncio
async def test_booking_overlap_conflict_and_start_trip(client: AsyncClient):
    admin_token = create_access_token({"sub": settings.ADMIN_USERNAME, "role": "admin"})
    admin_headers = {"Authorization": f"Bearer {admin_token}"}
    driver_headers = {"X-Driver-Key": settings.DRIVER_QR_SECRET}

    base_day = datetime.now(timezone.utc) + timedelta(days=30)
    b1 = await client.post(
        "/api/v1/bookings",
        headers=admin_headers,
        json={
            "title": "Tirupati Yatra",
            "customer_name": "Murugan Family",
            "destination": "Tirupati",
            "phone": "+91 98765 00001",
            "start_time": base_day.isoformat(),
            "end_time": (base_day + timedelta(days=2)).isoformat(),
            "status": "CONFIRMED",
            "billing_mode": "day_rent",
            "agreed_rate": 7000,
            "advance_amount": 4000,
        },
    )
    assert b1.status_code == 201
    booking_id = b1.json()["id"]

    # Overlapping confirmed booking must return 409 Conflict
    b_conflict = await client.post(
        "/api/v1/bookings",
        headers=admin_headers,
        json={
            "title": "Conflicting Tour",
            "customer_name": "Other Group",
            "destination": "Ooty",
            "start_time": (base_day + timedelta(days=1)).isoformat(),
            "end_time": (base_day + timedelta(days=3)).isoformat(),
            "status": "CONFIRMED",
        },
    )
    assert b_conflict.status_code == 409

    # Convert booking to active Trip via POST /api/v1/bookings/{id}/start-trip
    started = await client.post(
        f"/api/v1/bookings/{booking_id}/start-trip",
        headers=driver_headers,
        json={"start_km": 145000, "driver_username": "senthilraja"},
    )
    assert started.status_code == 201
    sdata = started.json()
    assert sdata["customer_name"] == "Murugan Family"
    assert sdata["billing_mode"] == "day_rent"
    assert sdata["day_rent_rate"] == 7000.0
    assert sdata["advance_amount"] == 4000.0
    assert sdata["status"] == "IN_PROGRESS"

    # Clean up test booking
    await client.delete(f"/api/v1/bookings/{booking_id}", headers=admin_headers)
