from dataclasses import dataclass
from typing import Optional


@dataclass
class TripPnLSummary:
    total_km: float
    total_fuel_amount_inr: float
    total_fuel_liters: float
    driver_bata_inr: float
    net_profit_inr: float
    mileage_kmpl: float
    # Extended flexible billing & itemized expense fields
    total_diesel: float = 0.0
    total_toll: float = 0.0
    total_parking: float = 0.0
    total_other_expenses: float = 0.0
    base_rent: float = 0.0
    total_customer_bill: float = 0.0
    balance_due: float = 0.0
    net_profit: float = 0.0


class PnLService:
    @staticmethod
    def calculate_trip_pnl(
        start_km: float,
        end_km: Optional[float],
        cash_received_inr: float,
        tolls_and_extras_inr: float,
        fuel_receipts: list,
        driver_bata_inr: float = 0.0,
        is_owner_driver: bool = False,
        driver_username: Optional[str] = None,
        *,
        expenses: Optional[list] = None,
        billing_mode: str = "per_km",
        rate_per_km: float = 25.0,
        day_rent_rate: float = 6000.0,
        num_days: float = 1.0,
        custom_total_rent: Optional[float] = None,
        include_toll_parking_in_bill: bool = True,
        advance_amount: float = 0.0,
        manual_total_km: Optional[float] = None,
        toll_amount_inr: float = 0.0,
        rto_amount_inr: float = 0.0,
        parking_amount_inr: float = 0.0,
        other_expenses_inr: float = 0.0,
    ) -> TripPnLSummary:
        """
        Calculates trip metrics, flexible customer billing, advance balance, and net profit.
        Enforces Owner-Driver Bata Rule: ₹0.0 for senthilraja / is_owner_driver.
        """
        if manual_total_km is not None and manual_total_km >= 0:
            total_km = round(float(manual_total_km), 2)
        elif end_km is not None and end_km >= start_km:
            total_km = round(end_km - start_km, 2)
        else:
            total_km = 0.0

        total_fuel_amount = 0.0
        total_fuel_liters = 0.0
        for receipt in fuel_receipts:
            amount = getattr(receipt, "amount_inr", 0.0) or 0.0
            liters = getattr(receipt, "liters", 0.0) or 0.0
            total_fuel_amount += amount
            total_fuel_liters += liters

        # Aggregate itemized trip_expenses if provided
        exp_diesel = 0.0
        exp_toll = 0.0
        exp_parking = 0.0
        exp_other = 0.0
        if expenses:
            for exp in expenses:
                cat = (getattr(exp, "category", "") or "").lower()
                amt = float(getattr(exp, "amount", 0.0) or 0.0)
                if cat == "diesel":
                    exp_diesel += amt
                    exp_liters = float(getattr(exp, "liters", 0.0) or 0.0)
                    total_fuel_liters += exp_liters
                elif cat == "toll":
                    exp_toll += amt
                elif cat == "parking":
                    exp_parking += amt
                else:
                    exp_other += amt

        total_diesel = round(total_fuel_amount + exp_diesel, 2)
        total_fuel_liters = round(total_fuel_liters, 2)

        # Use trip_expenses sums when present, else fall back to trip-level columns
        total_toll = round(exp_toll if exp_toll > 0 else float(toll_amount_inr or 0.0), 2)
        total_parking = round(exp_parking if exp_parking > 0 else float(parking_amount_inr or 0.0), 2)
        legacy_other = float(other_expenses_inr or 0.0) + float(rto_amount_inr or 0.0)
        total_other_expenses = round(exp_other if exp_other > 0 else legacy_other, 2)

        # Fallback if legacy single-field tolls_and_extras_inr was used without itemized breakdown
        if total_toll == 0.0 and total_parking == 0.0 and total_other_expenses == 0.0 and tolls_and_extras_inr > 0:
            total_other_expenses = round(float(tolls_and_extras_inr), 2)

        # Enforce Owner-Driver Bata Rule
        if is_owner_driver or (driver_username and driver_username.strip().lower() == "senthilraja"):
            effective_bata = 0.0
        else:
            effective_bata = round(max(0.0, float(driver_bata_inr or 0.0)), 2)

        # Flexible Billing Base Rent
        mode = (billing_mode or "per_km").lower()
        if mode == "day_rent":
            base_rent = round(float(num_days or 0.0) * float(day_rent_rate or 0.0), 2)
        elif mode == "custom_package":
            base_rent = round(float(custom_total_rent if custom_total_rent is not None else cash_received_inr or 0.0), 2)
        else:
            # per_km
            base_rent = round(total_km * float(rate_per_km or 0.0), 2)

        customer_toll_parking = (total_toll + total_parking) if include_toll_parking_in_bill else 0.0
        total_customer_bill = round(base_rent + customer_toll_parking, 2)
        balance_due = round(total_customer_bill - float(advance_amount or 0.0), 2)

        # Revenue for net profit: prefer explicit cash_received_inr when provided (backwards compatible)
        # or total_customer_bill if billing fields are active
        effective_revenue = float(cash_received_inr or 0.0)
        if effective_revenue == 0.0 and total_customer_bill > 0.0:
            effective_revenue = total_customer_bill

        total_costs = total_diesel + total_toll + total_parking + total_other_expenses + effective_bata
        net_profit = round(effective_revenue - total_costs, 2)

        mileage_kmpl = 0.0
        if total_fuel_liters > 0 and total_km > 0:
            mileage_kmpl = round(total_km / total_fuel_liters, 2)

        return TripPnLSummary(
            total_km=total_km,
            total_fuel_amount_inr=total_diesel,
            total_fuel_liters=total_fuel_liters,
            driver_bata_inr=effective_bata,
            net_profit_inr=net_profit,
            mileage_kmpl=mileage_kmpl,
            total_diesel=total_diesel,
            total_toll=total_toll,
            total_parking=total_parking,
            total_other_expenses=total_other_expenses,
            base_rent=base_rent,
            total_customer_bill=total_customer_bill,
            balance_due=balance_due,
            net_profit=net_profit,
        )
